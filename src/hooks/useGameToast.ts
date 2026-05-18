import { useEffect, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';

import { useAuth } from './useAuth';
import { COLLECTIONS, realtime } from '../lib/appwrite';
import { collectionChannel } from '../lib/appwrite/ids';

export interface GameToastData {
  id: string;
  type: 'game_challenge' | 'game_challenge_result';
  message: string;
  /** true = challenger won (challengee lost), false = challenger lost */
  won?: boolean;
  tied?: boolean;
  meta?: string;
  actorUid?: string;
  actorDisplayName?: string;
}

export function useGameToast() {
  const { user } = useAuth();
  const [queue, setQueue] = useState<GameToastData[]>([]);
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    if (!user?.uid) return;
    let cancelled = false;
    const uid = user.uid;

    const setup = async () => {
      try {
        const sub = await realtime.subscribe(
          collectionChannel(COLLECTIONS.notifications),
          (response) => {
            if (!response.events.some((e) => e.includes('.create'))) return;
            const raw = response.payload as Record<string, unknown>;
            if (raw.userId !== uid) return;

            const type = raw.type as string;
            if (type !== 'game_challenge' && type !== 'game_challenge_result') return;

            let won: boolean | undefined;
            let tied: boolean | undefined;
            if (type === 'game_challenge_result' && typeof raw.meta === 'string') {
              try {
                const meta = JSON.parse(raw.meta) as {
                  won?: boolean;
                  challengerScore?: number;
                  challengeeScore?: number;
                };
                // meta.won = challengee beat challenger → challenger lost
                won = meta.won === false; // challenger won
                tied = meta.challengerScore === meta.challengeeScore;
              } catch { /* ignore */ }
            }

            setQueue((prev) => [
              ...prev,
              {
                id: raw.$id as string,
                type: type as GameToastData['type'],
                message: typeof raw.message === 'string' ? raw.message : '',
                won,
                tied,
                meta: typeof raw.meta === 'string' ? raw.meta : undefined,
                actorUid: typeof raw.actorUid === 'string' ? raw.actorUid : undefined,
                actorDisplayName: typeof raw.actorDisplayName === 'string' ? raw.actorDisplayName : undefined,
              },
            ]);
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

  const dismissToast = () => setQueue((prev) => prev.slice(1));

  return { toast: queue[0] ?? null, dismissToast };
}
