import { Query } from '../appwrite';
import { COLLECTIONS } from '../appwrite/ids';
import type { CEFRLevel } from '../../types';
import type { StaticFlashcard } from '../../types/flashcards';
import type { FlashcardQuery, IFlashcardRepository } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import { getPublishedById, listPublished, normalizeFlashcard } from './appwriteContent';

class FlashcardRepository implements IFlashcardRepository {
  async getThemesForLevel(level: CEFRLevel): Promise<string[]> {
    const cards = await this.getFlashcards({ level });
    return [...new Set(cards.map((card) => card.theme).filter(Boolean))].sort();
  }

  async getFlashcardById(id: string): Promise<StaticFlashcard | null> {
    return staleWhileRevalidate(`flashcard:${id}`, async () => {
      const doc = await getPublishedById(COLLECTIONS.vocabFlashcards, id);
      return doc ? normalizeFlashcard(doc) : null;
    });
  }

  async getFlashcards(query: FlashcardQuery = {}): Promise<StaticFlashcard[]> {
    if (query.ids && query.ids.length > 0) {
      const cards = await Promise.all(query.ids.map((id) => this.getFlashcardById(id)));
      return cards.filter((card): card is StaticFlashcard => Boolean(card));
    }

    const cacheKey = `flashcards:${query.level ?? 'all'}:${query.theme ?? 'all'}`;
    return staleWhileRevalidate(cacheKey, async () => {
      const queries: string[] = [Query.orderAsc('word')];
      if (query.level) {
        queries.push(Query.equal('level', query.level));
      }
      if (query.theme) {
        queries.push(Query.equal('theme', query.theme));
      }

      const docs = await listPublished(COLLECTIONS.vocabFlashcards, queries);
      return docs.map(normalizeFlashcard);
    });
  }
}

export const flashcardRepository: IFlashcardRepository = new FlashcardRepository();
