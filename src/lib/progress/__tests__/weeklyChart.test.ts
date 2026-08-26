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
