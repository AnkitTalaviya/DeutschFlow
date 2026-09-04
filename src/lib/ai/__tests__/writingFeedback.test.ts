import { describe, expect, it } from 'vitest';

import {
  ERROR_CONFIDENCE_THRESHOLD,
  normalizeWritingFeedback,
  partitionIssues,
} from '../writingFeedback';
import type { AIWritingFeedback } from '../types';

const issue = (over: Record<string, unknown> = {}) => ({
  original: 'Ich habe gegangen', corrected: 'Ich bin gegangen',
  kind: 'error', category: 'Perfekt', explanation: 'Motion verbs take sein.',
  severity: 'high', confidence: 0.95, ...over,
});

const report = (over: Record<string, unknown> = {}) => ({
  correctedText: 'Ich bin gegangen.',
  issues: [issue()],
  strengths: ['Good word order'],
  vocabularyFeedback: 'Varied.',
  coherenceFeedback: 'Clear.',
  cefrEstimate: 'B1',
  recommendedPractice: ['Perfekt with sein'],
  ...over,
});

describe('normalizeWritingFeedback', () => {
  it('accepts a well-formed report', () => {
    const result = normalizeWritingFeedback(report());
    expect(result?.correctedText).toBe('Ich bin gegangen.');
    expect(result?.issues).toHaveLength(1);
    expect(result?.cefrEstimate).toBe('B1');
  });

  it('rejects anything that is not an object', () => {
    for (const bad of [null, undefined, 'text', 42, ['a']]) {
      expect(normalizeWritingFeedback(bad)).toBeNull();
    }
  });

  it('rejects a report with nothing usable in it', () => {
    // An empty report renders as "your writing is perfect", which is a lie.
    expect(normalizeWritingFeedback({ correctedText: '', issues: [] })).toBeNull();
  });

  it('keeps the rest of the report when one issue is malformed', () => {
    // One bad entry must not cost the learner everything else the model got right.
    const result = normalizeWritingFeedback(report({
      issues: [issue(), { nonsense: true }, issue({ original: 'zwei' })],
    }));
    expect(result?.issues).toHaveLength(2);
  });

  it('drops an issue with nothing to show or explain', () => {
    expect(normalizeWritingFeedback(report({ issues: [issue({ explanation: '' })] }))?.issues).toEqual([]);
    expect(normalizeWritingFeedback(report({ issues: [issue({ original: '  ' })] }))?.issues).toEqual([]);
  });

  it('treats an unrecognised kind as a suggestion, never as an error', () => {
    // The failure this whole feature exists to prevent: defaulting to "error" would
    // let a model typo turn valid German into a reported mistake.
    const result = normalizeWritingFeedback(report({ issues: [issue({ kind: 'grammar' })] }));
    expect(result?.issues[0].kind).toBe('unnatural');
  });

  it('clamps a confidence outside 0..1 rather than trusting it', () => {
    expect(normalizeWritingFeedback(report({ issues: [issue({ confidence: 7 })] }))?.issues[0].confidence).toBe(1);
    expect(normalizeWritingFeedback(report({ issues: [issue({ confidence: -3 })] }))?.issues[0].confidence).toBe(0);
  });

  it('treats a non-numeric confidence as no confidence at all', () => {
    // "high" must not be read as certainty — an unparseable score means unknown, and
    // unknown must not clear the error threshold.
    const result = normalizeWritingFeedback(report({ issues: [issue({ confidence: 'high' })] }));
    expect(result?.issues[0].confidence).toBe(0);
    expect(partitionIssues(result as AIWritingFeedback).errors).toEqual([]);
  });

  it('falls back to a low severity when the model invents one', () => {
    expect(normalizeWritingFeedback(report({ issues: [issue({ severity: 'catastrophic' })] }))?.issues[0].severity)
      .toBe('low');
  });

  it('survives missing optional sections', () => {
    const result = normalizeWritingFeedback({ correctedText: 'Text.', issues: [] });
    expect(result?.strengths).toEqual([]);
    expect(result?.recommendedPractice).toEqual([]);
    expect(result?.vocabularyFeedback).toBe('');
  });
});

describe('partitionIssues', () => {
  const build = (issues: unknown[]) =>
    normalizeWritingFeedback(report({ issues })) as AIWritingFeedback;

  it('keeps valid-German observations out of the mistakes list', () => {
    // The headline behaviour: an alternative phrasing is not a fault, and must never
    // appear under "Mistakes".
    const parts = partitionIssues(build([
      issue({ kind: 'error' }),
      issue({ kind: 'unnatural', original: 'a' }),
      issue({ kind: 'alternative', original: 'b' }),
    ]));

    expect(parts.errors).toHaveLength(1);
    expect(parts.suggestions).toHaveLength(2);
    expect(parts.errors.every((i) => i.kind === 'error')).toBe(true);
  });

  it('demotes an error the model was unsure about', () => {
    // A suppressed correction costs a little feedback; a confident wrong one teaches
    // the learner that correct German is broken.
    const parts = partitionIssues(build([issue({ confidence: ERROR_CONFIDENCE_THRESHOLD - 0.01 })]));
    expect(parts.errors).toEqual([]);
    expect(parts.uncertain).toHaveLength(1);
  });

  it('keeps an error the model was confident about', () => {
    const parts = partitionIssues(build([issue({ confidence: ERROR_CONFIDENCE_THRESHOLD })]));
    expect(parts.errors).toHaveLength(1);
    expect(parts.uncertain).toEqual([]);
  });

  it('never gates a suggestion on confidence', () => {
    // Suggestions are already framed as opinions; they cannot mislead the way a
    // confidently-wrong correction does.
    const parts = partitionIssues(build([issue({ kind: 'unnatural', confidence: 0 })]));
    expect(parts.suggestions).toHaveLength(1);
    expect(parts.uncertain).toEqual([]);
  });

  it('puts the most severe first, then the most confident', () => {
    const parts = partitionIssues(build([
      issue({ original: 'low',  severity: 'low',  confidence: 0.9 }),
      issue({ original: 'high', severity: 'high', confidence: 0.7 }),
      issue({ original: 'mid',  severity: 'medium', confidence: 0.8 }),
    ]));

    expect(parts.errors.map((i) => i.original)).toEqual(['high', 'mid', 'low']);
  });

  it('loses nothing — every issue lands in exactly one group', () => {
    const feedback = build([
      issue({ original: '1', kind: 'error', confidence: 0.9 }),
      issue({ original: '2', kind: 'error', confidence: 0.1 }),
      issue({ original: '3', kind: 'alternative' }),
    ]);
    const parts = partitionIssues(feedback);

    expect(parts.errors.length + parts.suggestions.length + parts.uncertain.length)
      .toBe(feedback.issues.length);
  });
});
