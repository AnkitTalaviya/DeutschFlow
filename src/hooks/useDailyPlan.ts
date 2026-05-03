import { useMemo } from 'react';

import { useAIProvider } from './useAIProvider';
import { useAuth } from './useAuth';
import { useGrammarTopics } from './useGrammarTopics';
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
  const { topics: grammarTopics } = useGrammarTopics(profile?.level ?? 'A1');

  return useMemo(() => {
    if (!profile) {
      return {
        goalMinutes: 10,
        grammarBite: null,
        tasks: [],
      };
    }

    const grammarBite = grammarTopics.length
      ? grammarTopics[Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % grammarTopics.length]
      : null;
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
  }, [dueCount, grammarCompletedToday, grammarTopics, profile, storyFeature.enabled, todayReviewCount]);
}
