import { describe, expect, it } from 'vitest';

import { applySM2Review } from '../sm2';
import type { SRSItem } from '../../../types';

const baseItem: SRSItem = {
  id: 'card-1',
  word: 'Hund',
  translation: 'dog',
  nextReview: new Date().toISOString(),
  interval: 1,
  easeFactor: 2.5,
  repetitionCount: 0,
  status: 'new',
  correctCount: 0,
  mistakeCount: 0,
  reviewHistory: [],
  isStarred: false,
};

describe('applySM2Review', () => {
  it('promotes a known card (legacy "know") to review with the next interval', () => {
    const result = applySM2Review(baseItem, 'know', new Date('2026-04-25T12:00:00.000Z'));

    // Legacy wrapper restores quality=5 for 'know'
    expect(result.quality).toBe(5);
    expect(result.repetitionCount).toBe(1);
    expect(result.interval).toBe(1);
    // New scheduler graduates new cards to 'review' (not 'learning')
    expect(result.status).toBe('review');
    expect(result.correctCount).toBe(1);
    expect(result.mistakeCount).toBe(0);
    expect(result.nextReview.startsWith('2026-04-26')).toBe(true);
  });

  it('marks a missed card as learn_again and schedules it for a short relearn step', () => {
    const result = applySM2Review(
      {
        ...baseItem,
        repetitionCount: 2,
        interval: 6,
        status: 'learning',
      },
      'learn_again',
      new Date('2026-04-25T12:00:00.000Z'),
    );

    // Legacy wrapper restores quality=1 for 'learn_again'
    expect(result.quality).toBe(1);
    expect(result.repetitionCount).toBe(0);
    expect(result.status).toBe('learn_again');
    // New scheduler: lapse → interval = max(1, round(6*0.2)) = 1
    expect(result.interval).toBe(1);
    expect(result.mistakeCount).toBe(1);
    // New scheduler: relearn step = 10 minutes
    expect(result.nextReview.startsWith('2026-04-25T12:10')).toBe(true);
  });
});
