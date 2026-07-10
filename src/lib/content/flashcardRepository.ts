import type { CEFRLevel } from '../../types';
import type { StaticFlashcard } from '../../types/flashcards';
import type { FlashcardQuery, IFlashcardRepository } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import { learningContentApi, type BackendFlashcard } from '../api/index';
import { getStaticFlashcards, getStaticThemesForLevel } from '../../data/flashcards/staticDecks';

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
  async getThemesForLevel(level: CEFRLevel): Promise<string[]> {
    // Local data is authoritative; no need to hit the API
    const local = getStaticThemesForLevel(level);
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
    const local = getStaticFlashcards(query.level ?? '', query.theme);
    if (local.length > 0) return local;

    // If no level specified, return all local cards across levels
    if (!query.level) {
      return ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].flatMap((lvl) =>
        getStaticFlashcards(lvl),
      );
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
