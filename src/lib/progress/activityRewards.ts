import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Role } from '../appwrite';
import { getLocalISODate, getShiftedLocalISODate } from '../date';

// ── Activity types ─────────────────────────────────────────────────────────

export type ActivityType =
  | 'grammar_read'
  | 'grammar_quiz'
  | 'story'
  | 'pronunciation'
  | 'vocab'
  | 'focus_time'
  | 'game';

// ── XP table ───────────────────────────────────────────────────────────────

export const ACTIVITY_XP = {
  grammar_read:             15,
  grammar_quiz_excellent:   25,  // score ≥ 85%
  grammar_quiz_good:        15,  // score ≥ 65%
  grammar_quiz_poor:         8,  // score < 65% (they still tried)
  story:                    20,
  pronunciation_session:    15,  // awarded every PRONUNCIATION_BATCH successes
  vocab_reviewed:           10,
} as const;

/** How many successful pronunciation attempts earn one XP batch */
export const PRONUNCIATION_BATCH = 5;

// ── Daily idempotency guard ────────────────────────────────────────────────
// Prevents awarding XP for the same activity more than once per day.
// Uses localStorage so it survives re-renders but resets each day.

export function claimDailyReward(key: string): boolean {
  if (typeof localStorage === 'undefined') return false;
  const storageKey = `df:xp:${key}:${getLocalISODate()}`;
  if (localStorage.getItem(storageKey)) return false;
  localStorage.setItem(storageKey, '1');
  return true;
}

// ── Core engine ────────────────────────────────────────────────────────────

function getNum(v: unknown): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : 0;
}

/**
 * Record any meaningful learning activity.
 * - Reads the user's current XP + streak from Appwrite
 * - Computes the new streak (same rules as flashcards)
 * - Writes XP back and streak only when it actually changes
 * - Creates a study session document so the streak calendar picks it up
 */
export async function recordActivity({
  uid,
  activityType,
  theme,
  xpEarned,
}: {
  uid: string;
  activityType: ActivityType;
  theme: string;
  xpEarned: number;
}): Promise<void> {
  if (xpEarned <= 0) return;

  const now = new Date();
  const nowISO = now.toISOString();
  const todayISO = getLocalISODate(now);
  const yesterdayISO = getShiftedLocalISODate(-1, now);

  // Claim the streak slot for today SYNCHRONOUSLY before any await.
  // JS is single-threaded, so this acts as an atomic guard: only the first
  // caller on a given day writes the streak increment; any concurrent async
  // sibling (e.g. recordFlashcardStudyCompletion) will see the flag already
  // set and skip the increment, preventing double-counting.
  const streakKey = `df:streak:${todayISO}`;
  const streakAlreadyClaimed =
    typeof localStorage !== 'undefined' && localStorage.getItem(streakKey) === '1';
  if (!streakAlreadyClaimed && typeof localStorage !== 'undefined') {
    localStorage.setItem(streakKey, '1');
  }

  // Read fresh profile so we don't stomp concurrent updates
  const userDoc = await databases.getDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: uid,
  });
  const raw = userDoc as unknown as Record<string, unknown>;

  const currentXp = getNum(raw.xp);
  const currentStreak = getNum(raw.streak);
  const lastStudyDate = typeof raw.lastStudyDate === 'string' ? raw.lastStudyDate : '';
  const isNewDay = lastStudyDate !== todayISO;

  let nextStreak = currentStreak;
  if (isNewDay && !streakAlreadyClaimed) {
    nextStreak = lastStudyDate === yesterdayISO ? currentStreak + 1 : 1;
  } else if (!isNewDay && nextStreak <= 0) {
    nextStreak = 1;
  }

  // Only include streak/lastStudyDate in the update when they actually change.
  // Unnecessary writes trigger extra Realtime events that can cause spurious
  // StreakBadge animations.
  const profileUpdate: Record<string, unknown> = {
    xp: currentXp + xpEarned,
    lastActive: nowISO,
  };
  if (isNewDay) profileUpdate.lastStudyDate = todayISO;
  if (nextStreak !== currentStreak) profileUpdate.streak = nextStreak;

  // Fire both writes in parallel — session first (non-blocking on profile)
  await Promise.all([
    databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.studySessions,
      documentId: ID.unique(),
      data: {
        userId: uid,
        date: nowISO,
        totalWords: 0,
        forgotCount: 0,
        masteredCount: 0,
        xpEarned,
        theme,
        createdAt: nowISO,
      },
      permissions: [
        Permission.read(Role.user(uid)),
        Permission.update(Role.user(uid)),
        Permission.delete(Role.user(uid)),
      ],
    }),
    databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      documentId: uid,
      data: profileUpdate,
    }),
  ]);
}

// ── Convenience helpers ────────────────────────────────────────────────────

export function quizXp(score: number): number {
  if (score >= 85) return ACTIVITY_XP.grammar_quiz_excellent;
  if (score >= 65) return ACTIVITY_XP.grammar_quiz_good;
  return ACTIVITY_XP.grammar_quiz_poor;
}
