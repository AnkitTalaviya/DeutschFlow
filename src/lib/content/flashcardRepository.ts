import type { CEFRLevel } from '../../types';
import type { StaticFlashcard } from '../../types/flashcards';
import type { FlashcardQuery, IFlashcardRepository } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import { learningContentApi, type BackendFlashcard } from '../api/index';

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
    partOfSpeech: card.partOfSpeech as StaticFlashcard['partOfSpeech'],
    pronunciation: card.pronunciation,
    examples: card.examples,
    tags: card.tags,
    source: 'static',
  };
}

class FlashcardRepository implements IFlashcardRepository {
  async getThemesForLevel(level: CEFRLevel): Promise<string[]> {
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

    const cacheKey = `flashcards:${query.level ?? 'all'}:${query.theme ?? 'all'}`;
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
