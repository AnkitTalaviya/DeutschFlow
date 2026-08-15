import { beforeEach, describe, expect, it } from 'vitest';

import {
  clearResumePoint, listResumePoints, readResumePoint, resolveResumeIndex, saveResumePoint,
  type ResumePoint,
} from '../resumeStore';

/**
 * The resume store decides whether a learner gets their place back or silently
 * starts a deck again from card one. The interesting cases are all the ones
 * where the deck has changed since it was saved, so those get the most tests.
 */

const USER = 'user-1';
const DECK = 'B1 Vocabulary / Due';

beforeEach(() => {
  window.localStorage.clear();
});

const point = (over: Partial<ResumePoint> = {}): Omit<ResumePoint, 'savedAt'> => ({
  kind: 'flashcards',
  key: DECK,
  label: DECK,
  index: 5,
  total: 20,
  itemId: 'card-5',
  ...over,
});

describe('saving and reading a place', () => {
  it('round-trips a mid-deck position', () => {
    saveResumePoint(USER, point());
    const read = readResumePoint(USER, 'flashcards', DECK);
    expect(read?.index).toBe(5);
    expect(read?.itemId).toBe('card-5');
    expect(read?.savedAt).toBeTruthy();
  });

  it('keeps users apart', () => {
    saveResumePoint(USER, point());
    expect(readResumePoint('user-2', 'flashcards', DECK)).toBeNull();
  });

  it('keeps kinds apart, so a deck and a topic of the same name do not collide', () => {
    saveResumePoint(USER, point());
    expect(readResumePoint(USER, 'grammar', DECK)).toBeNull();
  });

  it('does not save the very first card', () => {
    // Nothing has been studied yet — offering to "resume" at card 1 is noise.
    saveResumePoint(USER, point({ index: 0 }));
    expect(readResumePoint(USER, 'flashcards', DECK)).toBeNull();
  });

  it('does not save a finished deck', () => {
    saveResumePoint(USER, point({ index: 20, total: 20 }));
    expect(readResumePoint(USER, 'flashcards', DECK)).toBeNull();
  });

  it('clears an earlier point when the learner returns to the start', () => {
    saveResumePoint(USER, point());
    saveResumePoint(USER, point({ index: 0 }));
    expect(readResumePoint(USER, 'flashcards', DECK)).toBeNull();
  });

  it('clears on request', () => {
    saveResumePoint(USER, point());
    clearResumePoint(USER, 'flashcards', DECK);
    expect(readResumePoint(USER, 'flashcards', DECK)).toBeNull();
  });

  it('survives a corrupt entry without throwing', () => {
    window.localStorage.setItem(`df:resume:${USER}:flashcards:${DECK}`, 'not json');
    expect(readResumePoint(USER, 'flashcards', DECK)).toBeNull();
  });

  it('ignores an empty user or key', () => {
    saveResumePoint('', point());
    expect(readResumePoint('', 'flashcards', DECK)).toBeNull();
    expect(readResumePoint(USER, 'flashcards', '')).toBeNull();
  });
});

describe('resolving where to restart', () => {
  const saved: ResumePoint = { ...point(), savedAt: new Date().toISOString() };

  it('uses the saved index when the deck is unchanged', () => {
    const ids = Array.from({ length: 20 }, (_, i) => `card-${i}`);
    expect(resolveResumeIndex(saved, ids)).toBe(5);
  });

  it('follows the card when the deck has been reshuffled', () => {
    // Deck order is now a user choice, so the same deck can come back shuffled.
    const ids = ['card-9', 'card-2', 'card-5', 'card-1'];
    expect(resolveResumeIndex(saved, ids)).toBe(2);
  });

  it('falls back to the index when the saved card is gone', () => {
    const ids = Array.from({ length: 20 }, (_, i) => `other-${i}`);
    expect(resolveResumeIndex(saved, ids)).toBe(5);
  });

  it('clamps when the deck has shrunk below the saved index', () => {
    expect(resolveResumeIndex(saved, ['a', 'b'])).toBe(1);
  });

  it('returns 0 for an empty deck rather than a negative index', () => {
    expect(resolveResumeIndex(saved, [])).toBe(0);
  });
});

describe('listing saved points', () => {
  it('returns every kind for a user, newest first', () => {
    saveResumePoint(USER, point({ key: 'deck-a', label: 'Deck A' }));
    saveResumePoint(USER, point({ kind: 'grammar', key: 'topic-b', label: 'Topic B' }));
    saveResumePoint('user-2', point({ key: 'deck-c' }));

    const list = listResumePoints(USER);
    expect(list).toHaveLength(2);
    expect(list.map((p) => p.key).sort()).toEqual(['deck-a', 'topic-b']);
  });

  it('is empty for a user with nothing saved', () => {
    expect(listResumePoints('nobody')).toEqual([]);
  });
});

describe('answer-payload points (training tasks)', () => {
  // A training task shows every gap on one page, so its index never moves off
  // zero — the answers are the thing worth keeping. Those points must survive
  // the "nothing to resume at card 0" rule that protects the queue-based kinds.
  it('saves a task whose index is 0 when it carries answers', () => {
    saveResumePoint(USER, {
      kind: 'training', key: 'cloze-b1-01', label: 'Sprachbausteine',
      index: 3, total: 10, data: { answers: { 1: 0, 2: 1, 3: 2 } },
    });
    const read = readResumePoint(USER, 'training', 'cloze-b1-01');
    expect(read?.data?.answers).toEqual({ 1: 0, 2: 1, 3: 2 });
  });

  it('still refuses a point with neither progress nor answers', () => {
    saveResumePoint(USER, {
      kind: 'training', key: 'cloze-b1-02', label: 'Sprachbausteine',
      index: 0, total: 10, data: { answers: {} },
    });
    expect(readResumePoint(USER, 'training', 'cloze-b1-02')).toBeNull();
  });

  it('drops a finished task', () => {
    saveResumePoint(USER, {
      kind: 'training', key: 'cloze-b1-03', label: 'Sprachbausteine',
      index: 10, total: 10, data: { answers: { 1: 0 } },
    });
    expect(readResumePoint(USER, 'training', 'cloze-b1-03')).toBeNull();
  });
});

describe('deep-link payloads', () => {
  // The dashboard reopens the exact deck or task, not just the screen. That
  // depends on the extra identifier travelling with the point.
  it('keeps a deck theme so the dashboard can target the deck', () => {
    saveResumePoint(USER, {
      kind: 'flashcards', key: 'Verb Prefixes / B1', label: 'Verb Prefixes / B1',
      index: 4, total: 20, itemId: 'c4', data: { theme: 'Verb Prefixes (Vorsilben)' },
    });
    const read = readResumePoint(USER, 'flashcards', 'Verb Prefixes / B1');
    expect(read?.data?.theme).toBe('Verb Prefixes (Vorsilben)');
  });

  it('keeps quiz answers so a resumed run is scored over the whole quiz', () => {
    const answers = [
      { questionId: 'q1', isCorrect: true },
      { questionId: 'q2', isCorrect: false },
    ];
    saveResumePoint(USER, {
      kind: 'grammar', key: 'b2-passive-advanced', label: 'Passiv',
      index: 2, total: 16, data: { answers },
    });
    const read = readResumePoint(USER, 'grammar', 'b2-passive-advanced');
    expect(read?.data?.answers).toEqual(answers);
  });

  it('survives a point whose payload is an empty array', () => {
    saveResumePoint(USER, {
      kind: 'grammar', key: 'topic-x', label: 'X', index: 0, total: 10,
      data: { answers: [] },
    });
    expect(readResumePoint(USER, 'grammar', 'topic-x')).toBeNull();
  });
});
