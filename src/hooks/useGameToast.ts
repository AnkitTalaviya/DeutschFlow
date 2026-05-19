import { useEffect, useRef, useState } from 'react';

import { useAuth } from './useAuth';
import { socialApi } from '../lib/api/index';
import type { Notification } from '../lib/api/index';

export interface GameToastData {
  id: string;
  type: 'game_challenge' | 'game_challenge_result';
  message: string;
  won?: boolean;
  tied?: boolean;
  meta?: string;
  actorUid?: string;
  actorDisplayName?: string;
}

function toGameToast(n: Notification): GameToastData | null {
  if (n.type !== 'game_challenge' && n.type !== 'game_challenge_result') return null;

  let won: boolean | undefined;
  let tied: boolean | undefined;

  if (n.type === 'game_challenge_result' && n.meta && typeof n.meta === 'object') {
    const meta = n.meta as { won?: boolean; challengerScore?: number; challengeeScore?: number };
    won = meta.won === false;
    tied = meta.challengerScore === meta.challengeeScore;
  }

  return {
    id: String(n.id),
    type: n.type as GameToastData['type'],
    message: n.message,
    won,
    tied,
    meta: n.meta != null ? JSON.stringify(n.meta) : undefined,
    actorUid: n.actorId ?? undefined,
    actorDisplayName: n.actorDisplayName ?? undefined,
  };
}

export function useGameToast() {
  const { user } = useAuth();
  const [queue, setQueue] = useState<GameToastData[]>([]);
  const seenIdsRef = useRef<Set<string>>(new Set());
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!user?.uid) return;

    initializedRef.current = false;
    seenIdsRef.current.clear();
    let cancelled = false;

    const poll = async () => {
      try {
        const rows = await socialApi.notifications();
        if (cancelled) return;

        if (!initializedRef.current) {
          rows.forEach((n) => seenIdsRef.current.add(String(n.id)));
          initializedRef.current = true;
          return;
        }

        const newToasts: GameToastData[] = [];
        for (const n of rows) {
          const id = String(n.id);
          if (!seenIdsRef.current.has(id)) {
            seenIdsRef.current.add(id);
            const toast = toGameToast(n);
            if (toast) newToasts.push(toast);
          }
        }

        if (newToasts.length > 0) {
          setQueue((prev) => [...prev, ...newToasts]);
        }
      } catch { /* ignore */ }
    };

    void poll();
    pollRef.current = setInterval(() => { void poll(); }, 30_000);

    return () => {
      cancelled = true;
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    };
  }, [user?.uid]);

  const dismissToast = () => setQueue((prev) => prev.slice(1));

  return { toast: queue[0] ?? null, dismissToast };
}
