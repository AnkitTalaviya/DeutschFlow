import { useCallback, useEffect, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';

import { useAuth } from './useAuth';
import { COLLECTIONS, realtime } from '../lib/appwrite';
import { collectionChannel } from '../lib/appwrite/ids';
import { fetchPendingChallenges } from '../lib/games/challengeService';
import type { GameChallengeDoc } from '../lib/social/socialTypes';
import type { GameDifficulty } from '../lib/games/gameTypes';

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

function mapRawChallenge(raw: Record<string, unknown>): GameChallengeDoc {
  return {
    id: raw.$id as string,
    challengerId: raw.challengerId as string,
    challengerName: raw.challengerName as string,
    challengerPhotoURL: raw.challengerPhotoURL as string,
    challengeeId: raw.challengeeId as string,
    gameType: raw.gameType as string,
    difficulty: (raw.difficulty as GameDifficulty) ?? 'medium',
    seed: Number(raw.seed),
    challengerScore: Number(raw.challengerScore),
    challengeeScore: raw.challengeeScore != null ? Number(raw.challengeeScore) : undefined,
    status: (raw.status as 'pending' | 'completed') ?? 'pending',
    createdAt: String(raw.createdAt),
  };
}

export function useGameChallenges() {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState<GameChallengeDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    if (!user?.uid) return;
    let cancelled = false;
    setLoading(true);

    const uid = user.uid;

    const setup = async () => {
      try {
        const all = await fetchPendingChallenges(uid);
        if (cancelled) return;
        const dismissed = getDismissed();
        setChallenges(all.filter((c) => !dismissed.has(c.id)));
      } catch { /* silent */ }
      finally { if (!cancelled) setLoading(false); }

      // Realtime: new challenges arrive without a page reload
      try {
        const sub = await realtime.subscribe(
          collectionChannel(COLLECTIONS.gameChallenges),
          (response) => {
            if (!response.events.some((e) => e.includes('.create'))) return;
            const raw = response.payload as Record<string, unknown>;
            if (raw.challengeeId !== uid) return;
            if (raw.status !== 'pending') return;
            const challenge = mapRawChallenge(raw);
            const dismissed = getDismissed();
            if (dismissed.has(challenge.id)) return;
            setChallenges((prev) =>
              prev.some((c) => c.id === challenge.id) ? prev : [challenge, ...prev],
            );
          },
        );
        if (cancelled) { void sub.unsubscribe(); }
        else { subRef.current = sub; }
      } catch { /* realtime optional */ }
    };

    void setup();

    return () => {
      cancelled = true;
      void subRef.current?.unsubscribe();
      subRef.current = null;
    };
  }, [user?.uid]);

  const dismissChallenge = useCallback((id: string) => {
    addDismissed(id);
    setChallenges((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return { challenges, loading, dismissChallenge };
}
