import { SEARCH_INDEX } from '../../data/search/index.generated';
import { listeningResourcesFor } from '../../data/plan/listeningResources';
import type { CEFRLevel } from '../../types';

/**
 * Exam study plan.
 *
 * The central decision here is that the plan is NOT a stored calendar. Nothing
 * is assigned to a date in advance. What is stored is the backlog and which
 * items are finished; today's work is derived on every render as
 *
 *     remaining items ÷ days left
 *
 * Everything the feature needs falls out of that one choice. Miss a day and
 * tomorrow's load rises on its own. Do extra today and every later day gets
 * lighter. There is no reschedule step, no stale calendar to repair, and no way
 * for the plan to drift out of step with reality — which is exactly how stored
 * schedules fail.
 *
 * The catalogue is read from the generated search index rather than from the
 * content modules. That index already carries every title, level and section in
 * the app in one small file, so the plan can cover all of it without importing
 * the grammar or deck chunks.
 */

export type PlanSkill =
  | 'grammar' | 'vocab' | 'reading' | 'listening' | 'writing' | 'speaking' | 'structures';

export interface PlanItem {
  /** Stable across sessions; used as the completion key. */
  uid: string;
  skill: PlanSkill;
  title: string;
  subtitle?: string;
  minutes: number;
  /** How to open it. External links carry a url; the rest deep-link internally. */
  action:
    | { kind: 'grammar'; id: string }
    | { kind: 'quiz'; id: string }
    | { kind: 'training'; id: string }
    | { kind: 'deck'; theme: string }
    | { kind: 'link'; url: string };
}

export interface ExamPlanState {
  /** yyyy-mm-dd */
  examDate: string;
  level: CEFRLevel;
  createdAt: string;
  /** uid → yyyy-mm-dd it was completed. */
  done: Record<string, string>;
}

export const SKILL_ORDER: PlanSkill[] = [
  'grammar', 'vocab', 'reading', 'listening', 'writing', 'speaking', 'structures',
];

const SECTION_TO_SKILL: Record<string, PlanSkill> = {
  Leseverstehen: 'reading',
  Hörverstehen: 'listening',
  Schreiben: 'writing',
  Sprechen: 'speaking',
  Sprachbausteine: 'structures',
};

/** Local calendar day as yyyy-mm-dd — never UTC, or the day flips for half the world. */
export function today(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function daysBetween(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T00:00:00`);
  const b = new Date(`${toISO}T00:00:00`);
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

/**
 * Build the full backlog for a level, ordered so that consecutive items come
 * from different skills.
 *
 * The interleave is proportional rather than round-robin: at each step it takes
 * from whichever skill has consumed the smallest fraction of itself. With 55
 * grammar topics and 5 reading tasks that spreads both evenly across the whole
 * plan, where plain round-robin would exhaust reading in the first week.
 */
export function buildBacklog(level: CEFRLevel): PlanItem[] {
  const buckets = new Map<PlanSkill, PlanItem[]>(SKILL_ORDER.map((s) => [s, []]));

  for (const entry of SEARCH_INDEX) {
    if (entry.level !== level && !(entry.kind === 'deck' && (entry.level ?? '').includes(level))) continue;

    if (entry.kind === 'grammar') {
      buckets.get('grammar')!.push({
        uid: `grammar:${entry.id}`,
        skill: 'grammar',
        title: entry.title,
        subtitle: entry.group,
        minutes: 15,
        action: { kind: 'grammar', id: entry.id },
      });
      if (entry.quiz) {
        buckets.get('grammar')!.push({
          uid: `quiz:${entry.id}`,
          skill: 'grammar',
          title: `Quiz — ${entry.title}`,
          subtitle: entry.group,
          minutes: 10,
          action: { kind: 'quiz', id: entry.id },
        });
      }
    } else if (entry.kind === 'training') {
      const skill = SECTION_TO_SKILL[entry.group ?? ''];
      if (!skill) continue;
      buckets.get(skill)!.push({
        uid: `training:${entry.id}`,
        skill,
        title: entry.title,
        subtitle: entry.group,
        minutes: 15,
        action: { kind: 'training', id: entry.id },
      });
    } else if (entry.kind === 'deck') {
      buckets.get('vocab')!.push({
        uid: `deck:${entry.id}`,
        skill: 'vocab',
        title: entry.title,
        subtitle: entry.group,
        minutes: 15,
        action: { kind: 'deck', theme: entry.id },
      });
    }
  }

  for (const resource of listeningResourcesFor(level)) {
    buckets.get('listening')!.push({
      uid: `link:${resource.id}`,
      skill: 'listening',
      title: resource.title,
      subtitle: resource.what,
      // Length now belongs to the technique rather than the site, and the plan
      // does not pick one — a typical session is the honest figure here.
      minutes: 15,
      action: { kind: 'link', url: resource.url },
    });
  }

  // Proportional interleave.
  const sizes = new Map<PlanSkill, number>();
  const taken = new Map<PlanSkill, number>();
  for (const [skill, items] of buckets) {
    sizes.set(skill, items.length);
    taken.set(skill, 0);
  }

  const total = [...sizes.values()].reduce((n, v) => n + v, 0);
  const ordered: PlanItem[] = [];
  for (let i = 0; i < total; i += 1) {
    let best: PlanSkill | null = null;
    let bestRatio = Infinity;
    for (const skill of SKILL_ORDER) {
      const size = sizes.get(skill)!;
      if (size === 0 || taken.get(skill)! >= size) continue;
      const ratio = taken.get(skill)! / size;
      if (ratio < bestRatio) { bestRatio = ratio; best = skill; }
    }
    if (!best) break;
    ordered.push(buckets.get(best)![taken.get(best)!]);
    taken.set(best, taken.get(best)! + 1);
  }
  return ordered;
}

export interface PlanView {
  daysLeft: number;
  examPassed: boolean;
  total: number;
  doneCount: number;
  remaining: PlanItem[];
  /** How many must be finished per day from now to arrive on time. */
  perDay: number;
  todaysItems: PlanItem[];
  doneToday: number;
  /** Finished today's share already. */
  todayComplete: boolean;
  minutesToday: number;
  bySkill: { skill: PlanSkill; done: number; total: number }[];
  /**
   * Items behind where a flat pace would have put you. Positive means the daily
   * load has grown; this is what the UI reports instead of pretending nothing
   * was missed.
   */
  behindBy: number;
  onTrack: boolean;
}

export function buildPlanView(state: ExamPlanState, now = new Date()): PlanView {
  const backlog = buildBacklog(state.level);
  const day = today(now);
  const daysLeftRaw = daysBetween(day, state.examDate);
  const examPassed = daysLeftRaw < 0;
  // The exam day itself still counts as a day you can study.
  const daysLeft = Math.max(1, daysLeftRaw + 1);

  const remaining = backlog.filter((item) => !state.done[item.uid]);
  const doneCount = backlog.length - remaining.length;

  const perDay = Math.min(remaining.length, Math.ceil(remaining.length / daysLeft));
  const doneToday = Object.values(state.done).filter((d) => d === day).length;
  const todaysItems = remaining.slice(0, Math.max(0, perDay - doneToday));

  const bySkill = SKILL_ORDER.map((skill) => {
    const all = backlog.filter((i) => i.skill === skill);
    return { skill, total: all.length, done: all.filter((i) => state.done[i.uid]).length };
  }).filter((s) => s.total > 0);

  // A flat pace from the day the plan was created to the exam.
  const span = Math.max(1, daysBetween(state.createdAt, state.examDate) + 1);
  const elapsed = Math.min(span, Math.max(0, daysBetween(state.createdAt, day)));
  const expected = Math.round((backlog.length * elapsed) / span);
  const behindBy = Math.max(0, expected - doneCount);

  return {
    daysLeft: Math.max(0, daysLeftRaw),
    examPassed,
    total: backlog.length,
    doneCount,
    remaining,
    perDay,
    todaysItems,
    doneToday,
    todayComplete: todaysItems.length === 0 && remaining.length > 0,
    minutesToday: todaysItems.reduce((n, i) => n + i.minutes, 0),
    bySkill,
    behindBy,
    onTrack: behindBy === 0,
  };
}

// ── Persistence ─────────────────────────────────────────────────────────────
const KEY = 'sprako:examPlan';

export function loadPlan(): ExamPlanState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ExamPlanState>;
    if (!parsed?.examDate || !parsed.level) return null;
    return {
      examDate: parsed.examDate,
      level: parsed.level,
      createdAt: parsed.createdAt ?? today(),
      done: parsed.done ?? {},
    };
  } catch {
    return null;
  }
}

export function savePlan(state: ExamPlanState): void {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota / private mode */ }
}

export function clearPlan(): void {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
