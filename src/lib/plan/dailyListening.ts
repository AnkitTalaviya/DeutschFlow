import { listeningResourcesFor, type ListeningResource } from '../../data/plan/listeningResources';
import type { CEFRLevel } from '../../types';
import { today } from './examPlan';

/**
 * One listening activity a day.
 *
 * The previous version showed the whole list on every screen, which meant the
 * same four links every time and no reason to open any of them. A list is a
 * bookmark folder; one task with a date on it is a habit.
 *
 * The pick is derived from the calendar day, not stored and not random: the same
 * day always gives the same activity, so the card does not change under the
 * learner mid-session, and tomorrow is reliably something else. Nothing has to
 * be written down for the rotation to work.
 *
 * The activity is completed on the other site. All this tracks is whether the
 * learner says they did it, which is what a streak needs and all it needs.
 */

const KEY = 'sprako:listening:daily';

export interface DailyListeningState {
  /** yyyy-mm-dd → resource id that was completed that day. */
  done: Record<string, string>;
  /** Bumped by "show me another", so a learner is never stuck with one they cannot use. */
  offset: number;
}

const EMPTY: DailyListeningState = { done: {}, offset: 0 };

/** Days since the epoch for a local calendar date — the rotation counter. */
function dayNumber(iso: string): number {
  return Math.floor(new Date(`${iso}T00:00:00`).getTime() / 86_400_000);
}

/**
 * The activity for a given day. Deterministic: same level, same day, same
 * offset always yields the same one.
 */
export function pickForDay(
  level: CEFRLevel,
  iso: string,
  offset = 0,
): ListeningResource | null {
  const pool = listeningResourcesFor(level);
  if (pool.length === 0) return null;
  const index = ((dayNumber(iso) + offset) % pool.length + pool.length) % pool.length;
  return pool[index];
}

/** Consecutive days completed, counting back from today. */
export function streak(state: DailyListeningState, iso = today()): number {
  let count = 0;
  const cursor = new Date(`${iso}T00:00:00`);
  // Today not being done yet must not break a run built yesterday, so start
  // from yesterday when today is still open.
  if (!state.done[iso]) cursor.setDate(cursor.getDate() - 1);
  for (;;) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    if (!state.done[`${y}-${m}-${d}`]) break;
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

export function loadDailyListening(): DailyListeningState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw) as Partial<DailyListeningState>;
    return { done: parsed.done ?? {}, offset: parsed.offset ?? 0 };
  } catch {
    return { ...EMPTY };
  }
}

export function saveDailyListening(state: DailyListeningState): void {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota / private mode */ }
}
