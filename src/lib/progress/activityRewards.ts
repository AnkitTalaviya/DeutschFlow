import { recordSessionOnBackend } from '../billing/billingService';
import { getLocalISODate } from '../date';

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
  grammar_quiz_excellent:   25,
  grammar_quiz_good:        15,
  grammar_quiz_poor:         8,
  story:                    20,
  pronunciation_session:    15,
  vocab_reviewed:           10,
} as const;

export const PRONUNCIATION_BATCH = 5;

// ── Daily idempotency guard ────────────────────────────────────────────────
// This is a soft UX guard only — it prevents the same component from calling
// the backend twice in the same session. The server enforces the real daily cap.
export function claimDailyReward(key: string): boolean {
  if (typeof localStorage === 'undefined') return true;
  const storageKey = `df:xp:${key}:${getLocalISODate()}`;
  if (localStorage.getItem(storageKey)) return false;
  localStorage.setItem(storageKey, '1');
  return true;
}

/**
 * Record any meaningful learning activity.
 *
 * All XP calculation, daily-cap enforcement, and streak logic now happen on the
 * backend (recordSession function) so they cannot be bypassed by clearing
 * localStorage.  The frontend still tracks attention score and computes xpEarned
 * for the session summary; the server caps it at the remaining daily allowance.
 */
export async function recordActivity({
  uid,
  activityType,
  theme,
  xpEarned,
  itemsSeen = 0,
  itemsCorrect = 0,
}: {
  uid: string;
  activityType: ActivityType;
  theme: string;
  xpEarned: number;
  /**
   * How many things this activity put in front of the learner — questions in a
   * round, words in a drill, one grammar topic.
   *
   * The weekly activity chart plots exactly these two numbers. Until they were
   * passed, this function sent only XP, the backend defaulted both to 0, and
   * every activity except a completed flashcard session drew a flat line. The
   * chart looked broken because it was being fed nothing to draw.
   */
  itemsSeen?: number;
  /** How many of those went well — correct answers, mastered cards. */
  itemsCorrect?: number;
}): Promise<{ xpAwarded: number; newStreak: number }> {
  if (xpEarned <= 0) return { xpAwarded: 0, newStreak: 0 };

  const sessionTypeMap: Record<ActivityType, 'grammar_quiz' | 'grammar_read' | 'story' | 'pronunciation' | 'vocab' | 'game'> = {
    grammar_read:  'grammar_read',
    grammar_quiz:  'grammar_quiz',
    story:         'story',
    pronunciation: 'pronunciation',
    vocab:         'vocab',
    focus_time:    'vocab',   // no dedicated type; closest bucket
    game:          'game',
  };

  const result = await recordSessionOnBackend({
    sessionType: sessionTypeMap[activityType] ?? 'vocab',
    theme,
    xpEarned,
    totalWords:    itemsSeen,
    masteredCount: itemsCorrect,
    forgotCount:   Math.max(0, itemsSeen - itemsCorrect),
    // The day this belongs to is the learner's, not the server's. See the
    // localDate note in backend/src/routes/sessions.ts.
    localDate: getLocalISODate(),
  });

  return { xpAwarded: result.xpAwarded, newStreak: result.newStreak };
}

// ── Convenience helpers ────────────────────────────────────────────────────

export function quizXp(score: number): number {
  if (score >= 85) return ACTIVITY_XP.grammar_quiz_excellent;
  if (score >= 65) return ACTIVITY_XP.grammar_quiz_good;
  return ACTIVITY_XP.grammar_quiz_poor;
}
