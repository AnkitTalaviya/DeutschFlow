import { useCallback, useEffect, useMemo, useState } from 'react';

import { CEFR_LEVELS } from '../data/cefrLevels';
import {
  type LearningActivity,
  type LearningChapter,
  type LearningChapterProgress,
} from '../data/learn';
import { learningPathRepository } from '../lib/content/learningPathRepository';
import {
  createEmptyChapterProgress,
  finalizeChapterProgress,
  listLearningChapterProgress,
  upsertLearningChapterProgress,
} from '../lib/learn/progressService';
import { getNextRecommendedChapter, getWeakTopicsForLearningPath, type WeakTopic } from '../lib/learn/recommendationEngine';
import { getLevelSummary, isChapterUnlocked } from '../lib/learn/unlockLogic';
import { safeResolveChapter } from '../lib/learn/contentValidation';
import type { CEFRLevel } from '../types';
import { useAuth } from './useAuth';
import { useGrammarProgress } from './useGrammarProgress';
import { useSRSDeck } from './useSRSDeck';

export interface LearningPathData {
  selectedLevel: CEFRLevel;
  setSelectedLevel: (level: CEFRLevel) => void;
  chaptersForLevel: LearningChapter[];
  progressMap: Map<string, LearningChapterProgress>;
  levelSummary: ReturnType<typeof getLevelSummary>;
  recommendedChapter: LearningChapter | null;
  weakTopics: WeakTopic[];
  loading: boolean;
  completeActivity: (
    chapter: LearningChapter,
    activity: LearningActivity | string,
    patch?: Partial<LearningChapterProgress>,
  ) => Promise<LearningChapterProgress | null>;
  touchChapter: (chapter: LearningChapter) => Promise<LearningChapterProgress | null>;
}

function getActivityType(chapter: LearningChapter, activity: LearningActivity | string) {
  const activityId = typeof activity === 'string' ? activity : activity.id;
  return chapter.activities.find((entry) => entry.id === activityId)?.type;
}

function getReviewedCountForThemes(themes: string[], items: ReturnType<typeof useSRSDeck>['items']) {
  if (themes.length === 0) {
    return 0;
  }

  const themeSet = new Set(themes);
  return items.filter((item) => themeSet.has(item.theme ?? '') && item.status !== 'new').length;
}

function getQuizBestScore(topicIds: string[], recordMap: ReturnType<typeof useGrammarProgress>['recordMap']) {
  return topicIds.reduce((best, topicId) => {
    const record = recordMap.get(topicId);
    return Math.max(best, record?.quizBestScore ?? record?.lastQuizScore ?? 0);
  }, 0);
}

function areGrammarTopicsComplete(topicIds: string[], recordMap: ReturnType<typeof useGrammarProgress>['recordMap']) {
  return (
    topicIds.length > 0 &&
    topicIds.every((topicId) => {
      const record = recordMap.get(topicId);
      return record?.completed === true || record?.completedQuiz === true;
    })
  );
}

export function useLearningPath(): LearningPathData {
  const { user, profile } = useAuth();
  const { records: grammarRecords, recordMap } = useGrammarProgress();
  const { items: srsItems } = useSRSDeck();
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>((profile?.level as CEFRLevel) ?? 'A1');
  const [chaptersForLevel, setChaptersForLevel] = useState<LearningChapter[]>([]);
  const [storedProgress, setStoredProgress] = useState<LearningChapterProgress[]>([]);
  const [progressLoading, setProgressLoading] = useState(true);
  const [chaptersLoading, setChaptersLoading] = useState(true);
  const loading = progressLoading || chaptersLoading;

  useEffect(() => {
    const profileLevel = profile?.level as CEFRLevel | undefined;
    if (profileLevel && CEFR_LEVELS.includes(profileLevel)) {
      setSelectedLevel(profileLevel);
    }
  }, [profile?.level]);

  useEffect(() => {
    if (!user) {
      setStoredProgress([]);
      setProgressLoading(false);
      return;
    }

    let cancelled = false;
    setProgressLoading(true);

    void listLearningChapterProgress(user.uid)
      .then((records) => {
        if (!cancelled) {
          setStoredProgress(records);
        }
      })
      .catch((error) => {
        console.error('Error loading learning chapter progress:', error);
        if (!cancelled) {
          setStoredProgress([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setProgressLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    let cancelled = false;
    setChaptersLoading(true);

    void learningPathRepository.getChaptersForLevel(selectedLevel)
      .then((chapters) => {
        if (!cancelled) {
          setChaptersForLevel(chapters);
        }
      })
      .catch((error) => {
        console.error('Error loading learning chapters:', error);
        if (!cancelled) {
          setChaptersForLevel([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setChaptersLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedLevel]);

  const storedMap = useMemo(
    () => new Map(storedProgress.map((record) => [record.chapterId, record])),
    [storedProgress],
  );

  const progressMap = useMemo(() => {
    const next = new Map<string, LearningChapterProgress>();
    if (!user) {
      return next;
    }

    for (const chapter of chaptersForLevel) {
      const stored = storedMap.get(chapter.id) ?? createEmptyChapterProgress(user.uid, chapter, 'ready');
      const resolved = safeResolveChapter(chapter);
      const completedActivityIds = new Set(stored.completedActivityIds);
      const quizBestScore = Math.max(stored.quizBestScore, getQuizBestScore(resolved.availableGrammarTopicIds, recordMap));
      const flashcardsReviewed = Math.max(stored.flashcardsReviewed, getReviewedCountForThemes(chapter.vocabThemes, srsItems));

      if (areGrammarTopicsComplete(resolved.availableGrammarTopicIds, recordMap)) {
        completedActivityIds.add(`${chapter.id}-grammar`);
      }

      if (quizBestScore >= chapter.completionRules.minQuizScore) {
        completedActivityIds.add(`${chapter.id}-quiz`);
      }

      if (flashcardsReviewed >= chapter.completionRules.minFlashcardsReviewed) {
        completedActivityIds.add(`${chapter.id}-flashcards`);
      }

      if (stored.storyCompleted) {
        completedActivityIds.add(`${chapter.id}-story`);
      }
      if (stored.pronunciationCompleted) {
        completedActivityIds.add(`${chapter.id}-pronunciation`);
      }
      if (stored.writingCompleted) {
        completedActivityIds.add(`${chapter.id}-writing`);
      }

      const unlocked = isChapterUnlocked(chapter, next);
      const merged = finalizeChapterProgress(chapter, {
        ...stored,
        completedActivityIds: [...completedActivityIds],
        quizBestScore,
        flashcardsReviewed,
        status: unlocked ? stored.status === 'locked' ? 'ready' : stored.status : 'locked',
      });

      next.set(chapter.id, unlocked ? merged : { ...merged, status: 'locked', completionPercent: 0 });
    }

    return next;
  }, [chaptersForLevel, recordMap, srsItems, storedMap, user]);

  const levelSummary = useMemo(
    () => getLevelSummary(chaptersForLevel, progressMap),
    [chaptersForLevel, progressMap],
  );

  const recommendedChapter = useMemo(
    () => getNextRecommendedChapter(chaptersForLevel, progressMap),
    [chaptersForLevel, progressMap],
  );

  const weakTopics = useMemo(
    () => getWeakTopicsForLearningPath(grammarRecords, srsItems),
    [grammarRecords, srsItems],
  );

  const saveProgress = useCallback(
    async (chapter: LearningChapter, nextProgress: LearningChapterProgress) => {
      if (!user) {
        return null;
      }

      const saved = await upsertLearningChapterProgress(chapter, nextProgress);
      setStoredProgress((current) => {
        const index = current.findIndex((record) => record.chapterId === saved.chapterId);
        if (index === -1) {
          return [...current, saved];
        }
        return current.map((record, currentIndex) => (currentIndex === index ? saved : record));
      });
      return saved;
    },
    [user],
  );

  const touchChapter = useCallback(
    async (chapter: LearningChapter) => {
      if (!user) {
        return null;
      }

      const current = progressMap.get(chapter.id) ?? createEmptyChapterProgress(user.uid, chapter, 'ready');
      if (current.status === 'locked') {
        return current;
      }

      return saveProgress(chapter, {
        ...current,
        status: current.status === 'ready' ? 'in_progress' : current.status,
        startedAt: current.startedAt ?? new Date().toISOString(),
        lastAccessedAt: new Date().toISOString(),
      });
    },
    [progressMap, saveProgress, user],
  );

  const completeActivity = useCallback(
    async (
      chapter: LearningChapter,
      activity: LearningActivity | string,
      patch: Partial<LearningChapterProgress> = {},
    ) => {
      if (!user) {
        return null;
      }

      const activityId = typeof activity === 'string' ? activity : activity.id;
      const activityType = getActivityType(chapter, activity);
      const current = progressMap.get(chapter.id) ?? createEmptyChapterProgress(user.uid, chapter, 'ready');
      if (current.status === 'locked') {
        return current;
      }

      const completedActivityIds = new Set(current.completedActivityIds);
      completedActivityIds.add(activityId);

      return saveProgress(chapter, {
        ...current,
        ...patch,
        completedActivityIds: [...completedActivityIds],
        storyCompleted: activityType === 'story' ? true : patch.storyCompleted ?? current.storyCompleted,
        pronunciationCompleted:
          activityType === 'pronunciation' ? true : patch.pronunciationCompleted ?? current.pronunciationCompleted,
        writingCompleted: activityType === 'writing' ? true : patch.writingCompleted ?? current.writingCompleted,
        status: current.status === 'ready' ? 'in_progress' : current.status,
        startedAt: current.startedAt ?? new Date().toISOString(),
        lastAccessedAt: new Date().toISOString(),
      });
    },
    [progressMap, saveProgress, user],
  );

  return {
    selectedLevel,
    setSelectedLevel,
    chaptersForLevel,
    progressMap,
    levelSummary,
    recommendedChapter,
    weakTopics,
    loading,
    completeActivity,
    touchChapter,
  };
}
