import type { CEFRLevel } from '../../types';
import type { StaticFlashcard } from '../../types/flashcards';
import type { FlashcardQuery, IFlashcardRepository } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import { learningContentApi, type BackendFlashcard } from '../api/index';

// ─── Lazy-loaded static decks ────────────────────────────────────────────────
//
// The bundled decks (every level/topic/letter deck — thousands of cards) are by
// far the largest thing the app ships. Importing them statically pulled all of
// it into the entry chunk, so every user downloaded every deck just to open the
// home screen.
//
// This repository's methods are all async already, so we can import the decks on
// first use instead. Vite then emits them as their own chunk, fetched only when
// flashcards are actually touched. No call site changes.
//
// This module is the ONE place that reaches for the static decks — everything
// else goes through the repository.

type StaticDecks = typeof import('../../data/flashcards/staticDecks');

let staticDecksPromise: Promise<StaticDecks> | null = null;

function loadStaticDecks(): Promise<StaticDecks> {
  staticDecksPromise ??= import('../../data/flashcards/staticDecks');
  return staticDecksPromise;
}

function toStaticFlashcard(card: BackendFlashcard): StaticFlashcard {
  return {
    id: card.id,
    level: card.level,
    theme: card.theme,
    word: card.word,
    translation: card.translation,
    article: card.article as StaticFlashcard['article'],
    gender: card.gender as StaticFlashcard['gender'],
    plural: card.plural,
    forms: card.forms ?? null,
    partOfSpeech: card.partOfSpeech as StaticFlashcard['partOfSpeech'],
    pronunciation: card.pronunciation,
    examples: card.examples,
    tags: card.tags,
    source: 'static',
  };
}

class FlashcardRepository implements IFlashcardRepository {
  async getFlashcardsForTheme(theme: string): Promise<StaticFlashcard[]> {
    const { getStaticFlashcardsForTheme } = await loadStaticDecks();
    return await getStaticFlashcardsForTheme(theme);
  }

  async getThemesForLevel(level: CEFRLevel): Promise<string[]> {
    // Local data is authoritative; no need to hit the API
    const { getStaticThemesForLevel } = await loadStaticDecks();
    const local = await getStaticThemesForLevel(level);
    if (local.length > 0) return local;

    return staleWhileRevalidate(`flashcard-themes:${level}`, async () => {
      try {
        return await learningContentApi.flashcardThemes(level);
      } catch {
        const cards = await this.getFlashcards({ level });
        return [...new Set(cards.map((c) => c.theme).filter(Boolean))].sort();
      }
    });
  }

  async getFlashcardById(id: string): Promise<StaticFlashcard | null> {
    return staleWhileRevalidate(`flashcard:${id}`, async () => {
      const all = await this.getFlashcards();
      return all.find((c) => c.id === id) ?? null;
    });
  }

  async getFlashcards(query: FlashcardQuery = {}): Promise<StaticFlashcard[]> {
    if (query.ids && query.ids.length > 0) {
      const cards = await Promise.all(query.ids.map((id) => this.getFlashcardById(id)));
      return cards.filter((card): card is StaticFlashcard => Boolean(card));
    }

    // Serve from bundled JSON data first
    const { getStaticFlashcards } = await loadStaticDecks();
    const local = await getStaticFlashcards(query.level ?? '', query.theme);
    if (local.length > 0) return local;

    // If no level specified, return all local cards across levels
    if (!query.level) {
      const perLevel = await Promise.all(
        ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => getStaticFlashcards(lvl)),
      );
      return perLevel.flat();
    }

    // Fall back to API (B2, C1, C2 which have no bundled data yet)
    const cacheKey = `flashcards:${query.level}:${query.theme ?? 'all'}`;
    return staleWhileRevalidate(cacheKey, async () => {
      try {
        const raw = await learningContentApi.flashcards(
          query.level as CEFRLevel | undefined,
          query.theme,
        );
        return raw.map(toStaticFlashcard);
      } catch {
        return [];
      }
    });
  }
}

export const flashcardRepository: IFlashcardRepository = new FlashcardRepository();
