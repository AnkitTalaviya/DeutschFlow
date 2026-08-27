// Global singleton learning-session hook.
//
// All components share the same LearningSessionState so that the attention
// score and daily-cap accounting are consistent across the whole app session.
// The 10-second tick and the Appwrite focus-XP write run exactly once.

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import {
  createLearningSession,
  tickSession,
  recordInteraction,
  recordScreenSwitch,
  awardEventXp,
  awardFocusXp,
  type LearningSessionState,
  type XpAward,
} from '../lib/progress/learningSession';
import { recordActivity } from '../lib/progress/activityRewards';
import { hasReachedDailyCap, getTodayXpEarned, DAILY_XP_CAP_FREE } from '../lib/progress/xpEngine';
import type { XpEventType } from '../lib/progress/xpEngine';

// ── Module-level singleton ────────────────────────────────────────────────────

let _session:     LearningSessionState | null = null;
let _uid:         string | null = null;
let _isPremium    = false;
let _tickHandle:  ReturnType<typeof setInterval> | null = null;
let _latestAward: XpAward | null = null;   // shared across all hook instances

// Subscribers that want to re-render when the session changes
const _subscribers = new Set<() => void>();

function notify() {
  _subscribers.forEach((fn) => fn());
}

function setSession(s: LearningSessionState, award?: XpAward | null) {
  _session = s;
  if (award !== undefined) _latestAward = award;
  notify();
}

function ensureSession(userId: string) {
  if (!_session || _session.userId !== userId) {
    _session = createLearningSession(userId);
  }
}

function startTick() {
  if (_tickHandle !== null) return;
  _tickHandle = setInterval(() => {
    if (!_session || !_uid) return;

    const ticked = tickSession(_session);
    const { session: withFocus, award } = awardFocusXp(ticked, _isPremium);
    setSession(withFocus, award ?? null);

    if (award && _uid) {
      void recordActivity({
        uid:          _uid,
        activityType: 'focus_time',
        theme:        `focus:time:${withFocus.focusRoundsEarned}`,
        xpEarned:     award.finalXp,
      });
    }
  }, 10_000);
}

function stopTick() {
  if (_tickHandle !== null) {
    clearInterval(_tickHandle);
    _tickHandle = null;
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

export interface LearningSessionAPI {
  /**
   * Award XP for a learning event.
   * Pass `silent: true` to accumulate XP without triggering the XpToast
   * (e.g. per-card flashcard events that should only show total at the end).
   */
  trackEvent: (eventType: XpEventType, customXp?: number, silent?: boolean) => XpAward | null;

  /** Signal any user interaction (tap, scroll, keystroke, flip). */
  signalInteraction: () => void;

  /** Call each time the app navigates to a different view. */
  signalScreenSwitch: () => void;

  /** Total XP earned this session (post-multiplier, post-cap). */
  sessionXp: number;

  /** Attention quality (0–1). */
  attentionScore: number;

  /** The most recent XpAward — watch for changes to drive XpToast. */
  latestAward: XpAward | null;

  /** True while the idle timer has paused active-time accumulation. */
  isPaused: boolean;

  /** True when today's XP cap is exhausted. */
  isCapReached: boolean;

  /** XP earned today across all sessions. */
  todayXp: number;
}

export function useLearningSession(): LearningSessionAPI {
  const { user } = useAuth();
  const [, forceRender] = useState(0);

  // Subscribe this component instance to global session updates
  useEffect(() => {
    const cb = () => forceRender((n) => n + 1);
    _subscribers.add(cb);
    return () => { _subscribers.delete(cb); };
  }, []);

  // Initialise / update global uid + premium flag; start the tick
  useEffect(() => {
    const nextUid = user?.uid ?? null;
    // This state is module-scoped, so it outlives every component that reads it.
    // ensureSession already rebuilds on a uid change, but the pending XP toast
    // did not — it would surface one learner's award to the next.
    if (nextUid !== _uid) {
      _latestAward = null;
      if (!nextUid) _session = null;
    }
    _uid       = nextUid;
    _isPremium = false; // extend when billing is wired up

    if (_uid) {
      ensureSession(_uid);
      startTick();
    } else {
      stopTick();
    }

    return () => {
      // Do NOT stop the tick on component unmount — it is global.
      // It is only stopped when the user logs out (uid → null).
    };
  }, [user?.uid]);

  // ── Actions ───────────────────────────────────────────────────────────────

  const trackEvent = useCallback((
    eventType: XpEventType,
    customXp?: number,
    silent?: boolean,
  ): XpAward | null => {
    if (!_session) return null;

    const { session, award } = awardEventXp(_session, eventType, _isPremium, customXp);
    // silent=true: update session state but don't touch _latestAward (no toast fires)
    setSession(session, silent ? undefined : (award ?? null));

    return award;
  }, []);

  const signalInteraction = useCallback(() => {
    if (!_session) return;
    setSession(recordInteraction(_session));
  }, []);

  const signalScreenSwitch = useCallback(() => {
    if (!_session) return;
    setSession(recordScreenSwitch(_session));
  }, []);

  // ── Snapshot ──────────────────────────────────────────────────────────────

  return {
    trackEvent,
    signalInteraction,
    signalScreenSwitch,
    sessionXp:     _session?.totalXpEarned ?? 0,
    attentionScore:_session?.attentionScore ?? 1.0,
    latestAward:   _latestAward,
    isPaused:      _session?.isPaused ?? false,
    isCapReached:  hasReachedDailyCap(_isPremium),
    todayXp:       getTodayXpEarned(),
  };
}
