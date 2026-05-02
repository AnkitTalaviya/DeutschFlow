import { useEffect, useState } from 'react';

import { getSuggestedUsers } from '../lib/social/userSearchService';
import type { SocialUserSummary } from '../lib/social/socialTypes';
import type { UserProfile } from '../types';

export function useSuggestedUsers(profile?: UserProfile | null) {
  const [users, setUsers] = useState<SocialUserSummary[]>([]);
  const [loading, setLoading] = useState(Boolean(profile));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!profile) {
      setUsers([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    getSuggestedUsers(profile)
      .then((result) => {
        if (!cancelled) setUsers(result);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Suggested users failed:', err);
        setError('No suggestions yet.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [profile]);

  return { users, loading, error };
}
