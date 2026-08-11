import { describe, expect, it } from 'vitest';

import { listeningResourcesFor } from '../../../data/plan/listeningResources';
import { pickForDay, streak, type DailyListeningState } from '../dailyListening';

/**
 * The two promises this makes are that the activity changes every day and that
 * it does NOT change within a day. Both are easy to break and neither is
 * visible in a screenshot, so they are pinned here.
 */

const state = (days: string[]): DailyListeningState => ({
  done: Object.fromEntries(days.map((d) => [d, 'x'])),
  offset: 0,
});

describe('resource pool', () => {
  it('gives every level something to do', () => {
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const) {
      expect(listeningResourcesFor(level).length).toBeGreaterThan(2);
    }
  });

  it('gives every resource a concrete task, not just a link', () => {
    for (const r of listeningResourcesFor('B1')) {
      expect(r.task.trim().length).toBeGreaterThan(20);
      expect(r.url).toMatch(/^https:\/\//);
    }
  });

  it('has unique ids', () => {
    const ids = listeningResourcesFor('B1').map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('pickForDay', () => {
  it('is stable within a day', () => {
    expect(pickForDay('A1', '2026-02-10')?.id).toBe(pickForDay('A1', '2026-02-10')?.id);
  });

  it('changes from one day to the next', () => {
    expect(pickForDay('A1', '2026-02-10')?.id).not.toBe(pickForDay('A1', '2026-02-11')?.id);
  });

  it('cycles through the whole pool before repeating', () => {
    const pool = listeningResourcesFor('B1');
    const seen = new Set<string>();
    const start = new Date('2026-02-01T00:00:00');
    for (let i = 0; i < pool.length; i += 1) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      seen.add(pickForDay('B1', iso)!.id);
    }
    expect(seen.size).toBe(pool.length);
  });

  it('offset moves to a different activity on the same day', () => {
    const a = pickForDay('B1', '2026-02-10', 0)?.id;
    const b = pickForDay('B1', '2026-02-10', 1)?.id;
    expect(a).not.toBe(b);
  });

  it('only ever returns something valid for the level', () => {
    for (let i = 0; i < 20; i += 1) {
      const d = new Date('2026-02-01T00:00:00');
      d.setDate(d.getDate() + i);
      const picked = pickForDay('A1', d.toISOString().slice(0, 10))!;
      expect(picked.levels).toContain('A1');
    }
  });
});

describe('streak', () => {
  it('is zero with nothing done', () => {
    expect(streak(state([]), '2026-02-10')).toBe(0);
  });

  it('counts consecutive days ending today', () => {
    expect(streak(state(['2026-02-08', '2026-02-09', '2026-02-10']), '2026-02-10')).toBe(3);
  });

  it('survives today still being open', () => {
    // Yesterday and the day before are done; today is not yet. The run stands.
    expect(streak(state(['2026-02-08', '2026-02-09']), '2026-02-10')).toBe(2);
  });

  it('breaks on a missed day', () => {
    expect(streak(state(['2026-02-06', '2026-02-09', '2026-02-10']), '2026-02-10')).toBe(2);
  });

  it('handles a month boundary', () => {
    expect(streak(state(['2026-01-30', '2026-01-31', '2026-02-01']), '2026-02-01')).toBe(3);
  });
});
