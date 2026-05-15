import { useEffect, useState } from 'react';

import { COLLECTIONS, DATABASE_ID, databases, Query } from '../lib/appwrite';

export function useRelationshipCounts(uid?: string, refreshKey?: number) {
  const [followersCount, setFollowersCount] = useState<number | null>(null);
  const [followingCount, setFollowingCount] = useState<number | null>(null);

  useEffect(() => {
    if (!uid) {
      setFollowersCount(null);
      setFollowingCount(null);
      return;
    }

    databases
      .listDocuments({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.userFollowers,
        queries: [Query.equal('userId', uid), Query.limit(1)],
      })
      .then((r) => setFollowersCount(r.total))
      .catch(() => {});

    databases
      .listDocuments({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.userFollowing,
        queries: [Query.equal('userId', uid), Query.limit(1)],
      })
      .then((r) => setFollowingCount(r.total))
      .catch(() => {});
  }, [uid, refreshKey]);

  return { followersCount, followingCount };
}
