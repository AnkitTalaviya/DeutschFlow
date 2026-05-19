import { useEffect, useState } from 'react';

import { socialApi } from '../lib/api/index';

export function useRelationshipCounts(uid?: string, refreshKey?: number) {
  const [followersCount, setFollowersCount] = useState<number | null>(null);
  const [followingCount, setFollowingCount] = useState<number | null>(null);

  useEffect(() => {
    if (!uid) {
      setFollowersCount(null);
      setFollowingCount(null);
      return;
    }

    let cancelled = false;

    Promise.all([socialApi.followers(), socialApi.following()])
      .then(([followers, following]) => {
        if (cancelled) return;
        setFollowersCount(followers.length);
        setFollowingCount(following.length);
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [uid, refreshKey]);

  return { followersCount, followingCount };
}
