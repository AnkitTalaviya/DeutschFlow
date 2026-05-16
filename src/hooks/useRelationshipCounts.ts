import { useEffect, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';

import { COLLECTIONS, DATABASE_ID, databases, Query, realtime } from '../lib/appwrite';
import { documentChannel } from '../lib/appwrite/ids';

export function useRelationshipCounts(uid?: string, refreshKey?: number) {
  const [followersCount, setFollowersCount] = useState<number | null>(null);
  const [followingCount, setFollowingCount] = useState<number | null>(null);
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    if (!uid) {
      setFollowersCount(null);
      setFollowingCount(null);
      return;
    }

    let cancelled = false;

    const fetchCounts = () => {
      databases
        .listDocuments({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.userFollowers,
          queries: [Query.equal('userId', uid), Query.limit(1)],
        })
        .then((r) => { if (!cancelled) setFollowersCount(r.total); })
        .catch(() => {});

      databases
        .listDocuments({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.userFollowing,
          queries: [Query.equal('userId', uid), Query.limit(1)],
        })
        .then((r) => { if (!cancelled) setFollowingCount(r.total); })
        .catch(() => {});
    };

    fetchCounts();

    // followUser / unfollowUser both write to the user profile doc,
    // so subscribing here catches incoming follows without polling.
    const setup = async () => {
      try {
        const sub = await realtime.subscribe(
          documentChannel(COLLECTIONS.users, uid),
          (response) => {
            if (response.events.some((e) => e.includes('.update'))) {
              fetchCounts();
            }
          },
        );
        if (cancelled) void sub.unsubscribe();
        else subRef.current = sub;
      } catch {
        // realtime not available — counts still work via initial fetch + refreshKey
      }
    };

    void setup();

    return () => {
      cancelled = true;
      void subRef.current?.unsubscribe();
      subRef.current = null;
    };
  }, [uid, refreshKey]);

  return { followersCount, followingCount };
}
