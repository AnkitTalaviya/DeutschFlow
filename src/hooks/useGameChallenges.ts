import { useCallback, useEffect, useState } from 'react';

import { useAuth } from './useAuth';
import { fetchPendingChallenges } from '../lib/games/challengeService';
import type { GameChallengeDoc } from '../lib/social/socialTypes';

const DISMISSED_KEY = 'deutschflow:game:dismissedChallenges';

function getDismissed(): Set<string> {
  try {
    return new Set(JSON.parse(sessionStorage.getItem(DISMISSED_KEY) ?? '[]') as string[]);
  } catch { return new Set(); }
}

function addDismissed(id: string) {
  const dismissed = getDismissed();
  dismissed.add(id);
  sessionStorage.setItem(DISMISSED_KEY, JSON.stringify([...dismissed]));
}

export function useGameChallenges() {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState<GameChallengeDoc[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user?.uid) return;
    let cancelled = false;
    setLoading(true);

    fetchPendingChallenges(user.uid)
      .then((all) => {
        if (cancelled) return;
        const dismissed = getDismissed();
        setChallenges(all.filter((c) => !dismissed.has(c.id)));
      })
      .catch(() => { /* silent — collection may not exist yet */ })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [user?.uid]);

  const dismissChallenge = useCallback((id: string) => {
    addDismissed(id);
    setChallenges((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return { challenges, loading, dismissChallenge };
}
