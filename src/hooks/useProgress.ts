import { useEffect, useMemo, useRef, useState } from 'react';

import { useAuth } from './useAuth';
import { useGrammarProgress } from './useGrammarProgress';
import { sessionsApi } from '../lib/api/index';
import { getAchievements, type AchievementDefinition } from '../lib/content/achievementsApi';
import {
  buildWeakWords,
  buildWeeklyReviewData,
  getDifficultGrammarRecords,
  getEstimatedLearningMinutes,
  getGrammarCompletionCount,
  getGrammarCompletionsToday,
  getTodayReviewCount,
  type StudySessionSummary,
} from '../lib/progress/metrics';
import type { SRSItem } from '../types';

export function useProgress(srsItems: SRSItem[]) {
  const { user, profile } = useAuth();
  const { records: grammarProgress, loading: grammarLoading } = useGrammarProgress();
  const [studySessions, setStudySessions] = useState<StudySessionSummary[]>([]);
  const [achievements, setAchievements] = useState<AchievementDefinition[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!user) {
      setStudySessions([]);
      setSessionsLoading(false);
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
      return;
    }

    setSessionsLoading(true);
    let cancelled = false;

    void sessionsApi.list(100).then((rows) => {
      if (cancelled) return;
      setStudySessions(rows as unknown as StudySessionSummary[]);
      setSessionsLoading(false);
    }).catch(() => {
      if (!cancelled) setSessionsLoading(false);
    });

    pollRef.current = setInterval(() => {
      void sessionsApi.list(100).then((rows) => {
        setStudySessions(rows as unknown as StudySessionSummary[]);
      }).catch(() => {});
    }, 60_000);

    return () => {
      cancelled = true;
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    };
  }, [user]);

  useEffect(() => {
    let cancelled = false;
    void getAchievements()
      .then((records) => { if (!cancelled) setAchievements(records); })
      .catch(() => { if (!cancelled) setAchievements([]); });
    return () => { cancelled = true; };
  }, []);

  const weeklyActivity      = useMemo(() => buildWeeklyReviewData(studySessions), [studySessions]);
  const todayReviewCount    = useMemo(() => getTodayReviewCount(studySessions), [studySessions]);
  const grammarCompletionsToday = useMemo(() => getGrammarCompletionsToday(grammarProgress), [grammarProgress]);
  const estimatedMinutesToday = useMemo(
    () => getEstimatedLearningMinutes({ todayReviewCount, grammarCompletionsToday }),
    [grammarCompletionsToday, todayReviewCount],
  );

  const weakWords = useMemo(() => buildWeakWords(srsItems), [srsItems]);
  const weakGrammar = useMemo(
    () => getDifficultGrammarRecords(grammarProgress).map((record) => ({
      id:                 record.id,
      completed:          Boolean(record.completed),
      difficult:          Boolean(record.difficult),
      lastScore:          record.lastScore ?? null,
      updatedAt:          record.updatedAt ?? null,
      completedAt:        record.completedAt ?? null,
      quizBestScore:      record.quizBestScore ?? null,
      quizAttemptsCount:  record.quizAttemptsCount ?? 0,
      lastQuizScore:      record.lastQuizScore ?? null,
      lastQuizAt:         record.lastQuizAt ?? null,
      completedQuiz:      Boolean(record.completedQuiz),
      topic: null,
    })),
    [grammarProgress],
  );

  const masteryPercent = useMemo(() => {
    if (srsItems.length === 0) return 0;
    const mastered = srsItems.filter((item) => item.status === 'mastered').length;
    return Math.round((mastered / srsItems.length) * 100);
  }, [srsItems]);

  const badgeDefinitions = useMemo(
    () => achievements.map((badge) => ({ ...badge, earned: Boolean(profile?.badges?.includes(badge.id)) })),
    [achievements, profile?.badges],
  );

  return {
    loading: sessionsLoading || grammarLoading,
    studySessions,
    weeklyActivity,
    todayReviewCount,
    grammarCompletionsToday,
    estimatedMinutesToday,
    weakWords,
    weakGrammar,
    grammarCompletedCount: getGrammarCompletionCount(grammarProgress),
    masteryPercent,
    badgeDefinitions,
    grammarProgress,
  };
}
