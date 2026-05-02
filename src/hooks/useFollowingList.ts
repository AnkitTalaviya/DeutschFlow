import { useEffect, useState } from 'react';

import { getRelationshipList } from '../lib/social/followService';
import type { SocialUserSummary } from '../lib/social/socialTypes';

export function useFollowingList(uid?: string) {
  const [users, setUsers] = useState<SocialUserSummary[]>([]);
  const [loading, setLoading] = useState(Boolean(uid));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uid) {
      setUsers([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    getRelationshipList(uid, 'following')
      .then((result) => {
        setUsers(result);
        setError(null);
      })
      .catch((err) => {
        console.error('Loading following failed:', err);
        setError('Could not load following right now.');
      })
      .finally(() => setLoading(false));
  }, [uid]);

  return { users, loading, error };
}
