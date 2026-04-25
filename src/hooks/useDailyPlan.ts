import { useMemo } from 'react';

import { useAIProvider } from './useAIProvider';
import { useAuth } from './useAuth';
import { getDailyGrammarBite } from '../data/grammarTopics';
import { buildDailyPlan } from '../lib/progress/dailyPlan';

export function useDailyPlan({
  dueCount,
  todayReviewCount,
  grammarCompletedToday,
}: {
  dueCount: number;
  todayReviewCount: number;
  grammarCompletedToday: number;
}) {
  const { profile } = useAuth();
  const { getFeatureAvailability } = useAIProvider();
  const storyFeature = getFeatureAvailability('story_generation');

  return useMemo(() => {
    if (!profile) {
      return {
        goalMinutes: 10,
        grammarBite: null,
        tasks: [],
      };
    }

    const grammarBite = getDailyGrammarBite(profile.level);
    return {
      goalMinutes: profile.dailyGoalMinutes ?? 10,
      grammarBite,
      tasks: buildDailyPlan({
        level: profile.level,
        dailyGoalMinutes: profile.dailyGoalMinutes ?? 10,
        dueCount,
        todayReviewCount,
        grammarBite,
        grammarCompletedToday,
        storyGenerationEnabled: storyFeature.enabled,
      }),
    };
  }, [dueCount, grammarCompletedToday, profile, storyFeature.enabled, todayReviewCount]);
}
