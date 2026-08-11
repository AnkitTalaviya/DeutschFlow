import {
  listeningResourcesFor, techniquesFor,
  type ListeningResource, type ListeningTechnique,
} from '../../data/plan/listeningResources';
import type { CEFRLevel } from '../../types';
import { today } from './examPlan';

/**
 * One listening activity a day, for as long as the preparation lasts.
 *
 * A day is a SITE paired with a TECHNIQUE, not a site on its own. Rotating sites
 * alone gave six-day loops at A1 — a learner with three months would have met
 * every link fifteen times. Pairing multiplies the schedule out to a hundred-odd
 * distinct sessions per level without inventing a single URL, and the variation
 * is in the part that matters: what you actually do with the audio.
 *
 * The pair list is ordered technique-major, so consecutive days always land on
 * different sites and the technique only advances once every site has had a turn.
 *
 * Nothing about the rotation is stored. It is derived from the calendar day, so
 * the same day always gives the same activity and tomorrow is reliably something
 * else. Only completions are written down, because that is all a streak needs.
 */

const KEY = 'sprako:listening:daily';

export interface DailyListeningState {
  /** yyyy-mm-dd → the pair id completed that day. */
  done: Record<string, string>;
  /** Bumped by "show me another", so a learner is never stuck on an unusable pick. */
  offset: number;
}

export interface DailyActivity {
  /** Stable id for the pairing, e.g. "easy-german:shadow". */
  id: string;
  resource: ListeningResource;
  technique: ListeningTechnique;
}

const EMPTY: DailyListeningState = { done: {}, offset: 0 };

function dayNumber(iso: string): number {
  return Math.floor(new Date(`${iso}T00:00:00`).getTime() / 86_400_000);
}

/**
 * Every valid site × technique pairing for a level, ordered so that consecutive
 * entries use different sites.
 */
export function activitiesFor(level: CEFRLevel): DailyActivity[] {
  const resources = listeningResourcesFor(level);
  const perResource = resources.map((r) => ({ resource: r, techniques: techniquesFor(r) }));
  const deepest = Math.max(0, ...perResource.map((p) => p.techniques.length));

  const out: DailyActivity[] = [];
  for (let t = 0; t < deepest; t += 1) {
    // Rotate the starting site each round. Sites offer different numbers of
    // techniques, so without this the shrinking rounds keep landing on the same
    // site at a round boundary — two identical days in a row.
    for (let i = 0; i < perResource.length; i += 1) {
      const { resource, techniques } = perResource[(i + t) % perResource.length];
      const technique = techniques[t];
      if (!technique) continue;
      out.push({ id: `${resource.id}:${technique.id}`, resource, technique });
    }
  }

  // Built technique-major, the list would hand out the same technique for a
  // week while only the site changed — five days of shadowing in a row. Walking
  // it with a stride coprime to its length scrambles both dimensions and still
  // visits every entry exactly once before wrapping, which is the property that
  // matters.
  const n = out.length;
  const strided: DailyActivity[] = [];
  if (n > 2) {
    let stride = Math.max(2, Math.round(n * 0.618));
    while (gcd(stride, n) !== 1) stride += 1;
    for (let k = 0; k < n; k += 1) strided.push(out[(k * stride) % n]);
  } else {
    strided.push(...out);
  }

  // The stride can still land the same site twice running. Repair by pulling a
  // later activity from a different site forward — deterministic, one pass.
  for (let i = 1; i < strided.length; i += 1) {
    if (strided[i].resource.id !== strided[i - 1].resource.id) continue;
    const j = strided.findIndex(
      (a, k) => k > i && a.resource.id !== strided[i - 1].resource.id,
    );
    if (j === -1) break;
    [strided[i], strided[j]] = [strided[j], strided[i]];
  }
  return strided;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** The activity for a given day. Deterministic for a level, day and offset. */
export function pickForDay(level: CEFRLevel, iso: string, offset = 0): DailyActivity | null {
  const all = activitiesFor(level);
  if (all.length === 0) return null;
  const index = ((dayNumber(iso) + offset) % all.length + all.length) % all.length;
  return all[index];
}

/** How many days a learner can practise before anything repeats. */
export function daysWithoutRepeat(level: CEFRLevel): number {
  return activitiesFor(level).length;
}

/** Consecutive days completed, counting back from today. */
export function streak(state: DailyListeningState, iso = today()): number {
  let count = 0;
  const cursor = new Date(`${iso}T00:00:00`);
  // Today still being open must not break a run built yesterday.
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
