import { describe, expect, it } from 'vitest';
import { sm2ToFsrs } from '../migrate';
import type { SRSStatus } from '../../../types';

// ── new cards ─────────────────────────────────────────────────────────────────
// S=0 is the sentinel that routes first-review to initCard(rating), never
// to scheduleReview. retrievability is never called on S=0 for new cards.

describe('sm2ToFsrs — new cards', () => {
  it('returns S=0 (sentinel for initCard path on first review)', () => {
    const { stability } = sm2ToFsrs({ interval: 1, easeFactor: 2.5, repetitionCount: 0, stability: 0, difficulty: 5, status: 'new' });
    expect(stability).toBe(0);
  });

  it('returns S=0 regardless of interval (new cards have no meaningful interval)', () => {
    for (const interval of [0, 1, 5, 30]) {
      const { stability } = sm2ToFsrs({ interval, easeFactor: 2.5, repetitionCount: 0, stability: 0, difficulty: 5, status: 'new' });
      expect(stability).toBe(0);
    }
  });

  it('returns S=0 for undefined status (treat as new)', () => {
    const { stability } = sm2ToFsrs({ interval: 1, easeFactor: 2.5, repetitionCount: 0, stability: 0, difficulty: 5, status: undefined });
    expect(stability).toBe(0);
  });

  it('always resets difficulty to 5.0', () => {
    const { difficulty } = sm2ToFsrs({ interval: 1, easeFactor: 1.3, repetitionCount: 0, stability: 0, difficulty: 2, status: 'new' });
    expect(difficulty).toBe(5.0);
  });
});

// ── learning / learn_again cards ──────────────────────────────────────────────
// These have been partially reviewed — preserve their interval as stability.

describe('sm2ToFsrs — learning/learn_again cards', () => {
  it('maps interval to stability: S = max(1, interval)', () => {
    for (const status of ['learning', 'learn_again'] as SRSStatus[]) {
      for (const interval of [1, 3, 7, 14]) {
        const { stability } = sm2ToFsrs({ interval, easeFactor: 2.5, repetitionCount: 1, stability: 0, difficulty: 5, status });
        expect(stability).toBe(Math.max(1, interval));
      }
    }
  });

  it('stability is at least 1 even if interval is 0', () => {
    for (const status of ['learning', 'learn_again'] as SRSStatus[]) {
      const { stability } = sm2ToFsrs({ interval: 0, easeFactor: 2.5, repetitionCount: 1, stability: 0, difficulty: 5, status });
      expect(stability).toBeGreaterThanOrEqual(1);
    }
  });

  it('always resets difficulty to 5.0', () => {
    for (const status of ['learning', 'learn_again'] as SRSStatus[]) {
      const { difficulty } = sm2ToFsrs({ interval: 3, easeFactor: 2.0, repetitionCount: 1, stability: 0, difficulty: 3, status });
      expect(difficulty).toBe(5.0);
    }
  });
});

// ── review / mastered cards ───────────────────────────────────────────────────

describe('sm2ToFsrs — review/mastered cards', () => {
  it('maps interval to stability: S = max(1, interval)', () => {
    for (const status of ['review', 'mastered'] as SRSStatus[]) {
      for (const interval of [1, 7, 30, 90, 365]) {
        const { stability } = sm2ToFsrs({ interval, easeFactor: 2.5, repetitionCount: 5, stability: 0, difficulty: 5, status });
        expect(stability).toBe(Math.max(1, interval));
      }
    }
  });

  it('stability is always ≥ 1 even if interval is 0', () => {
    const { stability } = sm2ToFsrs({ interval: 0, easeFactor: 2.5, repetitionCount: 3, stability: 0, difficulty: 5, status: 'review' });
    expect(stability).toBeGreaterThanOrEqual(1);
  });

  it('always resets difficulty to 5.0 regardless of easeFactor', () => {
    for (const easeFactor of [1.3, 2.0, 2.5, 3.0]) {
      const { difficulty } = sm2ToFsrs({ interval: 10, easeFactor, repetitionCount: 5, stability: 0, difficulty: 3, status: 'review' });
      expect(difficulty).toBe(5.0);
    }
  });

  it('preserves a long mastered interval as stability', () => {
    const { stability } = sm2ToFsrs({ interval: 180, easeFactor: 2.8, repetitionCount: 12, stability: 150, difficulty: 4, status: 'mastered' });
    expect(stability).toBe(180);
  });
});

// ── suspended / leech cards ───────────────────────────────────────────────────

describe('sm2ToFsrs — suspended/leech cards', () => {
  it('preserves existing stability when > 0', () => {
    for (const status of ['suspended', 'leech'] as SRSStatus[]) {
      const { stability } = sm2ToFsrs({ interval: 7, easeFactor: 2.5, repetitionCount: 3, stability: 15, difficulty: 5, status });
      expect(stability).toBe(15);
    }
  });

  it('falls back to max(1, interval) when existing stability is 0', () => {
    for (const status of ['suspended', 'leech'] as SRSStatus[]) {
      const { stability } = sm2ToFsrs({ interval: 14, easeFactor: 2.5, repetitionCount: 3, stability: 0, difficulty: 5, status });
      expect(stability).toBe(14);
    }
  });

  it('still resets difficulty to 5.0', () => {
    const { difficulty } = sm2ToFsrs({ interval: 7, easeFactor: 2.5, repetitionCount: 3, stability: 15, difficulty: 3, status: 'suspended' });
    expect(difficulty).toBe(5.0);
  });
});

// ── new vs review: S=0 sentinel is distinct from review path ─────────────────

describe('sm2ToFsrs — new card S=0 sentinel is distinct from review path', () => {
  it('new card with interval=7 gets S=0, not S=7', () => {
    const newCard    = sm2ToFsrs({ interval: 7, easeFactor: 2.5, repetitionCount: 0, stability: 0, difficulty: 5, status: 'new' });
    const reviewCard = sm2ToFsrs({ interval: 7, easeFactor: 2.5, repetitionCount: 5, stability: 0, difficulty: 5, status: 'review' });
    expect(newCard.stability).toBe(0);
    expect(reviewCard.stability).toBe(7);
  });
});

// ── output shape ──────────────────────────────────────────────────────────────

describe('sm2ToFsrs — output shape', () => {
  it('returns only stability and difficulty — nextReview is not in output', () => {
    const result = sm2ToFsrs({ interval: 10, easeFactor: 2.5, repetitionCount: 5, stability: 0, difficulty: 5, status: 'review' });
    const keys = Object.keys(result);
    expect(keys).toContain('stability');
    expect(keys).toContain('difficulty');
    expect(keys).not.toContain('nextReview');
    expect(keys).not.toContain('interval');
  });
});

// ── all status values produce valid output ────────────────────────────────────

describe('sm2ToFsrs — all status values produce valid output', () => {
  // Shared input: interval=7, existing stability=5
  const cases: Array<[SRSStatus, number]> = [
    ['new',         0],   // S=0 sentinel (ignores interval)
    ['learning',    7],   // S = max(1, interval=7)
    ['learn_again', 7],   // S = max(1, interval=7)
    ['review',      7],   // S = max(1, interval=7)
    ['mastered',    7],   // S = max(1, interval=7)
    ['suspended',   5],   // S = existing stability=5
    ['leech',       5],   // S = existing stability=5
  ];

  it.each(cases)('status=%s → expected stability and difficulty=5.0', (status, expectedS) => {
    const { stability, difficulty } = sm2ToFsrs({
      interval: 7, easeFactor: 2.5, repetitionCount: 2, stability: 5, difficulty: 6, status,
    });
    expect(stability).toBe(expectedS);
    expect(difficulty).toBe(5.0);
  });
});

// ── idempotency ───────────────────────────────────────────────────────────────

describe('sm2ToFsrs — idempotency', () => {
  it('review card: running migration twice gives the same result', () => {
    const first  = sm2ToFsrs({ interval: 14, easeFactor: 2.5, repetitionCount: 5, stability: 0, difficulty: 5, status: 'review' });
    const second = sm2ToFsrs({ interval: 14, easeFactor: 2.5, repetitionCount: 5, stability: first.stability, difficulty: first.difficulty, status: 'review' });
    expect(second.stability).toBe(first.stability);
    expect(second.difficulty).toBe(first.difficulty);
  });
});
