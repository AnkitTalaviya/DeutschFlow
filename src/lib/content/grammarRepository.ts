import { Query } from '../appwrite';
import { COLLECTIONS } from '../appwrite/ids';
import type { CEFRLevel } from '../../types';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { IGrammarRepository, GrammarQuery } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import {
  getPublishedById,
  listGrammarQuizQuestions,
  listPublished,
  normalizeGrammarTopic,
} from './appwriteContent';

const loadedLevels = new Set<CEFRLevel>();

class GrammarRepository implements IGrammarRepository {
  isLevelLoaded(level: CEFRLevel): boolean {
    return loadedLevels.has(level);
  }

  async getTopicsForLevel(level: CEFRLevel): Promise<GrammarTopicDefinition[]> {
    const topics = await staleWhileRevalidate(`grammar-topics:${level}`, async () => {
      const docs = await listPublished(COLLECTIONS.grammarTopics, [
        Query.equal('level', level),
        Query.orderAsc('order'),
      ]);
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
