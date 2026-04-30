import { useEffect, useMemo, useState } from 'react';

import { useAIProvider } from './useAIProvider';
import { useAuth } from './useAuth';
import { getDailyGrammarBite, getDailyGrammarBiteAsync } from '../data/grammarTopics';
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
  const [lazyGrammarBite, setLazyGrammarBite] = useState<ReturnType<typeof getDailyGrammarBite>>(null);

  useEffect(() => {
    let cancelled = false;
    const lazyGrammarLevel =
      profile?.level === 'B2' || profile?.level === 'C1' || profile?.level === 'C2' ? profile.level : null;

    if (!lazyGrammarLevel) {
      setLazyGrammarBite(null);
      return;
    }

    void getDailyGrammarBiteAsync(lazyGrammarLevel).then((grammarBite) => {
      if (!cancelled) {
        setLazyGrammarBite(grammarBite);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [profile?.level]);

  return useMemo(() => {
    if (!profile) {
      return {
        goalMinutes: 10,
        grammarBite: null,
        tasks: [],
      };
    }

    const grammarBite =
      profile.level === 'B2' || profile.level === 'C1' || profile.level === 'C2'
        ? lazyGrammarBite
        : getDailyGrammarBite(profile.level);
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
  }, [dueCount, grammarCompletedToday, lazyGrammarBite, profile, storyFeature.enabled, todayReviewCount]);
}
