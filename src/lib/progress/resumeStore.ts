/**
 * Resume points — "you were on card 12 of 40, carry on?"
 *
 * Study sessions were entirely in-memory: leaving a deck threw the position
 * away, so reopening it always restarted from the first card. This store keeps
 * the place so the learner can pick it up again.
 *
 * Deliberately generic. Flashcards use it today; grammar topics and training
 * tasks can store a point under their own `kind` without touching this file.
 *
 * Everything is per user and lives in localStorage, so it survives a reload and
 * an app close but never leaves the device — no schema change, no migration,
 * and nothing here can affect a user's SRS schedule or streak.
 */

export type ResumeKind = 'flashcards' | 'grammar' | 'training';

export interface ResumePoint {
  kind: ResumeKind;
  /** Stable identifier for the thing being studied — a deck title, a topic id. */
  key: string;
  /** What to show the learner in the prompt. */
  label: string;
  /** Zero-based position when the point was saved. */
  index: number;
  total: number;
  /**
   * Id of the item the learner was on. The deck can be rebuilt, refiltered or
   * reshuffled between visits, so the index alone is not trustworthy — this
   * lets `resolveResumeIndex` find the same card wherever it now sits.
   */
  itemId?: string;
  /**
   * Free-form state for kinds that are not a simple position. A training task
   * shows all its gaps on one page, so what has to survive is the answers so
   * far, not an index. Must stay JSON-serialisable.
   */
  data?: Record<string, unknown>;
  savedAt: string;
}

const PREFIX = 'df:resume';

function storageKey(userId: string, kind: ResumeKind, key: string) {
  return `${PREFIX}:${userId}:${kind}:${key}`;
}

/** localStorage throws in private modes and when the quota is full. */
function safe<T>(run: () => T, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    return run();
  } catch {
    return fallback;
  }
}

/**
 * Does the payload actually hold anything?
 *
 * `{ answers: {} }` has a key but no content — an untouched task must not be
 * offered as resumable, so the check has to look one level in rather than
 * counting the wrapper's keys.
 */
function payloadHasContent(data?: Record<string, unknown>): boolean {
  if (!data) return false;
  return Object.values(data).some((value) => {
    if (value === null || value === undefined) return false;
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'object') return Object.keys(value as object).length > 0;
    return String(value).length > 0;
  });
}

export function saveResumePoint(userId: string, point: Omit<ResumePoint, 'savedAt'>): void {
  if (!userId || !point.key) return;
  // Nothing to resume at the very start or the very end. A point carrying
  // `data` is exempt from the start check: a task where three gaps are filled
  // is worth restoring even though its "index" never moves off zero.
  const hasData = payloadHasContent(point.data);
  if ((point.index <= 0 && !hasData) || (point.total > 0 && point.index >= point.total)) {
    clearResumePoint(userId, point.kind, point.key);
    return;
  }
  safe(() => {
    const record: ResumePoint = { ...point, savedAt: new Date().toISOString() };
    window.localStorage.setItem(storageKey(userId, point.kind, point.key), JSON.stringify(record));
  }, undefined);
}

export function readResumePoint(userId: string, kind: ResumeKind, key: string): ResumePoint | null {
  if (!userId || !key) return null;
  return safe(() => {
    const raw = window.localStorage.getItem(storageKey(userId, kind, key));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ResumePoint;
    if (typeof parsed?.index !== 'number' || typeof parsed?.total !== 'number') return null;
    const carriesData = payloadHasContent(parsed.data);
    if (parsed.index <= 0 && !carriesData) return null;
    if (parsed.total > 0 && parsed.index >= parsed.total) return null;
    return parsed;
  }, null);
}

export function clearResumePoint(userId: string, kind: ResumeKind, key: string): void {
  if (!userId || !key) return;
  safe(() => window.localStorage.removeItem(storageKey(userId, kind, key)), undefined);
}

/**
 * Where to actually restart, given the deck as it exists now.
 *
 * Prefers the saved card's current position — a deck rebuilt with a different
 * order, or with cards added or removed, still resumes on the right card.
 * Falls back to the saved index, clamped into range.
 */
export function resolveResumeIndex(point: ResumePoint, itemIds: string[]): number {
  if (itemIds.length === 0) return 0;
  if (point.itemId) {
    const found = itemIds.indexOf(point.itemId);
    if (found >= 0) return found;
  }
  return Math.min(Math.max(point.index, 0), itemIds.length - 1);
}

/** Every saved point for a user, newest first — for a "continue where you left off" surface. */
export function listResumePoints(userId: string): ResumePoint[] {
  if (!userId) return [];
  return safe(() => {
    const out: ResumePoint[] = [];
    const prefix = `${PREFIX}:${userId}:`;
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (!k || !k.startsWith(prefix)) continue;
      try {
        const parsed = JSON.parse(window.localStorage.getItem(k) ?? '') as ResumePoint;
        if (parsed && typeof parsed.index === 'number') out.push(parsed);
      } catch {
        // A corrupt entry should never break the list.
      }
    }
    return out.sort((a, b) => (a.savedAt < b.savedAt ? 1 : -1));
  }, []);
}
