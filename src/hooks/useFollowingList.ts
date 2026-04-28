import { useEffect, useState } from 'react';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';

import { db } from '../lib/firebase';
import { getRelationshipList } from '../lib/social/followService';
import type { SocialUserSummary } from '../lib/social/socialTypes';

export function useFollowingList(uid?: string, fallbackIds: string[] = []) {
  const [users, setUsers] = useState<SocialUserSummary[]>([]);
  const [loading, setLoading] = useState(Boolean(uid));
  const [error, setError] = useState<string | null>(null);
  const fallbackKey = fallbackIds.join('|');

  useEffect(() => {
    const fallbackUserIds = fallbackKey ? fallbackKey.split('|') : [];

    if (!uid) {
      setUsers([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = onSnapshot(
      query(collection(db, `users/${uid}/following`), orderBy('followedAt', 'desc'), limit(50)),
      (snapshot) => {
        if (!snapshot.empty) {
          setUsers(
            snapshot.docs.map((entry) => ({
              uid: entry.id,
              displayName: entry.data().displayName || 'DeutschFlow Learner',
              photoURL: entry.data().photoURL || '',
              level: entry.data().level || 'A1',
              followedAt: entry.data().followedAt,
            })),
          );
          setLoading(false);
          setError(null);
          return;
        }

        getRelationshipList(uid, 'following', fallbackUserIds)
          .then((fallbackUsers) => {
            setUsers(fallbackUsers);
            setError(null);
          })
          .catch((listError) => {
            console.error('Loading following failed:', listError);
            setError('Could not load following right now.');
          })
          .finally(() => setLoading(false));
      },
      (listError) => {
        console.error('Following listener failed:', listError);
        getRelationshipList(uid, 'following', fallbackUserIds)
          .then((fallbackUsers) => {
            setUsers(fallbackUsers);
            setError(null);
          })
          .catch((fallbackError) => {
            console.error('Following fallback failed:', fallbackError);
            setError('Could not load following right now.');
          })
          .finally(() => setLoading(false));
      },
    );

    return unsubscribe;
  }, [fallbackKey, uid]);

  return { users, loading, error };
}
