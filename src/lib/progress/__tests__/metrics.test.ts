import { describe, expect, it } from 'vitest';

import { buildDailyPlan } from '../dailyPlan';
import { buildWeeklyReviewData, getEstimatedLearningMinutes } from '../metrics';

describe('progress metrics', () => {
  it('builds a seven day chart with matching review totals', () => {
    // Pin the reference date so 2026-04-24 sits inside the 7-day window
    // regardless of when the test runs (was previously time-brittle).
    // `study_session.date` is a plain YYYY-MM-DD text column. This used to feed
    // full ISO timestamps, a shape the app never produces, so it passed while
    // the real input was mishandled. See weeklyChart.test.ts for the day
    // bucketing itself.
    const data = buildWeeklyReviewData(
      [
        { date: '2026-04-24', totalWords: 12, masteredCount: 8 },
        { date: '2026-04-24', totalWords: 6, masteredCount: 3 },
      ],
      0,
      new Date(2026, 3, 24, 12, 0, 0),
    );

    const targetDay = data.find((entry) => entry.date === '2026-04-24');
    expect(data).toHaveLength(7);
    expect(targetDay).toMatchObject({
      reviewed: 18,
      retained: 11,
    });
  });

  it('estimates daily learning minutes from review and grammar activity', () => {
    expect(
      getEstimatedLearningMinutes({
        todayReviewCount: 10,
        grammarCompletionsToday: 2,
      }),
    ).toBe(14);
  });

  it('builds a daily plan with AI-aware story guidance', () => {
    const tasks = buildDailyPlan({
      level: 'A2',
      dailyGoalMinutes: 10,
      dueCount: 8,
      todayReviewCount: 3,
      grammarBite: null,
      grammarCompletedToday: 0,
      storyGenerationEnabled: false,
    });

    expect(tasks[0].title).toContain('Review');
    expect(tasks[3]).toMatchObject({
      ctaLabel: 'Open dictionary',
      view: 'dictionary',
      usesAI: false,
    });
  });
});
