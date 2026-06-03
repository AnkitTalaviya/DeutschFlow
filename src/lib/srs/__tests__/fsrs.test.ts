import { describe, expect, it } from 'vitest';
import {
  retrievability,
  initCard,
  initStability,
  initDifficulty,
  scheduleReview,
  FsrsRating,
  DEFAULT_W,
} from '../fsrs';

// ── retrievability R(t, S) ─────────────────────────────────────────────────────

describe('retrievability', () => {
  it('equals 1.0 at t=0 (no elapsed time)', () => {
    expect(retrievability(0, 10)).toBeCloseTo(1.0, 5);
  });

  it('equals exactly 0.9 at t=S (definition of stability)', () => {
    for (const s of [1, 5, 10, 30, 100]) {
      expect(retrievability(s, s)).toBeCloseTo(0.9, 6);
    }
  });

  it('decreases monotonically as elapsed time increases', () => {
    const s = 10;
    const values = [0, 1, 5, 10, 20, 50].map(t => retrievability(t, s));
    for (let i = 1; i < values.length; i++) {
      expect(values[i]).toBeLessThan(values[i - 1]);
    }
  });

  it('is higher for larger stability at same elapsed time', () => {
    const t = 7;
    expect(retrievability(t, 14)).toBeGreaterThan(retrievability(t, 7));
  });

  it('returns 0 for zero or negative stability', () => {
    expect(retrievability(5, 0)).toBe(0);
    expect(retrievability(5, -1)).toBe(0);
  });
});

// ── initStability / initDifficulty ────────────────────────────────────────────

describe('initStability', () => {
  it('returns W[0] for Again, W[1] for Hard, W[2] for Good, W[3] for Easy', () => {
    expect(initStability(FsrsRating.Again)).toBeCloseTo(DEFAULT_W[0]);
    expect(initStability(FsrsRating.Hard)).toBeCloseTo(DEFAULT_W[1]);
    expect(initStability(FsrsRating.Good)).toBeCloseTo(DEFAULT_W[2]);
    expect(initStability(FsrsRating.Easy)).toBeCloseTo(DEFAULT_W[3]);
  });

  it('is strictly increasing: Again < Hard < Good < Easy', () => {
    expect(initStability(FsrsRating.Again)).toBeLessThan(initStability(FsrsRating.Hard));
    expect(initStability(FsrsRating.Hard)).toBeLessThan(initStability(FsrsRating.Good));
    expect(initStability(FsrsRating.Good)).toBeLessThan(initStability(FsrsRating.Easy));
  });
});

describe('initDifficulty', () => {
  it('decreases as rating improves (harder ratings → higher D)', () => {
    expect(initDifficulty(FsrsRating.Again)).toBeGreaterThan(initDifficulty(FsrsRating.Easy));
  });

  it('clamps to [1, 10]', () => {
    for (const r of [1, 2, 3, 4] as FsrsRating[]) {
      const d = initDifficulty(r);
      expect(d).toBeGreaterThanOrEqual(1);
      expect(d).toBeLessThanOrEqual(10);
    }
  });

  it('Easy rating gives approximately W[4] - 1 ≈ 6.2 (lowest difficulty)', () => {
    // D0(Easy=4) = W[4] - exp(W[5]*3) + 1
    const expected = DEFAULT_W[4] - Math.exp(DEFAULT_W[5] * 3) + 1;
    expect(initDifficulty(FsrsRating.Easy)).toBeCloseTo(expected, 4);
  });

  it('Again rating gives approximately D ≈ 7.2 (highest difficulty, near W[4])', () => {
    // D0(Again=1) = W[4] - exp(0) + 1 = W[4]
    const expected = DEFAULT_W[4] - Math.exp(0) + 1;
    expect(initDifficulty(FsrsRating.Again)).toBeCloseTo(expected, 4);
  });
});

// ── initCard ──────────────────────────────────────────────────────────────────

describe('initCard', () => {
  it('sets retrievability=1 (no prior history)', () => {
    for (const r of [1, 2, 3, 4] as FsrsRating[]) {
      expect(initCard(r).retrievability).toBe(1);
    }
  });

  it('interval is max(1, round(stability)) — at least 1 day', () => {
    for (const r of [1, 2, 3, 4] as FsrsRating[]) {
      const { stability, intervalDays } = initCard(r);
      expect(intervalDays).toBe(Math.max(1, Math.round(stability)));
    }
  });

  it('Easy card schedules further out than Good, which is further than Hard', () => {
    expect(initCard(FsrsRating.Easy).intervalDays)
      .toBeGreaterThanOrEqual(initCard(FsrsRating.Good).intervalDays);
    expect(initCard(FsrsRating.Good).intervalDays)
      .toBeGreaterThanOrEqual(initCard(FsrsRating.Hard).intervalDays);
  });

  it('Easy card has roughly 15-day initial interval (W[3] ≈ 15.5)', () => {
    expect(initCard(FsrsRating.Easy).intervalDays).toBeCloseTo(Math.round(DEFAULT_W[3]), 0);
  });
});

// ── scheduleReview ────────────────────────────────────────────────────────────

const STATE_10 = { stability: 10, difficulty: 5 };

describe('scheduleReview — Again (lapse)', () => {
  it('reduces stability compared to the pre-review value', () => {
    const result = scheduleReview(STATE_10, FsrsRating.Again, 10);
    expect(result.stability).toBeLessThan(STATE_10.stability);
  });

  it('still schedules a non-zero interval (min 1 day)', () => {
    const result = scheduleReview(STATE_10, FsrsRating.Again, 10);
    expect(result.intervalDays).toBeGreaterThanOrEqual(1);
  });

  it('retrievability at review time is close to 0.9 when elapsed=S', () => {
    const result = scheduleReview(STATE_10, FsrsRating.Again, 10);
    expect(result.retrievability).toBeCloseTo(0.9, 5);
  });
});

describe('scheduleReview — Hard', () => {
  it('increases stability (successful recall)', () => {
    const result = scheduleReview(STATE_10, FsrsRating.Hard, 10);
    expect(result.stability).toBeGreaterThan(STATE_10.stability);
  });

  it('increases difficulty (penalises hesitation)', () => {
    const result = scheduleReview(STATE_10, FsrsRating.Hard, 10);
    expect(result.difficulty).toBeGreaterThan(STATE_10.difficulty);
  });

  it('applies W[15] hard penalty — stability grows less than Good', () => {
    const hard = scheduleReview(STATE_10, FsrsRating.Hard, 10);
    const good = scheduleReview(STATE_10, FsrsRating.Good, 10);
    expect(hard.stability).toBeLessThan(good.stability);
  });
});

describe('scheduleReview — Good', () => {
  it('increases stability and interval', () => {
    const result = scheduleReview(STATE_10, FsrsRating.Good, 10);
    expect(result.stability).toBeGreaterThan(STATE_10.stability);
    expect(result.intervalDays).toBeGreaterThan(STATE_10.stability);
  });

  it('keeps difficulty approximately constant (rating=3 is the neutral point)', () => {
    // nextD step = -W[6]*(3-3) = 0, then mean reversion pulls D toward D0(Good)
    const result = scheduleReview({ stability: 10, difficulty: 5 }, FsrsRating.Good, 10);
    // Difficulty should change by at most mean-reversion amount
    expect(Math.abs(result.difficulty - 5)).toBeLessThan(1);
  });
});

describe('scheduleReview — Easy', () => {
  it('produces the largest stability increase of all ratings', () => {
    const again = scheduleReview(STATE_10, FsrsRating.Again, 10);
    const hard  = scheduleReview(STATE_10, FsrsRating.Hard,  10);
    const good  = scheduleReview(STATE_10, FsrsRating.Good,  10);
    const easy  = scheduleReview(STATE_10, FsrsRating.Easy,  10);

    expect(easy.stability).toBeGreaterThan(good.stability);
    expect(good.stability).toBeGreaterThan(hard.stability);
    expect(hard.stability).toBeGreaterThan(again.stability);
  });

  it('decreases difficulty (easy → lower D)', () => {
    const result = scheduleReview(STATE_10, FsrsRating.Easy, 10);
    expect(result.difficulty).toBeLessThan(STATE_10.difficulty);
  });
});

describe('scheduleReview — difficulty clamping', () => {
  it('difficulty never falls below 1', () => {
    let state = { stability: 10, difficulty: 1 };
    for (let i = 0; i < 10; i++) {
      const r = scheduleReview(state, FsrsRating.Easy, state.stability);
      expect(r.difficulty).toBeGreaterThanOrEqual(1);
      state = r;
    }
  });

  it('difficulty never exceeds 10', () => {
    let state = { stability: 1, difficulty: 10 };
    for (let i = 0; i < 10; i++) {
      const r = scheduleReview(state, FsrsRating.Again, state.stability);
      expect(r.difficulty).toBeLessThanOrEqual(10);
      state = r;
    }
  });
});

describe('scheduleReview — stability floor', () => {
  it('stability is always ≥ 0.1 even after repeated lapses', () => {
    let state = { stability: 0.5, difficulty: 9 };
    for (let i = 0; i < 20; i++) {
      const r = scheduleReview(state, FsrsRating.Again, 1);
      expect(r.stability).toBeGreaterThanOrEqual(0.1);
      state = r;
    }
  });
});

describe('scheduleReview — early vs overdue reviews', () => {
  it('early review (elapsed < S) gives lower R — higher R → larger stability gain', () => {
    const early    = scheduleReview(STATE_10, FsrsRating.Good, 5);   // R > 0.9
    const onTime   = scheduleReview(STATE_10, FsrsRating.Good, 10);  // R = 0.9
    const overdue  = scheduleReview(STATE_10, FsrsRating.Good, 20);  // R < 0.9

    // Earlier review has higher retrievability
    expect(early.retrievability).toBeGreaterThan(onTime.retrievability);
    expect(onTime.retrievability).toBeGreaterThan(overdue.retrievability);

    // Overdue review (lower R) gives larger stability boost (bigger catch-up)
    expect(overdue.stability).toBeGreaterThan(onTime.stability);
    expect(onTime.stability).toBeGreaterThan(early.stability);
  });
});

describe('scheduleReview — interval is max(1, round(stability))', () => {
  it('intervalDays always rounds to the nearest integer and is ≥ 1', () => {
    const testCases: Array<[FsrsRating, number]> = [
      [FsrsRating.Again, 10],
      [FsrsRating.Hard, 10],
      [FsrsRating.Good, 10],
      [FsrsRating.Easy, 10],
    ];
    for (const [rating, elapsed] of testCases) {
      const { stability, intervalDays } = scheduleReview(STATE_10, rating, elapsed);
      expect(intervalDays).toBe(Math.max(1, Math.round(stability)));
    }
  });
});
