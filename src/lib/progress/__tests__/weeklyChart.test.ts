/**
 * The weekly activity chart, against the data shape production actually stores.
 *
 * There was no test of this. The one test that touched buildWeeklyReviewData fed
 * full ISO timestamps — `2026-04-24T10:00:00.000Z` — which the app never
 * produces: `study_session.date` is a plain `YYYY-MM-DD` text column. So the
 * test passed while the real input was being mishandled.
 */
import { describe, expect, it } from 'vitest';
import { buildWeeklyReviewData } from '../metrics';

const REF = new Date(2026, 3, 24, 12, 0, 0); // local noon, 24 Apr 2026

describe('day bucketing, with the stored YYYY-MM-DD shape', () => {
  it('puts a session on its own day', () => {
    const data = buildWeeklyReviewData(
      [{ date: '2026-04-24', totalWords: 12, masteredCount: 8 }],
      0,
      REF,
    );
    expect(data).toHaveLength(7);
    expect(data.at(-1)).toMatchObject({ date: '2026-04-24', reviewed: 12, retained: 8 });
  });

  it('sums several sessions on the same day', () => {
    const data = buildWeeklyReviewData(
      [
        { date: '2026-04-24', totalWords: 12, masteredCount: 8 },
        { date: '2026-04-24', totalWords: 6, masteredCount: 3 },
      ],
      0,
      REF,
    );
    expect(data.at(-1)).toMatchObject({ reviewed: 18, retained: 11 });
  });

  it('spreads a week across the right days, leaving gaps empty', () => {
    const data = buildWeeklyReviewData(
      [
        { date: '2026-04-24', totalWords: 5, masteredCount: 5 },
        { date: '2026-04-22', totalWords: 3, masteredCount: 1 },
        { date: '2026-04-19', totalWords: 7, masteredCount: 7 },
      ],
      0,
      REF,
    );
    const byDay = Object.fromEntries(data.map((d) => [d.date, d.reviewed]));
    expect(byDay['2026-04-24']).toBe(5);
    expect(byDay['2026-04-23']).toBe(0);
    expect(byDay['2026-04-22']).toBe(3);
    expect(byDay['2026-04-19']).toBe(7);
  });

  it('today is the last bar, not the first', () => {
    const data = buildWeeklyReviewData([], 0, REF);
    expect(data.at(-1)?.date).toBe('2026-04-24');
    expect(data[0].date).toBe('2026-04-18');
  });

  it('a previous week shows that week, and excludes this one', () => {
    const data = buildWeeklyReviewData(
      [{ date: '2026-04-24', totalWords: 9, masteredCount: 9 }],
      1,
      REF,
    );
    expect(data.at(-1)?.date).toBe('2026-04-17');
    expect(data.reduce((s, d) => s + d.reviewed, 0)).toBe(0);
  });

  it('does not drift across a month boundary', () => {
    const data = buildWeeklyReviewData(
      [{ date: '2026-05-01', totalWords: 4, masteredCount: 2 }],
      0,
      new Date(2026, 4, 3, 12, 0, 0),
    );
    expect(data.find((d) => d.date === '2026-05-01')).toMatchObject({ reviewed: 4 });
    expect(data[0].date).toBe('2026-04-27');
  });

  /**
   * The regression that made today permanently empty for half the world.
   * `new Date('2026-04-24')` is UTC midnight; read back with local getters at
   * any negative offset that is 23 April. The stored string is already the day.
   */
  it('does not shift a day when the runner is west of UTC', () => {
    const data = buildWeeklyReviewData(
      [{ date: '2026-04-24', totalWords: 10, masteredCount: 10 }],
      0,
      REF,
    );
    expect(data.find((d) => d.date === '2026-04-23')?.reviewed).toBe(0);
    expect(data.find((d) => d.date === '2026-04-24')?.reviewed).toBe(10);
  });

  it('still tolerates a full ISO timestamp', () => {
    const data = buildWeeklyReviewData(
      [{ date: '2026-04-24T10:00:00.000Z', totalWords: 3, masteredCount: 1 }],
      0,
      REF,
    );
    expect(data.reduce((s, d) => s + d.reviewed, 0)).toBe(3);
  });

  it('ignores a session with no date rather than throwing', () => {
    const data = buildWeeklyReviewData([{ totalWords: 5, masteredCount: 5 }], 0, REF);
    expect(data.reduce((s, d) => s + d.reviewed, 0)).toBe(0);
  });
});

/**
 * The case the user actually hit: a live streak beside an empty week.
 *
 * The background focus timer credits a streak day for five minutes of browsing
 * and reviews nothing, so it stores total_words = 0. Every session recorded
 * before activities began reporting counts is stored the same way, and those
 * zeros cannot be reconstructed. Both used to render as "nothing this week"
 * next to a streak the app was crediting in the same screen.
 */
describe('a day with activity but nothing countable', () => {
  const REF2 = new Date(2026, 3, 24, 12, 0, 0);

  it('falls back to the day\'s XP so the day is visible', () => {
    const data = buildWeeklyReviewData(
      [{ date: '2026-04-24', totalWords: 0, masteredCount: 0, xpEarned: 12 }],
      0,
      REF2,
    );
    const today = data.at(-1)!;
    expect(today.value).toBe(12);
    expect(today.measured).toBe(false);
    expect(today.active).toBe(true);
  });

  it('real counts win over XP on a day that has both', () => {
    const data = buildWeeklyReviewData(
      [{ date: '2026-04-24', totalWords: 20, masteredCount: 15, xpEarned: 300 }],
      0,
      REF2,
    );
    const today = data.at(-1)!;
    expect(today.value).toBe(20);
    expect(today.measured).toBe(true);
  });

  it('a day with genuinely nothing stays empty', () => {
    const data = buildWeeklyReviewData([], 0, REF2);
    expect(data.every((d) => d.active)).toBe(false);
    expect(data.every((d) => d.value === 0)).toBe(true);
  });

  it('two focus-only days read as an active week, not an empty one', () => {
    // Exactly the reported state: streak 2, no countable review.
    const data = buildWeeklyReviewData(
      [
        { date: '2026-04-24', totalWords: 0, masteredCount: 0, xpEarned: 12 },
        { date: '2026-04-23', totalWords: 0, masteredCount: 0, xpEarned: 24 },
      ],
      0,
      REF2,
    );
    expect(data.some((d) => d.active)).toBe(true);
    expect(data.filter((d) => d.active)).toHaveLength(2);
    expect(data.reduce((s, d) => s + d.value, 0)).toBe(36);
  });

  it('mixes a measured day and an unmeasured one without confusing them', () => {
    const data = buildWeeklyReviewData(
      [
        { date: '2026-04-24', totalWords: 0, masteredCount: 0, xpEarned: 12 },
        { date: '2026-04-22', totalWords: 18, masteredCount: 14, xpEarned: 200 },
      ],
      0,
      REF2,
    );
    const byDay = Object.fromEntries(data.map((d) => [d.date, d]));
    expect(byDay['2026-04-24'].measured).toBe(false);
    expect(byDay['2026-04-24'].value).toBe(12);
    expect(byDay['2026-04-22'].measured).toBe(true);
    expect(byDay['2026-04-22'].value).toBe(18);
  });
});

/**
 * The legend and the lines have to agree. One series carrying both words and
 * XP could only be drawn in one colour, so the legend showed XP in amber while
 * the line drawing it used the words colour. Splitting them means each day
 * feeds exactly one series.
 */
describe('the two measures never share a series', () => {
  const REF3 = new Date(2026, 3, 24, 12, 0, 0);

  it('a measured day feeds the reviewed series only', () => {
    const day = buildWeeklyReviewData(
      [{ date: '2026-04-24', totalWords: 15, masteredCount: 9, xpEarned: 200 }],
      0, REF3,
    ).at(-1)!;
    expect(day.reviewed).toBe(15);
    expect(day.xpSeries).toBe(0);
  });

  it('an XP-only day feeds the xp series only', () => {
    const day = buildWeeklyReviewData(
      [{ date: '2026-04-24', totalWords: 0, masteredCount: 0, xpEarned: 12 }],
      0, REF3,
    ).at(-1)!;
    expect(day.xpSeries).toBe(12);
    expect(day.reviewed).toBe(0);
  });

  it('a day with nothing sits at zero in both', () => {
    const day = buildWeeklyReviewData([], 0, REF3).at(-1)!;
    expect(day.reviewed).toBe(0);
    expect(day.xpSeries).toBe(0);
  });

  it('never puts a value in both series on the same day', () => {
    const week = buildWeeklyReviewData(
      [
        { date: '2026-04-24', totalWords: 0, masteredCount: 0, xpEarned: 12 },
        { date: '2026-04-23', totalWords: 20, masteredCount: 15, xpEarned: 300 },
        { date: '2026-04-22', totalWords: 0, masteredCount: 0, xpEarned: 8 },
      ],
      0, REF3,
    );
    // A day is either measured or it is not; it never contributes to both.
    for (const day of week) {
      expect(day.reviewed > 0 && day.xpSeries > 0).toBe(false);
    }
  });
});
