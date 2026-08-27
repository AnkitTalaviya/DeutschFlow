import { getLocalISODate, getShiftedLocalISODate } from '../date';
import type { SRSItem } from '../../types';

/**
 * The calendar day a session belongs to.
 *
 * `study_session.date` is a plain `YYYY-MM-DD` string, not a timestamp — the
 * comment here used to claim otherwise, and the code believed it. Round-tripping
 * it through `new Date()` parses a date-only ISO string as UTC **midnight**,
 * which `getLocalISODate` then read back with local getters: for every user west
 * of UTC that returned the *previous* day, so the whole week shifted one bar
 * left and today was permanently empty.
 *
 * The stored string is already the day. Use it.
 */
function sessionLocalDate(session: StudySessionSummary): string | undefined {
  if (!session.date) return undefined;
  // Tolerate a full ISO timestamp too: older rows and any caller that still
  // passes one should not silently drop out of the chart.
  return session.date.length > 10 ? getLocalISODate(new Date(session.date)) : session.date;
}

export interface StudySessionSummary {
  date?: string;
  totalWords?: number;
  forgotCount?: number;
  masteredCount?: number;
  xpEarned?: number;
}

export interface GrammarProgressSummary {
  id: string;
  completed?: boolean;
  difficult?: boolean;
  lastScore?: number | null;
  updatedAt?: string | null;
  completedAt?: string | null;
  quizBestScore?: number | null;
  quizAttemptsCount?: number;
  lastQuizScore?: number | null;
  lastQuizAt?: string | null;
  completedQuiz?: boolean;
}

/**
 * Build 7 data points for a given week.
 * weekOffset=0 → current week (today is the last day)
 * weekOffset=1 → previous week, weekOffset=2 → two weeks ago, …
 * referenceDate defaults to today; injectable so the window is testable
 * (matches getTodayReviewCount / getActiveStreakFromSessions below).
 */
export function buildWeeklyReviewData(
  sessions: StudySessionSummary[],
  weekOffset = 0,
  referenceDate = new Date(),
) {
  const shift = weekOffset * -7;
  return Array.from({ length: 7 }, (_, index) => {
    const dateKey = getShiftedLocalISODate(index - 6 + shift, referenceDate);
    const matchingSessions = sessions.filter((session) => sessionLocalDate(session) === dateKey);
    const reviewed = matchingSessions.reduce((sum, session) => sum + (session.totalWords ?? 0), 0);
    const retained = matchingSessions.reduce((sum, session) => sum + (session.masteredCount ?? 0), 0);
    const xp       = matchingSessions.reduce((sum, session) => sum + (session.xpEarned ?? 0), 0);

    /**
     * Whether this day has counts of its own, or only XP.
     *
     * Two kinds of day have activity but nothing to count. The background focus
     * timer credits a streak day for five minutes of browsing and reviews
     * nothing, so it stores zeros. And every session recorded before activities
     * began reporting their counts is stored with zeros that cannot be
     * reconstructed. Both used to render as a flat, empty week sitting next to a
     * live streak — the app crediting a day and denying it in the same screen.
     *
     * XP is the one number every session has ever recorded, so it stands in.
     * The chart labels such a day as XP rather than passing it off as words.
     */
    const measured = reviewed > 0 || retained > 0;

    return {
      date: dateKey,
      label: dateKey.slice(5), // MM-DD
      reviewed,
      retained,
      xp,
      measured,
      /** What the chart draws: real counts where they exist, else the day's XP. */
      value: measured ? reviewed : xp,
      /**
       * XP shown only for the days that have nothing else to show.
       *
       * It is a separate series so it can carry its own colour: one series
       * holding both words and XP had to be drawn in a single colour, which is
       * how the legend came to show XP in amber while the line drawing that XP
       * used the words colour.
       *
       * Zero rather than null on the other days. Nulls looked right in
       * principle — a gap rather than a dip — but with a day missing between
       * two values the line has nothing to connect to and collapses into
       * disconnected stubs. Every series runs the width of the week.
       *
       * This counts only unmeasured days, so the legend total matches what the
       * amber line actually draws rather than the week's whole XP.
       */
      xpSeries: measured ? 0 : xp,
      /** True when the day had any activity at all, counted or not. */
      active: measured || xp > 0 || matchingSessions.length > 0,
    };
  });
}

/**
 * A card the learner keeps getting wrong.
 *
 * Exported so the dashboard's weak-areas card and the Wortschatz "difficult"
 * filter mean the same thing by construction. Two hand-written definitions of
 * one concept is how a screen ends up disagreeing with itself.
 */
export function isWeakCard(item: SRSItem): boolean {
  return (item.mistakeCount ?? 0) > 0 || item.status === 'learn_again';
}

export function buildWeakWords(items: SRSItem[]) {
  return [...items]
    .filter(isWeakCard)
    .sort((left, right) => {
      const mistakeDelta = (right.mistakeCount ?? 0) - (left.mistakeCount ?? 0);
      if (mistakeDelta !== 0) {
        return mistakeDelta;
      }

      const statusDelta =
        (left.status === 'learn_again' ? 1 : 0) -
        (right.status === 'learn_again' ? 1 : 0);
      if (statusDelta !== 0) {
        return -statusDelta;
      }

      return left.word.localeCompare(right.word, 'de', { sensitivity: 'base' });
    })
    .slice(0, 4);
}

export function getTodayReviewCount(sessions: StudySessionSummary[], referenceDate = new Date()) {
  const todayKey = getLocalISODate(referenceDate);
  return sessions
    .filter((session) => sessionLocalDate(session) === todayKey)
    .reduce((sum, session) => sum + (session.totalWords ?? 0), 0);
}

export function getEstimatedLearningMinutes({
  todayReviewCount,
  grammarCompletionsToday,
}: {
  todayReviewCount: number;
  grammarCompletionsToday: number;
}) {
  return Math.max(0, Math.round(todayReviewCount * 0.6 + grammarCompletionsToday * 4));
}

export function getGrammarCompletionCount(records: GrammarProgressSummary[]) {
  return records.filter((record) => record.completed).length;
}

export function getDifficultGrammarRecords(records: GrammarProgressSummary[]) {
  return records
    .filter((record) => record.difficult || ((record.lastScore ?? 100) < 70 && !record.completed))
    .slice(0, 3);
}

export function getGrammarCompletionsToday(records: GrammarProgressSummary[], referenceDate = new Date()) {
  const todayKey = getLocalISODate(referenceDate);
  return records.filter((record) => {
    const stamp = record.completedAt ?? record.updatedAt;
    return record.completed && typeof stamp === 'string' && stamp.slice(0, 10) === todayKey;
  }).length;
}

export function getSessionXp(session: StudySessionSummary) {
  if (typeof session.xpEarned === 'number') {
    return session.xpEarned;
  }

  return (session.masteredCount ?? 0) * 10 + (session.forgotCount ?? 0) * 2;
}

function shiftDateKey(dateKey: string, daysOffset: number) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + daysOffset);
  return getLocalISODate(date);
}

export function getLifetimeXpFromSessions(sessions: StudySessionSummary[]) {
  return sessions.reduce((sum, session) => sum + getSessionXp(session), 0);
}

export function getLatestStudyDateFromSessions(sessions: StudySessionSummary[]) {
  return sessions
    .map((session) => sessionLocalDate(session))
    .filter((dateKey): dateKey is string => Boolean(dateKey))
    .sort()
    .at(-1) ?? '';
}

export function getActiveStreakFromSessions(sessions: StudySessionSummary[], referenceDate = new Date()) {
  const studyDates = new Set(
    sessions
      .map((session) => sessionLocalDate(session))
      .filter((dateKey): dateKey is string => Boolean(dateKey)),
  );

  if (studyDates.size === 0) {
    return 0;
  }

  const todayKey = getLocalISODate(referenceDate);
  const yesterdayKey = getShiftedLocalISODate(-1, referenceDate);
  let cursor = studyDates.has(todayKey) ? todayKey : studyDates.has(yesterdayKey) ? yesterdayKey : '';

  if (!cursor) {
    return 0;
  }

  let streak = 0;
  while (studyDates.has(cursor)) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  return streak;
}
