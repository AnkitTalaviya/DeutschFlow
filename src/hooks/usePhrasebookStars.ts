import { useCallback, useEffect, useMemo, useState } from 'react';
import { collection, deleteDoc, doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';

import { useAuth } from './useAuth';
import { db } from '../lib/firebase';
import type { PhrasebookEntry, PhrasebookScenario } from '../data/phrasebook';

function buildPhraseStarId(scenarioId: PhrasebookScenario['id'], phraseId: string) {
  return `${scenarioId}__${phraseId}`;
}

export function usePhrasebookStars() {
  const { user } = useAuth();
  const [starIds, setStarIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setStarIds([]);
      setLoading(false);
      return;
    }

    const starsRef = collection(db, `users/${user.uid}/phrasebook_stars`);
    return onSnapshot(
      starsRef,
      (snapshot) => {
        setStarIds(snapshot.docs.map((entry) => entry.id));
        setLoading(false);
      },
      () => {
        setStarIds([]);
        setLoading(false);
      },
    );
  }, [user]);

  const starSet = useMemo(() => new Set(starIds), [starIds]);

  const isStarred = useCallback(
    (scenarioId: PhrasebookScenario['id'], phraseId: string) => starSet.has(buildPhraseStarId(scenarioId, phraseId)),
    [starSet],
  );

  const toggleStar = useCallback(
    async (scenarioId: PhrasebookScenario['id'], phrase: PhrasebookEntry) => {
      if (!user) {
        return;
      }

      const starId = buildPhraseStarId(scenarioId, phrase.id);
      const entryRef = doc(db, `users/${user.uid}/phrasebook_stars`, starId);
      if (starSet.has(starId)) {
        await deleteDoc(entryRef);
        return;
      }

      await setDoc(entryRef, {
        scenarioId,
        phraseId: phrase.id,
        german: phrase.german,
        english: phrase.english,
        level: phrase.level,
        createdAt: new Date().toISOString(),
        serverCreatedAt: serverTimestamp(),
      });
    },
    [starSet, user],
  );

  return {
    loading,
    starIds,
    isStarred,
    toggleStar,
  };
}
