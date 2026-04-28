import type { AppView, CEFRLevel, DailyGoalMinutes } from '../../types';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';

export interface DailyPlanTask {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  view: AppView;
  usesAI?: boolean;
  completed: boolean;
}

export function buildDailyPlan({
  level,
  dailyGoalMinutes,
  dueCount,
  todayReviewCount,
  grammarBite,
  grammarCompletedToday,
  storyGenerationEnabled,
}: {
  level: CEFRLevel;
  dailyGoalMinutes: DailyGoalMinutes;
  dueCount: number;
  todayReviewCount: number;
  grammarBite: GrammarTopicDefinition | null;
  grammarCompletedToday: number;
  storyGenerationEnabled: boolean;
}) {
  const reviewTarget = dailyGoalMinutes >= 20 ? Math.min(Math.max(dueCount, 8), 20) : Math.min(Math.max(dueCount, 5), 10);

  const tasks: DailyPlanTask[] = [
    {
      id: 'review',
      title: `Review ${reviewTarget} flashcards`,
      description: dueCount > 0 ? `${dueCount} due cards are waiting right now.` : 'You are caught up, so use this as a maintenance round.',
      ctaLabel: 'Review now',
      view: 'srs',
      completed: todayReviewCount >= Math.min(reviewTarget, Math.max(dueCount, 1)),
    },
    {
      id: 'grammar',
      title: grammarBite ? `Grammar bite: ${grammarBite.title}` : `Grammar practice for ${level}`,
      description: grammarBite?.summary ?? 'Open the grammar path and complete one focused drill.',
      ctaLabel: 'Open grammar',
      view: 'learn',
      completed: grammarCompletedToday > 0,
    },
    {
      id: 'phrasebook',
      title: 'Practice a scenario phrase set',
      description: 'Warm up with useful phrases for real-world German situations.',
      ctaLabel: 'Open phrasebook',
      view: 'phrasebook',
      completed: false,
    },
    {
      id: 'story',
      title: storyGenerationEnabled ? 'Read one short story' : 'Use the dictionary or phrasebook',
      description: storyGenerationEnabled
        ? 'Generate a reading piece at your current level and mine it for new words.'
        : 'AI is optional. Keep momentum with vocabulary and phrase drills today.',
      ctaLabel: storyGenerationEnabled ? 'Open stories' : 'Open dictionary',
      view: storyGenerationEnabled ? 'story' : 'dictionary',
      usesAI: storyGenerationEnabled,
      completed: false,
    },
  ];

  return tasks;
}
