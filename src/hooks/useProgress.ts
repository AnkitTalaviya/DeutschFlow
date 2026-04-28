import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';

import { useAuth } from './useAuth';
import { useGrammarProgress } from './useGrammarProgress';
import { db } from '../lib/firebase';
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
import { repairUserProgressFromSessions } from '../lib/progress/studyProgress';
import { BADGE_DEFINITIONS } from '../data/badges';
import { getGrammarTopicById } from '../data/grammarTopics';
import type { SRSItem } from '../types';

export function useProgress(srsItems: SRSItem[]) {
  const { user, profile } = useAuth();
  const { records: grammarProgress, loading: grammarLoading } = useGrammarProgress();
  const [studySessions, setStudySessions] = useState<StudySessionSummary[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setStudySessions([]);
      setSessionsLoading(false);
      return;
    }

    const sessionsRef = collection(db, `users/${user.uid}/study_sessions`);
    return onSnapshot(
      sessionsRef,
      (snapshot) => {
        setStudySessions(snapshot.docs.map((entry) => entry.data() as StudySessionSummary));
        setSessionsLoading(false);
      },
      () => {
        setStudySessions([]);
        setSessionsLoading(false);
      },
    );
  }, [user]);

  useEffect(() => {
    if (!user || !profile || sessionsLoading || studySessions.length === 0) {
      return;
    }

    void repairUserProgressFromSessions({
      uid: user.uid,
      currentXp: profile.xp ?? 0,
      currentStreak: profile.streak ?? 0,
      currentLastStudyDate: profile.lastStudyDate,
      sessions: studySessions,
    }).catch((repairError) => {
      console.error('Repairing user progress failed:', repairError);
    });
  }, [profile, sessionsLoading, studySessions, user]);

  const weeklyActivity = useMemo(() => buildWeeklyReviewData(studySessions), [studySessions]);
  const todayReviewCount = useMemo(() => getTodayReviewCount(studySessions), [studySessions]);
  const grammarCompletionsToday = useMemo(() => getGrammarCompletionsToday(grammarProgress), [grammarProgress]);
  const estimatedMinutesToday = useMemo(
    () =>
      getEstimatedLearningMinutes({
        todayReviewCount,
        grammarCompletionsToday,
      }),
    [grammarCompletionsToday, todayReviewCount],
  );

  const weakWords = useMemo(() => buildWeakWords(srsItems), [srsItems]);
  const weakGrammar = useMemo(
    () =>
      getDifficultGrammarRecords(grammarProgress)
        .map((record) => ({
          id: record.id,
          completed: Boolean(record.completed),
          difficult: Boolean(record.difficult),
          lastScore: record.lastScore ?? null,
          updatedAt: record.updatedAt ?? null,
          completedAt: record.completedAt ?? null,
          topic: getGrammarTopicById(record.id),
        }))
        .filter((entry) => entry.topic),
    [grammarProgress],
  );

  const masteryPercent = useMemo(() => {
    if (srsItems.length === 0) {
      return 0;
    }

    const mastered = srsItems.filter((item) => item.status === 'mastered').length;
    return Math.round((mastered / srsItems.length) * 100);
  }, [srsItems]);

  const badgeDefinitions = useMemo(
    () =>
      BADGE_DEFINITIONS.map((badge) => ({
        ...badge,
        earned: Boolean(profile?.badges?.includes(badge.id)),
      })),
    [profile?.badges],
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
