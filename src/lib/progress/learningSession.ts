// Learning Session Engine — pure logic, no React, no Appwrite.
//
// Tracks engagement quality during a study session and computes XP awards
// that reflect real learning effort rather than raw tap counts.
//
// Key concepts
//   attentionScore  0–1 quality signal derived from interaction density,
//                   idle gaps, and screen-switch rate.
//   XP multiplier   1.2× when focused, 1× normal, 0.5× distracted, 0.1× bot-like.
//   Daily cap       Checked against localStorage so no single day can be farmed.
//   Idle pause      > 45 s without any interaction suspends the active-time clock.
//   Rapid switch    ≥ 8 screen changes inside 20 s flags suspicious behaviour.

import {
  XP_EVENTS,
  XP_EVENT_LABELS,
  type XpEventType,
  getXpMultiplier,
  getRemainingDailyXp,
  consumeDailyXp,
} from './xpEngine';

// ── Public types ──────────────────────────────────────────────────────────────

export interface XpAward {
  eventType:     XpEventType;
  baseXp:        number;
  finalXp:       number;
  label:         string;
  attentionScore:number;
  timestamp:     number;
}

export interface LearningSessionState {
  sessionId:   string;
  userId:      string;
  startedAt:   number;

  // ── Active-time tracking ────────────────────────────────────────────────
  lastInteractionAt: number;
  activeSeconds:     number;
  idleSeconds:       number;
  idlePauses:        number;   // each crossing of IDLE_THRESHOLD increments this
  isPaused:          boolean;  // true while inside an idle gap

  // ── Interaction density (rolling 60 s window) ───────────────────────────
  interactionsInWindow: number;
  windowStartAt:        number;

  // ── Screen-switch anti-cheat ────────────────────────────────────────────
  screenSwitches:        number;
  lastScreenSwitchAt:    number;
  rapidWindowStart:      number;  // start of the current 20 s rapid-switch window
  switchesInRapidWindow: number;
  rapidSwitchFlags:      number;  // each time the threshold is crossed in a window

  // ── XP ─────────────────────────────────────────────────────────────────
  xpAwards:     XpAward[];
  totalXpEarned:number;

  // ── Focus-time bonus ────────────────────────────────────────────────────
  lastFocusXpAt:    number;
  focusRoundsEarned:number;

  // ── Computed score ──────────────────────────────────────────────────────
  attentionScore: number;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const IDLE_THRESHOLD_MS        = 45_000;  // 45 s
const INTERACTION_WINDOW_MS    = 60_000;  // rolling window for density calculation
const RAPID_SWITCH_WINDOW_MS   = 20_000;  // window for rapid-switch detection
const RAPID_SWITCH_THRESHOLD   = 8;       // switches per window before flagging

export const FOCUS_XP_INTERVAL_MINUTES = 5;       // every 5 active minutes
export const FOCUS_MIN_ATTENTION       = 0.5;     // quality floor for focus XP
export const FOCUS_MAX_ROUNDS          = 3;        // cap: 30 XP / session from focus

// ── Session lifecycle ─────────────────────────────────────────────────────────

export function createLearningSession(userId: string): LearningSessionState {
  const now = Date.now();
  return {
    sessionId:             `ls-${userId.slice(0, 8)}-${now.toString(36)}`,
    userId,
    startedAt:             now,
    lastInteractionAt:     now,
    activeSeconds:         0,
    idleSeconds:           0,
    idlePauses:            0,
    isPaused:              false,
    interactionsInWindow:  0,
    windowStartAt:         now,
    screenSwitches:        0,
    lastScreenSwitchAt:    now,
    rapidWindowStart:      now,
    switchesInRapidWindow: 0,
    rapidSwitchFlags:      0,
    xpAwards:              [],
    totalXpEarned:         0,
    lastFocusXpAt:         now,
    focusRoundsEarned:     0,
    attentionScore:        1.0,
  };
}

// ── Attention score ───────────────────────────────────────────────────────────

export function computeAttentionScore(s: LearningSessionState): number {
  const activeMins = s.activeSeconds / 60;

  // Insufficient data — optimistic default
  if (activeMins < 0.5) return 0.8;

  // Interaction density in the current window
  const interactionRate = s.interactionsInWindow / Math.max(activeMins, 1);
  const densityScore =
    interactionRate > 80  ? 0.1  // spam tapping
    : interactionRate > 40 ? 0.5  // suspiciously high
    : interactionRate < 0.5? 0.4  // nearly absent
    : 1.0;                         // healthy

  // Rapid screen-switch penalty
  const switchScore =
    s.rapidSwitchFlags >= 3 ? 0.1
    : s.rapidSwitchFlags >= 1 ? 0.65
    : 1.0;

  // Idle penalty — each idle pause degrades quality
  const idleFactor = Math.max(0, 1 - s.idlePauses * 0.12);

  return Math.max(0, Math.min(1, densityScore * switchScore * idleFactor));
}

// ── Session mutations (all return new state — immutable pattern) ──────────────

/** Call on every 10 s tick to advance the active / idle clock. */
export function tickSession(s: LearningSessionState, now = Date.now()): LearningSessionState {
  const msSinceInteraction = now - s.lastInteractionAt;
  const isIdle = msSinceInteraction > IDLE_THRESHOLD_MS;

  // Reset rolling interaction window when expired
  const windowAge = now - s.windowStartAt;
  const interactionsInWindow = windowAge > INTERACTION_WINDOW_MS ? 0 : s.interactionsInWindow;
  const windowStartAt        = windowAge > INTERACTION_WINDOW_MS ? now : s.windowStartAt;

  let { activeSeconds, idleSeconds, idlePauses, isPaused } = s;
  if (isIdle) {
    idleSeconds += 10;
    if (!isPaused) {
      idlePauses += 1;
      isPaused = true;
    }
  } else {
    activeSeconds += 10;
    isPaused = false;
  }

  const next = { ...s, activeSeconds, idleSeconds, idlePauses, isPaused, interactionsInWindow, windowStartAt };
  return { ...next, attentionScore: computeAttentionScore(next) };
}

/** Signal any meaningful user interaction (tap, scroll, flip, keypress). */
export function recordInteraction(s: LearningSessionState, now = Date.now()): LearningSessionState {
  const next = {
    ...s,
    lastInteractionAt:    now,
    isPaused:             false,
    interactionsInWindow: s.interactionsInWindow + 1,
  };
  return { ...next, attentionScore: computeAttentionScore(next) };
}

/** Signal a screen / view change to track rapid switching. */
export function recordScreenSwitch(s: LearningSessionState, now = Date.now()): LearningSessionState {
  const inWindow        = now - s.rapidWindowStart < RAPID_SWITCH_WINDOW_MS;
  const rapidWindowStart    = inWindow ? s.rapidWindowStart : now;
  const switchesInRapidWindow = inWindow ? s.switchesInRapidWindow + 1 : 1;
  const newFlag         = !inWindow ? 0 : (switchesInRapidWindow >= RAPID_SWITCH_THRESHOLD ? 1 : 0);
  const rapidSwitchFlags    = s.rapidSwitchFlags + newFlag;

  const next = {
    ...s,
    screenSwitches:        s.screenSwitches + 1,
    lastScreenSwitchAt:    now,
    rapidWindowStart,
    switchesInRapidWindow,
    rapidSwitchFlags,
    lastInteractionAt:     now,
    interactionsInWindow:  s.interactionsInWindow + 1,
  };
  return { ...next, attentionScore: computeAttentionScore(next) };
}

// ── XP awarding ──────────────────────────────────────────────────────────────

/**
 * Compute and award XP for a learning event.
 * Applies the attention multiplier and the daily cap before returning the award.
 * Returns `null` when the cap is reached or when the score is too low.
 */
export function awardEventXp(
  s:         LearningSessionState,
  eventType: XpEventType,
  isPremium: boolean,
  customXp?: number,
  now = Date.now(),
): { session: LearningSessionState; award: XpAward | null } {
  const baseXp = customXp ?? XP_EVENTS[eventType];
  if (baseXp <= 0) return { session: s, award: null };

  const multiplier = getXpMultiplier(s.attentionScore);
  let finalXp = Math.round(baseXp * multiplier);
  if (finalXp <= 0) return { session: s, award: null };

  const remaining = getRemainingDailyXp(isPremium);
  if (remaining <= 0) return { session: s, award: null };
  finalXp = Math.min(finalXp, remaining);

  consumeDailyXp(finalXp);

  const award: XpAward = {
    eventType,
    baseXp,
    finalXp,
    label:         XP_EVENT_LABELS[eventType],
    attentionScore:s.attentionScore,
    timestamp:     now,
  };

  return {
    award,
    session: {
      ...s,
      xpAwards:      [...s.xpAwards, award],
      totalXpEarned: s.totalXpEarned + finalXp,
    },
  };
}

// ── Focus-time XP ─────────────────────────────────────────────────────────────

export function isFocusXpReady(s: LearningSessionState, now = Date.now()): boolean {
  if (s.focusRoundsEarned >= FOCUS_MAX_ROUNDS)    return false;
  if (s.attentionScore < FOCUS_MIN_ATTENTION)      return false;
  if (s.activeSeconds / 60 < FOCUS_XP_INTERVAL_MINUTES) return false;
  return (now - s.lastFocusXpAt) / 60_000 >= FOCUS_XP_INTERVAL_MINUTES;
}

export function awardFocusXp(
  s:         LearningSessionState,
  isPremium: boolean,
  now = Date.now(),
): { session: LearningSessionState; award: XpAward | null } {
  if (!isFocusXpReady(s, now)) return { session: s, award: null };

  const { session, award } = awardEventXp(s, 'focus_time_bonus', isPremium, undefined, now);
  if (!award) return { session: s, award: null };

  return {
    award,
    session: {
      ...session,
      lastFocusXpAt:     now,
      focusRoundsEarned: s.focusRoundsEarned + 1,
    },
  };
}
