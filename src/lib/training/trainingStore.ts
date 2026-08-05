import type { TrainingResult } from '../../types/training';

/**
 * Local record of finished training tasks.
 *
 * Deliberately localStorage-only and additive: nothing here touches the
 * existing profile, XP, streak or SRS data. It exists so the hub can show what
 * has been done and what a learner keeps getting wrong — not to grade anyone.
 *
 * Only the best attempt per task is kept. Re-doing a task after reviewing the
 * grammar is exactly the behaviour worth encouraging, so a worse second run
 * must never overwrite a better first one.
 */

const KEY = 'sprako:training:results';

type Store = Record<string, TrainingResult>;

function read(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Store) : {};
  } catch {
    return {};
  }
}

function write(store: Store): void {
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* quota / private mode */ }
}

export function getResults(): Store {
  return read();
}

export function getResult(taskId: string): TrainingResult | undefined {
  return read()[taskId];
}

export function saveResult(result: TrainingResult): void {
  const store = read();
  const existing = store[result.taskId];
  const better =
    !existing ||
    result.correct / result.total >= existing.correct / existing.total;
  if (better) {
    store[result.taskId] = result;
    write(store);
  }
}

/**
 * Grammar points missed most often across everything attempted — the honest
 * answer to "what should I work on", drawn from the learner's own mistakes
 * rather than from a level label.
 */
export function weakestPoints(limit = 5): { point: string; misses: number }[] {
  const counts = new Map<string, number>();
  for (const result of Object.values(read())) {
    for (const point of result.weakPoints) {
      counts.set(point, (counts.get(point) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([point, misses]) => ({ point, misses }))
    .sort((a, b) => b.misses - a.misses)
    .slice(0, limit);
}
