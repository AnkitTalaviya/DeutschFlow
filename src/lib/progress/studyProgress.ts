import { sessionsApi } from '../api/index.js';
import { userApi } from '../api/index.js';
import { getLocalISODate } from '../date';
import {
  getActiveStreakFromSessions,
  getLatestStudyDateFromSessions,
  getLifetimeXpFromSessions,
  type StudySessionSummary,
} from './metrics';

/**
 * Record a flashcard study session completion.
 *
 * All XP capping, streak logic, and study-session creation are handled
 * server-side — the frontend passes raw xpEarned and the server caps it.
 */
export async function recordFlashcardStudyCompletion({
  uid: _uid,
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

  const result = await sessionsApi.record({
    sessionType:  'flashcard',
    theme:        sessionTitle,
    xpEarned,
    totalWords,
    forgotCount,
    masteredCount,
    sessionWords,
    // Must match recordActivity. When this path alone fell back to the server's
    // UTC day, a deck finished in the evening west of UTC was filed under
    // tomorrow — outside the seven local days the chart asks for, so the one
    // activity that reports real counts became invisible. Worse, a focus-timer
    // post on the local day and this one on the UTC day looked like two
    // different days to the streak, which then incremented twice in one.
    localDate: getLocalISODate(),
  });

  return { xpAwarded: result.xpAwarded, newStreak: result.newStreak };
}

export async function repairUserProgressFromSessions({
  uid: _uid,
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

  await userApi.updateMe(patch as Parameters<typeof userApi.updateMe>[0]);
  return true;
}
