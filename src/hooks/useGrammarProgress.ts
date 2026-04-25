import { useCallback, useEffect, useMemo, useState } from 'react';
import { collection, doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';

import { useAuth } from './useAuth';
import { db } from '../lib/firebase';

export interface GrammarProgressRecord {
  id: string;
  completed: boolean;
  difficult: boolean;
  lastScore: number | null;
  updatedAt: string | null;
  completedAt: string | null;
}

export function useGrammarProgress() {
  const { user } = useAuth();
  const [records, setRecords] = useState<GrammarProgressRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setRecords([]);
      setLoading(false);
      return;
    }

    const progressRef = collection(db, `users/${user.uid}/grammar_progress`);
    return onSnapshot(
      progressRef,
      (snapshot) => {
        setRecords(
          snapshot.docs.map((entry) => {
            const data = entry.data() as Partial<GrammarProgressRecord>;
            return {
              id: entry.id,
              completed: Boolean(data.completed),
              difficult: Boolean(data.difficult),
              lastScore: typeof data.lastScore === 'number' ? data.lastScore : null,
              updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : null,
              completedAt: typeof data.completedAt === 'string' ? data.completedAt : null,
            };
          }),
        );
        setLoading(false);
      },
      () => {
        setRecords([]);
        setLoading(false);
      },
    );
  }, [user]);

  const recordMap = useMemo(() => new Map(records.map((record) => [record.id, record])), [records]);

  const saveProgress = useCallback(
    async (topicId: string, patch: Partial<GrammarProgressRecord>) => {
      if (!user) {
        return;
      }

      const currentRecord = recordMap.get(topicId);
      const completed = patch.completed ?? currentRecord?.completed ?? false;
      const difficult = patch.difficult ?? currentRecord?.difficult ?? false;
      const lastScore = typeof patch.lastScore === 'number' ? patch.lastScore : currentRecord?.lastScore ?? null;
      const now = new Date().toISOString();

      await setDoc(
        doc(db, `users/${user.uid}/grammar_progress`, topicId),
        {
          completed,
          difficult,
          lastScore,
          updatedAt: now,
          completedAt: completed ? patch.completedAt ?? currentRecord?.completedAt ?? now : '',
          serverUpdatedAt: serverTimestamp(),
        },
        { merge: true },
      );
    },
    [recordMap, user],
  );

  return {
    loading,
    records,
    recordMap,
    saveProgress,
  };
}
