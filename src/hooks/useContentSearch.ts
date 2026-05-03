import { useEffect, useState } from 'react';

import { searchLearningContent } from '../lib/content/searchApi';

export function useContentSearch(query: string, level?: string) {
  const [results, setResults] = useState<Array<{ type: 'grammar' | 'phrasebook'; item: Record<string, unknown> }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    const timer = window.setTimeout(() => {
      void searchLearningContent(trimmed, level)
        .then((nextResults) => {
          if (!cancelled) setResults(nextResults);
        })
        .catch((err) => {
          if (!cancelled) setError(err instanceof Error ? err.message : 'Search failed');
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, level]);

  return { results, loading, error };
}
