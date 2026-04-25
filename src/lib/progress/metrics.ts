import { getLocalISODate, getShiftedLocalISODate } from '../date';
import type { SRSItem } from '../../types';

export interface StudySessionSummary {
  date?: string;
  totalWords?: number;
  forgotCount?: number;
  masteredCount?: number;
}

export interface GrammarProgressSummary {
  id: string;
  completed?: boolean;
  difficult?: boolean;
  lastScore?: number;
  updatedAt?: string;
  completedAt?: string;
}

export function buildWeeklyReviewData(sessions: StudySessionSummary[]) {
  return Array.from({ length: 7 }, (_, index) => {
    const dateKey = getShiftedLocalISODate(index - 6);
    const matchingSessions = sessions.filter((session) => session.date?.slice(0, 10) === dateKey);
    const reviewed = matchingSessions.reduce((sum, session) => sum + (session.totalWords ?? 0), 0);
    const retained = matchingSessions.reduce((sum, session) => sum + (session.masteredCount ?? 0), 0);

    return {
      date: dateKey,
      label: dateKey.slice(5),
      reviewed,
      retained,
    };
  });
}

export function buildWeakWords(items: SRSItem[]) {
  return [...items]
    .filter((item) => (item.mistakeCount ?? 0) > 0 || item.status === 'learn_again')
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
    .filter((session) => session.date?.slice(0, 10) === todayKey)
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
