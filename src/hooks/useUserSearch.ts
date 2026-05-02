import { useEffect, useState } from 'react';

import { searchUsers } from '../lib/social/userSearchService';
import type { SocialUserSummary } from '../lib/social/socialTypes';

export function useUserSearch(currentUid?: string) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SocialUserSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(window.localStorage.getItem('deutschflow:social:recent-searches') ?? '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const term = query.trim();
    if (!currentUid || term.length < 2) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    const timeout = window.setTimeout(() => {
      searchUsers(term, currentUid)
        .then((nextResults) => {
          if (cancelled) return;
          setResults(nextResults);
          setRecentSearches((prev) => {
            const next = [term, ...prev.filter((entry) => entry !== term)].slice(0, 5);
            window.localStorage.setItem('deutschflow:social:recent-searches', JSON.stringify(next));
            return next;
          });
        })
        .catch((err) => {
          if (cancelled) return;
          console.error('User search failed:', err);
          setError('Search is not available right now.');
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [currentUid, query]);

  return { query, setQuery, results, loading, error, recentSearches };
}
