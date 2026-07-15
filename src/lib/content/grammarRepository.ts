import type { CEFRLevel } from '../../types';
import type { GrammarTopic } from '../../types/grammar';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { IGrammarRepository, GrammarQuery } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import { learningContentApi } from '../api/index';

// ─── Lazy-loaded grammar content ─────────────────────────────────────────────
//
// The A1–B1 grammar topics are a large static payload. This repository's methods
// are all async already, so the content is imported on first use instead of
// being pulled into the entry chunk — the same treatment the static decks get in
// flashcardRepository. No call site changes.
//
// This module is the ONE place that reaches for the grammar content.

type GrammarModule = typeof import('../../data/grammarTopics');

let grammarPromise: Promise<GrammarModule> | null = null;

function loadGrammar(): Promise<GrammarModule> {
  grammarPromise ??= import('../../data/grammarTopics');
  return grammarPromise;
}

function mergeTopics(
  staticTopics: GrammarTopicDefinition[],
  backendTopics: GrammarTopicDefinition[],
): GrammarTopicDefinition[] {
  const byId = new Map<string, GrammarTopicDefinition>(staticTopics.map((t) => [t.id, t]));
  for (const topic of backendTopics) {
    byId.set(topic.id, topic);
  }
  return [...byId.values()];
}

class GrammarRepository implements IGrammarRepository {
  private loadedLevels = new Set<CEFRLevel>();

  isLevelLoaded(level: CEFRLevel): boolean {
    return this.loadedLevels.has(level);
  }

  async getTopicsForLevel(level: CEFRLevel): Promise<GrammarTopicDefinition[]> {
    const topics = await staleWhileRevalidate(`grammar-topics:${level}`, async () => {
      const { loadGrammarTopicsForLevel, adaptBackendGrammarTopic } = await loadGrammar();
      // Load the bundled topics for this level. A1/A2/B1 are eager; B2/C1/C2 are
      // lazy-loaded chunks — reading GRAMMAR_TOPICS_BY_LEVEL directly would return
      // an empty array before the chunk is fetched, so go through the loader.
      const staticTopics = await loadGrammarTopicsForLevel(level);
      try {
        const backendRaw = await learningContentApi.grammar(level);
        const backendTopics = (backendRaw as GrammarTopic[]).map(adaptBackendGrammarTopic);
        return mergeTopics(staticTopics, backendTopics);
      } catch {
        return staticTopics;
      }
    });
    this.loadedLevels.add(level);
    return topics;
  }

  async getTopicById(id: string): Promise<GrammarTopicDefinition | null> {
    return staleWhileRevalidate(`grammar-topic:${id}`, async () => {
      const { getGrammarTopicByIdAsync, adaptBackendGrammarTopic } = await loadGrammar();
      // Searches every level, lazily loading the B2/C1/C2 chunk when the id needs it.
      const local = await getGrammarTopicByIdAsync(id);
      if (local) return local;
      // Try backend directly
      try {
        const raw = await learningContentApi.grammarTopic(id);
        return adaptBackendGrammarTopic(raw as unknown as GrammarTopic);
      } catch {
        return null;
      }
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
