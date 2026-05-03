import { useEffect, useMemo, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';

import { useAuth } from './useAuth';
import { useGrammarProgress } from './useGrammarProgress';
import { COLLECTIONS, DATABASE_ID, databases, Query, realtime } from '../lib/appwrite';
import { collectionChannel } from '../lib/appwrite/ids';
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
import { repairUserProgressFromSessions } from '../lib/progress/studyProgress';
import type { SRSItem } from '../types';

export function useProgress(srsItems: SRSItem[]) {
  const { user, profile } = useAuth();
  const { records: grammarProgress, loading: grammarLoading } = useGrammarProgress();
  const [studySessions, setStudySessions] = useState<StudySessionSummary[]>([]);
  const [achievements, setAchievements] = useState<AchievementDefinition[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    if (!user) {
      setStudySessions([]);
      setSessionsLoading(false);
      return;
    }

    setSessionsLoading(true);
    let cancelled = false;

    const setup = async () => {
      try {
        const result = await databases.listDocuments({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.studySessions,
          queries: [Query.equal('userId', user.uid), Query.limit(100)],
        });

        if (cancelled) return;
        setStudySessions(result.documents.map((d) => d as unknown as StudySessionSummary));
        setSessionsLoading(false);

        const sub = await realtime.subscribe(
          collectionChannel(COLLECTIONS.studySessions),
          (response) => {
            const events = response.events;
            const raw = response.payload as Record<string, unknown>;
            const docId = raw.$id as string;

            if (events.some((e) => e.includes('.create'))) {
              setStudySessions((prev) => [...prev, raw as StudySessionSummary]);
            } else if (events.some((e) => e.includes('.update'))) {
              setStudySessions((prev) =>
                prev.map((s) => ((s as any).$id === docId ? (raw as StudySessionSummary) : s)),
              );
            } else if (events.some((e) => e.includes('.delete'))) {
              setStudySessions((prev) => prev.filter((s) => (s as any).$id !== docId));
            }
          },
        );

        if (cancelled) {
          void sub.unsubscribe();
        } else {
          subRef.current = sub;
        }
      } catch {
        if (!cancelled) {
          setStudySessions([]);
          setSessionsLoading(false);
        }
      }
    };

    void setup();

    return () => {
      cancelled = true;
      void subRef.current?.unsubscribe();
      subRef.current = null;
    };
  }, [user]);

  useEffect(() => {
    let cancelled = false;

    void getAchievements()
      .then((records) => {
        if (!cancelled) {
          setAchievements(records);
        }
      })
      .catch((error) => {
        console.error('Loading achievements failed:', error);
        if (!cancelled) {
          setAchievements([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!user || !profile || sessionsLoading || studySessions.length === 0) return;

    void repairUserProgressFromSessions({
      uid: user.uid,
      currentXp: profile.xp ?? 0,
      currentStreak: profile.streak ?? 0,
      currentLastStudyDate: profile.lastStudyDate,
      sessions: studySessions,
    }).catch((err) => {
      console.error('Repairing user progress failed:', err);
    });
  }, [profile, sessionsLoading, studySessions, user]);

  const weeklyActivity = useMemo(() => buildWeeklyReviewData(studySessions), [studySessions]);
  const todayReviewCount = useMemo(() => getTodayReviewCount(studySessions), [studySessions]);
  const grammarCompletionsToday = useMemo(() => getGrammarCompletionsToday(grammarProgress), [grammarProgress]);
  const estimatedMinutesToday = useMemo(
    () => getEstimatedLearningMinutes({ todayReviewCount, grammarCompletionsToday }),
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
          quizBestScore: record.quizBestScore ?? null,
          quizAttemptsCount: record.quizAttemptsCount ?? 0,
          lastQuizScore: record.lastQuizScore ?? null,
          lastQuizAt: record.lastQuizAt ?? null,
          completedQuiz: Boolean(record.completedQuiz),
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
