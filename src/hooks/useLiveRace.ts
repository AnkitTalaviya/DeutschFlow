/**
 * Watching an opponent's score climb during a round, without a socket.
 *
 * There is no WebSocket layer in this app, and adding one would mean a server
 * to keep alive, reconnection, presence, and state that survives a dyno
 * restart. A race does not need any of that: each side reports how far it has
 * got and reads the other's, about once a second. On a good connection that is
 * indistinguishable from live; on a bad one it degrades into a slightly laggy
 * race rather than a broken one.
 *
 * Reporting is fire-and-forget on purpose. A dropped progress update costs the
 * opponent one second of staleness; blocking the game on it would cost the
 * player their round.
 */
import { useEffect, useRef, useState } from 'react';
import { gamesApi } from '../lib/api/index';

const POLL_MS = 1500;

export interface LiveRace {
  /** The other player's score so far, or null before they have started. */
  opponentProgress: number | null;
  /** Their finished score, once they have one. */
  opponentScore: number | null;
  /** Whether anyone has taken the other side of this challenge yet. */
  opponentJoined: boolean;
}

/**
 * @param challengeId  null for a solo round, which polls nothing.
 * @param myProgress   my score so far; reported whenever it changes.
 */
export function useLiveRace(challengeId: number | null, myProgress: number): LiveRace {
  const [state, setState] = useState<LiveRace>({
    opponentProgress: null,
    opponentScore: null,
    opponentJoined: false,
  });
  const lastReported = useRef(-1);

  // Report my own progress whenever it moves.
  useEffect(() => {
    if (challengeId === null || myProgress === lastReported.current) return;
    lastReported.current = myProgress;
    void gamesApi.reportProgress(challengeId, myProgress).catch(() => {
      // Let the next tick carry it. Retrying here would queue requests behind
      // a flaky connection and eventually fire them all at once.
      lastReported.current = -1;
    });
  }, [challengeId, myProgress]);

  // Poll the other side.
  useEffect(() => {
    if (challengeId === null) return;
    let cancelled = false;

    const tick = async () => {
      try {
        const live = await gamesApi.liveState(challengeId);
        if (cancelled) return;
        setState({
          opponentProgress: live.opponentProgress,
          opponentScore: live.opponentScore,
          opponentJoined: live.opponentJoined,
        });
      } catch {
        // A failed poll is not worth surfacing mid-round; the score simply
        // holds its last value until the next one lands.
      }
    };

    void tick();
    const id = setInterval(() => void tick(), POLL_MS);
    return () => { cancelled = true; clearInterval(id); };
  }, [challengeId]);

  return state;
}
