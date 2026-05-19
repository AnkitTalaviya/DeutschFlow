import { useCallback, useEffect, useRef, useState } from 'react';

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
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!user?.uid) {
      setChallenges([]);
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
      return;
    }

    let cancelled = false;
    setLoading(true);

    const load = async () => {
      try {
        const all = await fetchPendingChallenges(user.uid);
        if (cancelled) return;
        const dismissed = getDismissed();
        setChallenges(all.filter((c) => !dismissed.has(c.id)));
      } catch { /* silent */ }
      finally { if (!cancelled) setLoading(false); }
    };

    void load();
    pollRef.current = setInterval(() => { void load(); }, 15_000);

    return () => {
      cancelled = true;
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    };
  }, [user?.uid]);

  const dismissChallenge = useCallback((id: string) => {
    addDismissed(id);
    setChallenges((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return { challenges, loading, dismissChallenge };
}
