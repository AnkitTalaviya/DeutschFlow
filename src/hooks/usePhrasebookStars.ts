import { useCallback, useEffect, useMemo, useState } from 'react';

import { useAuth } from './useAuth';
import { contentApi } from '../lib/api/index';
import type { PhrasebookEntry, PhrasebookScenario } from '../data/phrasebook';

function buildStarId(scenarioId: PhrasebookScenario['id'], phraseId: string) {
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

    setLoading(true);
    let cancelled = false;

    contentApi.phrasebookStars()
      .then((rows) => {
        if (cancelled) return;
        setStarIds((rows as Array<{ phraseId: string }>).map((r) => r.phraseId));
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setStarIds([]);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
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
        setStarIds((prev) => prev.filter((id) => id !== starId));
        await contentApi.unstarPhrase(starId).catch(() => {
          setStarIds((prev) => [...prev, starId]);
        });
      } else {
        setStarIds((prev) => [...prev, starId]);
        await contentApi.starPhrase(starId).catch(() => {
          setStarIds((prev) => prev.filter((id) => id !== starId));
        });
      }
    },
    [starSet, user],
  );

  return { loading, starIds, isStarred, toggleStar };
}
