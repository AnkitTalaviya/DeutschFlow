import type { CEFRLevel } from '../../types';
import { today } from './examPlan';

/**
 * The engine behind "one activity a day", shared by listening and reading.
 *
 * A day is a SITE paired with a TECHNIQUE. A site has effectively unlimited
 * material; the technique is what you do with it. Pairing is what makes months
 * of distinct daily work possible from a couple of dozen real, checkable links
 * instead of hundreds of invented ones — and varying the technique is what
 * actually builds the skill.
 *
 * Nothing about the rotation is stored. It is derived from the calendar day, so
 * the same day always gives the same activity and tomorrow is reliably something
 * else. Only completions are written down, which is all a streak needs.
 */

export type ResourceFeature = 'subtitles' | 'transcript' | 'exercises' | 'youtube' | 'glossary';

export interface DailyResource {
  id: string;
  title: string;
  /** What the site is, in one line. */
  what: string;
  url: string;
  features: ResourceFeature[];
  levels: CEFRLevel[];
}

export interface DailyTechnique {
  id: string;
  /** Short name for the badge. */
  label: string;
  /** The instruction. */
  task: string;
  minutes: number;
  /** Only offered on sites that have these. Empty works anywhere. */
  needs: ResourceFeature[];
}

export interface DailyLibrary {
  resources: DailyResource[];
  techniques: DailyTechnique[];
}

export interface DailyActivity {
  /** Stable id for the pairing, e.g. "easy-german:shadow". */
  id: string;
  resource: DailyResource;
  technique: DailyTechnique;
}

export interface DailyState {
  /** yyyy-mm-dd → the pair id completed that day. */
  done: Record<string, string>;
  /** Bumped by "show me another", so nobody is stuck on an unusable pick. */
  offset: number;
}

export function resourcesFor(library: DailyLibrary, level: CEFRLevel): DailyResource[] {
  return library.resources.filter((r) => r.levels.includes(level));
}

export function techniquesFor(library: DailyLibrary, resource: DailyResource): DailyTechnique[] {
  return library.techniques.filter(
    (t) => t.needs.every((need) => resource.features.includes(need)),
  );
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/**
 * Every valid site × technique pairing for a level, ordered so that consecutive
 * days differ in BOTH dimensions as far as possible.
 */
export function activitiesFor(library: DailyLibrary, level: CEFRLevel): DailyActivity[] {
  const resources = resourcesFor(library, level);
  const perResource = resources.map((r) => ({
    resource: r,
    techniques: techniquesFor(library, r),
  }));
  const deepest = Math.max(0, ...perResource.map((p) => p.techniques.length));

  const rounds: DailyActivity[] = [];
  for (let t = 0; t < deepest; t += 1) {
    // Rotate the starting site each round: sites offer different numbers of
    // techniques, so the rounds shrink unevenly and would otherwise repeat a
    // site across a round boundary.
    for (let i = 0; i < perResource.length; i += 1) {
      const { resource, techniques } = perResource[(i + t) % perResource.length];
      const technique = techniques[t];
      if (!technique) continue;
      rounds.push({ id: `${resource.id}:${technique.id}`, resource, technique });
    }
  }

  // Built round by round, the list hands out one technique for a week while only
  // the site changes. Walking it with a stride coprime to its length scrambles
  // both dimensions and still visits every entry exactly once before wrapping.
  const n = rounds.length;
  let out = rounds;
  if (n > 2) {
    let stride = Math.max(2, Math.round(n * 0.618));
    while (gcd(stride, n) !== 1) stride += 1;
    out = Array.from({ length: n }, (_, k) => rounds[(k * stride) % n]);
  }

  // The stride can still land the same site twice running. A single swap pass
  // is not enough — moving the offender can create a fresh clash further along
  // that the pass has already gone past. Rebuilding greedily cannot: at each
  // step take the earliest activity whose site differs from the one just
  // emitted, which keeps the strided order wherever it already worked.
  const remaining = [...out];
  const spread: DailyActivity[] = [];
  let lastSite = '';
  while (remaining.length > 0) {
    let index = remaining.findIndex((a) => a.resource.id !== lastSite);
    // Only when every remaining activity is from the same site — unavoidable,
    // and only reachable at the very end of a level with one site left.
    if (index === -1) index = 0;
    const [next] = remaining.splice(index, 1);
    spread.push(next);
    lastSite = next.resource.id;
  }

  // The list is a CYCLE — after the last activity the rotation wraps back to
  // the first — so the seam between them counts as two consecutive days too.
  // Swap the first entry with one that fits on both sides.
  const n2 = spread.length;
  if (n2 > 3 && spread[0].resource.id === spread[n2 - 1].resource.id) {
    const site = (i: number) => spread[i].resource.id;
    for (let k = 2; k < n2 - 1; k += 1) {
      const fitsAtFront = site(k) !== site(n2 - 1) && site(k) !== site(1);
      const oldFrontFitsAtK = site(0) !== site(k - 1) && site(0) !== site(k + 1);
      if (fitsAtFront && oldFrontFitsAtK) {
        [spread[0], spread[k]] = [spread[k], spread[0]];
        break;
      }
    }
  }
  return spread;
}

function dayNumber(iso: string): number {
  return Math.floor(new Date(`${iso}T00:00:00`).getTime() / 86_400_000);
}

/** The activity for a given day. Deterministic for a library, level and offset. */
export function pickForDay(
  library: DailyLibrary,
  level: CEFRLevel,
  iso: string,
  offset = 0,
): DailyActivity | null {
  const all = activitiesFor(library, level);
  if (all.length === 0) return null;
  const index = ((dayNumber(iso) + offset) % all.length + all.length) % all.length;
  return all[index];
}

/** How many days a learner can practise before anything repeats. */
export function daysWithoutRepeat(library: DailyLibrary, level: CEFRLevel): number {
  return activitiesFor(library, level).length;
}

/** Consecutive days completed, counting back from today. */
export function streak(state: DailyState, iso = today()): number {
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

const EMPTY: DailyState = { done: {}, offset: 0 };

export function loadDaily(key: string): DailyState {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw) as Partial<DailyState>;
    return { done: parsed.done ?? {}, offset: parsed.offset ?? 0 };
  } catch {
    return { ...EMPTY };
  }
}

export function saveDaily(key: string, state: DailyState): void {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* quota / private mode */ }
}
