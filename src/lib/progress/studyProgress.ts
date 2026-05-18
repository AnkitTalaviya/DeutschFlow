import { databases, COLLECTIONS, DATABASE_ID } from '../appwrite';
import { recordSessionOnBackend } from '../billing/billingService';
import {
  getActiveStreakFromSessions,
  getLatestStudyDateFromSessions,
  getLifetimeXpFromSessions,
  type StudySessionSummary,
} from './metrics';

function getNumber(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

/**
 * Record a flashcard study session completion.
 *
 * All XP capping, streak logic, and study-session document creation are now
 * handled by the recordSession backend function.  The frontend passes the raw
 * xpEarned (which includes attention-score multipliers computed locally); the
 * server caps it at the remaining daily allowance and updates the user document
 * atomically — eliminating the localStorage-based daily-cap exploit.
 */
export async function recordFlashcardStudyCompletion({
  uid,
  sessionTitle,
  totalWords,
  forgotCount,
  masteredCount,
  xpEarned,
  sessionWords,
}: {
  uid: string;
  sessionTitle: string;
  totalWords: number;
  forgotCount: number;
  masteredCount: number;
  xpEarned: number;
  sessionWords: Array<{ word: string; translation: string }>;
}): Promise<{ xpAwarded: number; newStreak: number }> {
  if (xpEarned <= 0) return { xpAwarded: 0, newStreak: 0 };

  const result = await recordSessionOnBackend({
    sessionType:  'flashcard',
    theme:        sessionTitle,
    xpEarned,
    totalWords,
    forgotCount,
    masteredCount,
    sessionWords,
  });

  return { xpAwarded: result.xpAwarded, newStreak: result.newStreak };
}

export async function repairUserProgressFromSessions({
  uid,
  currentXp,
  currentStreak,
  currentLastStudyDate,
  sessions,
}: {
  uid: string;
  currentXp: number;
  currentStreak: number;
  currentLastStudyDate?: string;
  sessions: StudySessionSummary[];
}) {
  const recoveredXp            = getLifetimeXpFromSessions(sessions);
  const recoveredStreak        = getActiveStreakFromSessions(sessions);
  const recoveredLastStudyDate = getLatestStudyDateFromSessions(sessions);
  const patch: Record<string, number | string> = {};

  if (recoveredXp > currentXp) patch.xp = recoveredXp;
  if (recoveredStreak !== currentStreak) patch.streak = recoveredStreak;
  if (recoveredLastStudyDate && recoveredLastStudyDate > (currentLastStudyDate ?? '')) {
    patch.lastStudyDate = recoveredLastStudyDate;
  }

  if (Object.keys(patch).length === 0) return false;

  await databases.updateDocument({
    databaseId:   DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId:   uid,
    data:         patch,
  });
  return true;
}
