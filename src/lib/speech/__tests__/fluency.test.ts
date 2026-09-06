import { describe, expect, it } from 'vitest';

import { analyzeFluency, countWords, createFluencyTracker, type SpeechTimeline } from '../fluency';

const timeline = (over: Partial<SpeechTimeline> = {}): SpeechTimeline => ({
  startedAt: 0, endedAt: 30_000, activityAt: [0, 1_000, 2_000], ...over,
});

describe('countWords', () => {
  it('splits on punctuation the recogniser inserts', () => {
    expect(countWords('Ich bin müde, sehr müde.')).toEqual(['Ich', 'bin', 'müde', 'sehr', 'müde']);
  });

  it('is empty for empty input', () => {
    expect(countWords('   ')).toEqual([]);
  });
});

describe('analyzeFluency', () => {
  it('measures duration and speaking rate arithmetically', () => {
    // 20 words in 30 seconds = 40 wpm. This is arithmetic, not something a model
    // should ever be asked to estimate from a transcript.
    const words = Array(20).fill('Wort').join(' ');
    const result = analyzeFluency(words, timeline());

    expect(result.durationSeconds).toBe(30);
    expect(result.wordCount).toBe(20);
    expect(result.wordsPerMinute).toBe(40);
  });

  it('refuses to report a rate from a sample too short to mean one', () => {
    const result = analyzeFluency('Ja gut', timeline({ endedAt: 2_000 }));
    expect(result.wordsPerMinute).toBeNull();
    expect(result.caveats.join(' ')).toMatch(/too short/i);
  });

  it('counts silences over the threshold as pauses', () => {
    // Gaps of 2s and 3s are pauses; the 0.5s gap is just speech.
    const result = analyzeFluency('a b c d', timeline({ activityAt: [0, 500, 2_500, 5_500] }));
    expect(result.pauseCount).toBe(2);
    expect(result.longestPauseSeconds).toBe(3);
  });

  it('reports no pause data when there was no timing to read', () => {
    const result = analyzeFluency('a b', timeline({ activityAt: [] }));
    expect(result.pauseCount).toBe(0);
    expect(result.caveats.join(' ')).toMatch(/unavailable/i);
  });

  it('counts unambiguous hesitation sounds', () => {
    const result = analyzeFluency('Ich ähm gehe äh nach Hause', timeline());
    expect(result.hesitationMarkers).toEqual(['ähm', 'äh']);
  });

  it('does not treat real German words as hesitation', () => {
    // "also", "halt", "irgendwie" and "quasi" are words doing a job. Counting them as
    // filler would flag correct speech as a defect — the same false-positive trap the
    // writing feedback avoids.
    const result = analyzeFluency('Also ich gehe halt irgendwie quasi nach Hause', timeline());
    expect(result.hesitationMarkers).toEqual([]);
  });

  it('spots an immediately repeated word', () => {
    const result = analyzeFluency('Ich ich gehe nach Hause', timeline());
    expect(result.possibleRepetitions).toEqual(['ich']);
  });

  it('always says that pronunciation was not assessed', () => {
    // The headline honesty requirement: nothing in this pipeline hears the learner,
    // so nothing may imply it judged how they sounded.
    const result = analyzeFluency('Hallo', timeline());
    expect(result.caveats.join(' ')).toMatch(/Pronunciation was not assessed/i);
  });

  it('always says the hesitation count is a floor', () => {
    // Recognisers drop "ähm" as noise, so zero markers does not mean zero hesitation.
    const result = analyzeFluency('Hallo', timeline());
    expect(result.caveats.join(' ')).toMatch(/minimum/i);
  });

  it('never returns a negative duration when timestamps arrive out of order', () => {
    const result = analyzeFluency('Hallo', timeline({ startedAt: 5_000, endedAt: 0 }));
    expect(result.durationSeconds).toBe(0);
  });
});

describe('createFluencyTracker', () => {
  it('records when speech was heard and closes the timeline', () => {
    let now = 1_000;
    const tracker = createFluencyTracker(() => now);

    now = 1_500; tracker.mark();
    now = 4_000; tracker.mark();
    now = 9_000;

    const result = tracker.finish();
    expect(result.startedAt).toBe(1_000);
    expect(result.endedAt).toBe(9_000);
    expect(result.activityAt).toEqual([1_500, 4_000]);
  });

  it('produces a timeline that analyzeFluency can read directly', () => {
    let now = 0;
    const tracker = createFluencyTracker(() => now);
    now = 1_000; tracker.mark();
    now = 20_000; tracker.mark();
    now = 30_000;

    const result = analyzeFluency(Array(30).fill('Wort').join(' '), tracker.finish());
    expect(result.wordsPerMinute).toBe(60);
    expect(result.pauseCount).toBe(1);
  });
});
