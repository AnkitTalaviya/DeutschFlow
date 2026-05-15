import { useEffect, useState } from 'react';

import type { CEFRLevel } from '../types';
import type { GrammarTopicDefinition } from '../data/grammarTopics';
import { grammarRepository } from '../lib/content/grammarRepository';

export interface UseGrammarTopicsResult {
  topics: GrammarTopicDefinition[];
  loading: boolean;
  error: string | null;
}

export function useGrammarTopics(level?: CEFRLevel): UseGrammarTopicsResult {
  const [topics, setTopics] = useState<GrammarTopicDefinition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const load = level
      ? grammarRepository.getTopicsForLevel(level)
      : grammarRepository.getTopics();

    load
      .then((result) => {
        if (!cancelled) {
          setTopics(result);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error('[useGrammarTopics] Failed to load topics:', err);
          setError(err instanceof Error ? err.message : 'Failed to load grammar topics');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [level]);

  return { topics, loading, error };
}

export function useGrammarTopic(id: string): {
  topic: GrammarTopicDefinition | null;
  loading: boolean;
  error: string | null;
} {
  const [topic, setTopic] = useState<GrammarTopicDefinition | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    grammarRepository
      .getTopicById(id)
      .then((result) => {
        if (!cancelled) {
          setTopic(result);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load grammar topic');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { topic, loading, error };
}
