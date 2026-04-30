import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';

import { useAuth } from './useAuth';
import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, realtime, Role } from '../lib/appwrite';
import { collectionChannel } from '../lib/appwrite/ids';

export interface GrammarProgressRecord {
  id: string;
  completed: boolean;
  difficult: boolean;
  lastScore: number | null;
  updatedAt: string | null;
  completedAt: string | null;
  quizBestScore: number | null;
  quizAttemptsCount: number;
  lastQuizScore: number | null;
  lastQuizAt: string | null;
  completedQuiz: boolean;
}

function normalizeProgressDoc(doc: Record<string, unknown>): GrammarProgressRecord {
  return {
    id: doc.topicId as string,
    completed: Boolean(doc.completed),
    difficult: Boolean(doc.difficult),
    lastScore: typeof doc.lastScore === 'number' ? doc.lastScore : null,
    updatedAt: typeof doc.updatedAt === 'string' ? doc.updatedAt : null,
    completedAt: typeof doc.completedAt === 'string' ? doc.completedAt : null,
    quizBestScore: typeof doc.quizBestScore === 'number' ? doc.quizBestScore : null,
    quizAttemptsCount: typeof doc.quizAttemptsCount === 'number' ? doc.quizAttemptsCount : 0,
    lastQuizScore: typeof doc.lastQuizScore === 'number' ? doc.lastQuizScore : null,
    lastQuizAt: typeof doc.lastQuizAt === 'string' ? doc.lastQuizAt : null,
    completedQuiz: Boolean(doc.completedQuiz),
  };
}

export function useGrammarProgress() {
  const { user } = useAuth();
  const [records, setRecords] = useState<GrammarProgressRecord[]>([]);
  const [loading, setLoading] = useState(true);
  // Maps topicId → Appwrite document $id for updates
  const docIdMap = useRef<Map<string, string>>(new Map());
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    if (!user) {
      setRecords([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    let cancelled = false;
    docIdMap.current.clear();

    const setup = async () => {
      try {
        const result = await databases.listDocuments({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.grammarProgress,
          queries: [Query.equal('userId', user.uid), Query.limit(100)],
        });

        if (cancelled) return;

        const loaded = result.documents.map((d) => {
          const raw = d as unknown as Record<string, unknown>;
          docIdMap.current.set(raw.topicId as string, d.$id);
          return normalizeProgressDoc(raw);
        });

        setRecords(loaded);
        setLoading(false);

        const sub = await realtime.subscribe(
          collectionChannel(COLLECTIONS.grammarProgress),
          (response) => {
            const events = response.events;
            const raw = response.payload as Record<string, unknown>;
            const topicId = raw.topicId as string;
            const docId = raw.$id as string;

            if (events.some((e) => e.includes('.create') || e.includes('.update'))) {
              docIdMap.current.set(topicId, docId);
              const record = normalizeProgressDoc(raw);
              setRecords((prev) => {
                const idx = prev.findIndex((r) => r.id === topicId);
                return idx >= 0
                  ? prev.map((r, i) => (i === idx ? record : r))
                  : [...prev, record];
              });
            } else if (events.some((e) => e.includes('.delete'))) {
              docIdMap.current.delete(topicId);
              setRecords((prev) => prev.filter((r) => r.id !== topicId));
            }
          },
        );

        if (cancelled) {
          void sub.unsubscribe();
        } else {
          subRef.current = sub;
        }
      } catch {
        if (!cancelled) {
          setRecords([]);
          setLoading(false);
        }
      }
    };

    void setup();

    return () => {
      cancelled = true;
      void subRef.current?.unsubscribe();
      subRef.current = null;
    };
  }, [user]);

  const recordMap = useMemo(() => new Map(records.map((r) => [r.id, r])), [records]);

  const saveProgress = useCallback(
    async (topicId: string, patch: Partial<GrammarProgressRecord>) => {
      if (!user) return;

      const current = recordMap.get(topicId);
      const completed = patch.completed ?? current?.completed ?? false;
      const difficult = patch.difficult ?? current?.difficult ?? false;
      const lastScore = typeof patch.lastScore === 'number' ? patch.lastScore : current?.lastScore ?? null;
      const now = new Date().toISOString();

      const data = {
        userId: user.uid,
        topicId,
        completed,
        difficult,
        lastScore,
        updatedAt: now,
        completedAt: completed ? patch.completedAt ?? current?.completedAt ?? now : '',
      };

      const existingDocId = docIdMap.current.get(topicId);
      if (existingDocId) {
        await databases.updateDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.grammarProgress,
          documentId: existingDocId,
          data,
        });
      } else {
        const newDocId = ID.unique();
        await databases.createDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.grammarProgress,
          documentId: newDocId,
          data,
          permissions: [
            Permission.read(Role.user(user.uid)),
            Permission.update(Role.user(user.uid)),
            Permission.delete(Role.user(user.uid)),
          ],
        });
        docIdMap.current.set(topicId, newDocId);
      }
    },
    [recordMap, user],
  );

  return { loading, records, recordMap, saveProgress };
}
