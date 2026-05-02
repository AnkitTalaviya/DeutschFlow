import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';

import { useAuth } from './useAuth';
import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, realtime, Role } from '../lib/appwrite';
import { collectionChannel } from '../lib/appwrite/ids';
import type { PhrasebookEntry, PhrasebookScenario } from '../data/phrasebook';

function buildStarId(scenarioId: PhrasebookScenario['id'], phraseId: string) {
  return `${scenarioId}__${phraseId}`;
}

export function usePhrasebookStars() {
  const { user } = useAuth();
  const [starIds, setStarIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  // Maps starId → Appwrite document $id for deletion
  const docIdMap = useRef<Map<string, string>>(new Map());
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    if (!user) {
      setStarIds([]);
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
          collectionId: COLLECTIONS.phrasebookStars,
          queries: [Query.equal('userId', user.uid), Query.limit(500)],
        });

        if (cancelled) return;

        const ids: string[] = [];
        result.documents.forEach((d) => {
          const starId = d.starId as string;
          ids.push(starId);
          docIdMap.current.set(starId, d.$id);
        });

        setStarIds(ids);
        setLoading(false);

        const sub = await realtime.subscribe(
          collectionChannel(COLLECTIONS.phrasebookStars),
          (response) => {
            const events = response.events;
            const raw = response.payload as Record<string, unknown>;
            if (raw.userId !== user.uid) return;

            const starId = raw.starId as string;
            const docId = raw.$id as string;

            if (events.some((e) => e.includes('.create'))) {
              docIdMap.current.set(starId, docId);
              setStarIds((prev) => [...prev, starId]);
            } else if (events.some((e) => e.includes('.delete'))) {
              docIdMap.current.delete(starId);
              setStarIds((prev) => prev.filter((id) => id !== starId));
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
          setStarIds([]);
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

  const starSet = useMemo(() => new Set(starIds), [starIds]);

  const isStarred = useCallback(
    (scenarioId: PhrasebookScenario['id'], phraseId: string) =>
      starSet.has(buildStarId(scenarioId, phraseId)),
    [starSet],
  );

  const toggleStar = useCallback(
    async (scenarioId: PhrasebookScenario['id'], phrase: PhrasebookEntry) => {
      if (!user) return;

      const starId = buildStarId(scenarioId, phrase.id);

      if (starSet.has(starId)) {
        const existingDocId = docIdMap.current.get(starId);
        if (!existingDocId) return;
        await databases.deleteDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.phrasebookStars,
          documentId: existingDocId,
        });
        return;
      }

      const newDocId = ID.unique();
      await databases.createDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.phrasebookStars,
        documentId: newDocId,
        data: {
          userId: user.uid,
          starId,
          scenarioId,
          phraseId: phrase.id,
          german: phrase.german,
          english: phrase.english,
          level: phrase.level,
          createdAt: new Date().toISOString(),
        },
        permissions: [
          Permission.read(Role.user(user.uid)),
          Permission.delete(Role.user(user.uid)),
        ],
      });
      docIdMap.current.set(starId, newDocId);
    },
    [starSet, user],
  );

  return { loading, starIds, isStarred, toggleStar };
}
