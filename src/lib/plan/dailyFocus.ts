/**
 * One thing to learn today, out of far too many things.
 *
 * The app holds hundreds of grammar topics and dozens of decks. Presented as a
 * catalogue that is a paralysing amount of choice, and the honest answer to
 * "what should I do today?" is buried in it. This picks exactly one and lets
 * the learner say what to do with it.
 *
 * Three dispositions, because "done" is not one thing:
 *
 *   finished  — I know this. Never offer it again.
 *   later     — not today. Come back on some random future day.
 *   tomorrow  — I worked on it and I want it again tomorrow.
 *
 * The rotation alternates grammar and vocabulary day by day, so consecutive
 * days differ in kind and not only in title. That falls back to whichever pool
 * still has material when the other runs dry.
 *
 * What is stored is only the dispositions and which card each day showed. The
 * pick itself is derived from the calendar, so today's card survives a refresh
 * and tomorrow is reliably something else.
 *
 * `finished` for a grammar topic is deliberately NOT stored here — it is the
 * same fact as completing that topic in the grammar browser, which already
 * lives in `grammar_progress.completed`. Keeping a second copy would let the
 * two disagree, and the one in the database is the one that syncs.
 */
import type { CEFRLevel } from '../../types';

export type FocusKind = 'grammar' | 'deck';

export interface FocusCandidate {
  /** `kind:id` — the identity used by every disposition. */
  key: string;
  kind: FocusKind;
  /** Grammar topic id, or the deck's theme label (what the deck screen opens by). */
  id: string;
  title: string;
  level: CEFRLevel;
  /** Grammar category, or how many cards a deck holds. */
  detail?: string;
}

export interface FocusState {
  /** Keys never to offer again. Grammar lives in grammar_progress instead. */
  finished: Record<string, true>;
  /** key → the ISO day it becomes eligible again. */
  snoozed: Record<string, string>;
  /** ISO day → the key that must be shown that day. */
  pinned: Record<string, string>;
  /** ISO day → the key actually shown, so a day's pick survives a refresh. */
  shown: Record<string, string>;
  /** ISO day → how many times "later" was tapped, which advances the pick. */
  skips: Record<string, number>;
  /** ISO day → the key the day was settled with. */
  done: Record<string, string>;
}

export const EMPTY_FOCUS: FocusState = {
  finished: {}, snoozed: {}, pinned: {}, shown: {}, skips: {}, done: {},
};

export const SNOOZE_MIN_DAYS = 4;
export const SNOOZE_MAX_DAYS = 24;

export function focusKey(kind: FocusKind, id: string): string {
  return kind + ':' + id;
}

export function dayNumber(iso: string): number {
  return Math.floor(new Date(iso + 'T00:00:00').getTime() / 86_400_000);
}

export function addDays(iso: string, days: number): string {
  const d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + day;
}

/** Everything still worth offering on a given day. */
export function eligible(
  pool: FocusCandidate[],
  state: FocusState,
  iso: string,
): FocusCandidate[] {
  return pool.filter((c) => {
    if (state.finished[c.key]) return false;
    const until = state.snoozed[c.key];
    // Snoozed until a day that has arrived is eligible again.
    return !until || until <= iso;
  });
}

/**
 * The candidate for a day.
 *
 * Order of authority: what this day already showed, then anything pinned to it
 * by yesterday's "tomorrow", then the rotation.
 */
export function pickFocus(
  pool: FocusCandidate[],
  state: FocusState,
  iso: string,
): FocusCandidate | null {
  const open = eligible(pool, state, iso);
  if (open.length === 0) return null;

  const alreadyShown = state.shown[iso];
  if (alreadyShown) {
    const found = open.find((c) => c.key === alreadyShown);
    // Missing means it was just snoozed or finished — fall through to a new pick.
    if (found) return found;
  }

  const pinned = state.pinned[iso];
  if (pinned) {
    const found = open.find((c) => c.key === pinned);
    if (found) return found;
  }

  // Alternate kind by day so consecutive days differ in more than the title,
  // falling back to whatever is left once one side is exhausted.
  const want: FocusKind = dayNumber(iso) % 2 === 0 ? 'grammar' : 'deck';
  const preferred = open.filter((c) => c.kind === want);
  const list = preferred.length > 0 ? preferred : open;

  const skips = state.skips[iso] ?? 0;
  const index = (((dayNumber(iso) + skips) % list.length) + list.length) % list.length;
  return list[index];
}

// ── Dispositions ─────────────────────────────────────────────────────────────
// Each returns a new state; none mutates. Callers persist the result.

/** Record what today is showing, so a refresh does not reshuffle it. */
export function rememberShown(state: FocusState, iso: string, key: string): FocusState {
  if (state.shown[iso] === key) return state;
  return { ...state, shown: { ...state.shown, [iso]: key } };
}

/** "Fertig" — I know this. Settles the day and retires the item. */
export function finish(state: FocusState, key: string, iso: string): FocusState {
  return {
    ...state,
    finished: { ...state.finished, [key]: true },
    done: { ...state.done, [iso]: key },
  };
}

/**
 * "Später" — not today. Comes back on a random day a few weeks out, and today
 * moves on to the next candidate rather than leaving the learner with nothing.
 *
 * `random` is injected so the spread is testable; production passes Math.random.
 */
export function later(
  state: FocusState,
  key: string,
  iso: string,
  random: () => number = Math.random,
): FocusState {
  const span = SNOOZE_MAX_DAYS - SNOOZE_MIN_DAYS + 1;
  const gap = SNOOZE_MIN_DAYS + Math.floor(random() * span);
  return {
    ...state,
    snoozed: { ...state.snoozed, [key]: addDays(iso, gap) },
    skips: { ...state.skips, [iso]: (state.skips[iso] ?? 0) + 1 },
  };
}

/** "Morgen nochmal" — worked on it, want it again tomorrow. */
export function repeatTomorrow(state: FocusState, key: string, iso: string): FocusState {
  return {
    ...state,
    pinned: { ...state.pinned, [addDays(iso, 1)]: key },
    done: { ...state.done, [iso]: key },
  };
}

/**
 * Undo the last disposition for a day.
 *
 * "Fertig" is the only irreversible action here — it removes an item from every
 * future day — so a mistap has to be recoverable while the card is still up.
 */
export function undo(state: FocusState, key: string, iso: string): FocusState {
  const finished = { ...state.finished };
  const snoozed = { ...state.snoozed };
  const pinned = { ...state.pinned };
  const done = { ...state.done };
  const skips = { ...state.skips };
  const tomorrow = addDays(iso, 1);

  delete finished[key];
  delete snoozed[key];
  delete done[iso];
  if (pinned[tomorrow] === key) delete pinned[tomorrow];
  if (skips[iso]) skips[iso] = Math.max(0, skips[iso] - 1);

  return { ...state, finished, snoozed, pinned, done, skips };
}

/** How many days of material remain before anything would repeat. */
export function daysOfMaterial(pool: FocusCandidate[], state: FocusState, iso: string): number {
  return eligible(pool, state, iso).length;
}

// ── Persistence ──────────────────────────────────────────────────────────────

export const FOCUS_STORAGE_KEY = 'sprako:daily:focus';

export function loadFocus(key = FOCUS_STORAGE_KEY): FocusState {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { ...EMPTY_FOCUS };
    const p = JSON.parse(raw) as Partial<FocusState>;
    return {
      finished: p.finished ?? {},
      snoozed:  p.snoozed  ?? {},
      pinned:   p.pinned   ?? {},
      shown:    p.shown    ?? {},
      skips:    p.skips    ?? {},
      done:     p.done     ?? {},
    };
  } catch {
    return { ...EMPTY_FOCUS };
  }
}

export function saveFocus(state: FocusState, key = FOCUS_STORAGE_KEY): void {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* quota / private mode */ }
}
