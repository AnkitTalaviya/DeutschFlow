import { Query } from '../appwrite';
import { COLLECTIONS } from '../appwrite/ids';
import type { CEFRLevel } from '../../types';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { IGrammarRepository, GrammarQuery } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import {
  getPublishedById,
  listAll,
  listGrammarQuizQuestions,
  listPublished,
  normalizeGrammarTopic,
} from './appwriteContent';

const loadedLevels = new Set<CEFRLevel>();

// One-time session bust: clear any stale empty grammar-topic cache entries so
// seeded content becomes visible without a manual localStorage wipe.
(function bustEmptyGrammarCache() {
  if (typeof window === 'undefined') return;
  const CACHE_PREFIX = 'deutschflow:content-cache:grammar-topics:';
  for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
    const key = CACHE_PREFIX + level;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const record = JSON.parse(raw) as { value: unknown };
        if (Array.isArray(record.value) && record.value.length === 0) {
          window.localStorage.removeItem(key);
        }
      }
    } catch { /* ignore */ }
  }
})();

class GrammarRepository implements IGrammarRepository {
  isLevelLoaded(level: CEFRLevel): boolean {
    return loadedLevels.has(level);
  }

  async getTopicsForLevel(level: CEFRLevel): Promise<GrammarTopicDefinition[]> {
    const topics = await staleWhileRevalidate(`grammar-topics:${level}`, async () => {
      let docs = await listPublished(COLLECTIONS.grammarTopics, [
        Query.equal('level', level),
        Query.orderAsc('order'),
      ]);

      // Fallback: if isPublished filter returned nothing, try without it.
      // This catches cases where the isPublished attribute/index isn't set up,
      // or where documents were seeded without isPublished = true.
      if (docs.length === 0) {
        console.warn(`[grammarRepository] isPublished filter returned 0 docs for ${level} — retrying without filter`);
        const fallbackDocs = await listAll(COLLECTIONS.grammarTopics, [
          Query.equal('level', level),
          Query.orderAsc('order'),
        ]);
        if (fallbackDocs.length > 0) {
          console.warn(`[grammarRepository] Fallback found ${fallbackDocs.length} docs for ${level} (isPublished filter is the problem)`);
        } else {
          console.warn(`[grammarRepository] No docs found for ${level} even without filter — collection may be empty or inaccessible`);
        }
        docs = fallbackDocs;
      }

      return docs.map((doc) => normalizeGrammarTopic(doc));
    });
    loadedLevels.add(level);
    return topics;
  }

  async getTopicById(id: string): Promise<GrammarTopicDefinition | null> {
    return staleWhileRevalidate(`grammar-topic:${id}`, async () => {
      const direct = await getPublishedById(COLLECTIONS.grammarTopics, id);
      const doc = direct ?? (await listPublished(COLLECTIONS.grammarTopics, [
        Query.equal('topicId', id),
        Query.limit(1),
      ]))[0];

      if (!doc) {
        return null;
      }

      const questions = await listGrammarQuizQuestions(id);
      return normalizeGrammarTopic(doc, questions);
    });
  }

  async getTopics(query: GrammarQuery = {}): Promise<GrammarTopicDefinition[]> {
    if (query.ids && query.ids.length > 0) {
      const results = await Promise.all(query.ids.map((id) => this.getTopicById(id)));
      return results.filter((topic): topic is GrammarTopicDefinition => Boolean(topic));
    }

    if (query.level) {
      return this.getTopicsForLevel(query.level);
    }

    const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const byLevel = await Promise.all(levels.map((level) => this.getTopicsForLevel(level)));
    return byLevel.flat();
  }
}

export const grammarRepository: IGrammarRepository = new GrammarRepository();
