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
  it('promotes a known card to learning with the next interval', () => {
    const result = applySM2Review(baseItem, 'know', new Date('2026-04-25T12:00:00.000Z'));

    expect(result.quality).toBe(5);
    expect(result.repetitionCount).toBe(1);
    expect(result.interval).toBe(1);
    expect(result.status).toBe('learning');
    expect(result.correctCount).toBe(1);
    expect(result.mistakeCount).toBe(0);
    expect(result.nextReview.startsWith('2026-04-26')).toBe(true);
  });

  it('marks a missed card as learn_again and schedules it sooner', () => {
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

    expect(result.quality).toBe(1);
    expect(result.repetitionCount).toBe(0);
    expect(result.status).toBe('learn_again');
    expect(result.interval).toBe(0.25);
    expect(result.mistakeCount).toBe(1);
    expect(result.nextReview.startsWith('2026-04-25T18:00:00')).toBe(true);
  });
});
