/**
 * Unit tests for the benchmark's pure parts. These run inside `npm test`; the
 * benchmark scripts themselves never do — they are slow and network-bound.
 *
 * The dataset is ground truth for every measurement the project will make, so a bug
 * in it is a bug in the instrument. It gets validated here like any other code.
 */

import { describe, expect, it } from 'vitest';

import { requestHash } from '../lib/cache.ts';
import { categoriesOf, loadDataset, selectItems, syntheticCount } from '../lib/dataset.ts';
import { acceptedAnswers, mean, normalize, scoreResponse, stdDev } from '../lib/scoring.ts';
import type { BenchItem, BenchRequest } from '../lib/types.ts';

const item = (over: Partial<BenchItem> = {}): BenchItem => ({
  id: 'x', category: 'gender', split: 'test', level: 'A1',
  prompt: 'p', expected: 'das', scorer: 'normalized', ...over,
});

describe('normalize', () => {
  it('strips the noise a chat model adds around a one-word answer', () => {
    expect(normalize('  "Das."  ')).toBe('das');
    expect(normalize('der!')).toBe('der');
    expect(normalize('„die“')).toBe('die');
  });

  it('does not fold umlauts or ß, because those are the errors being measured', () => {
    // A scorer that treats schon and schön as equal hides exactly the mistake a
    // German learner makes most.
    expect(normalize('schön')).not.toBe(normalize('schon'));
    expect(normalize('Straße')).not.toBe(normalize('Strasse'));
  });
});

describe('scoreResponse', () => {
  it('accepts the canonical answer', () => {
    expect(scoreResponse(item(), 0, 'das', null).correct).toBe(true);
  });

  it('accepts a documented valid alternative', () => {
    // A valid alternative scored as wrong is a dataset bug and outranks any model
    // change, so the mechanism that prevents it is worth a test of its own.
    const withAlt = item({ expected: 'die', acceptableAlternatives: ['das'] });
    expect(scoreResponse(withAlt, 0, 'das', null).correct).toBe(true);
    expect(scoreResponse(withAlt, 0, 'der', null).correct).toBe(false);
  });

  it('marks a provider error wrong and keeps the error visible', () => {
    // An outage must never be silently averaged in as if the model had answered.
    const score = scoreResponse(item(), 0, '', 'deepseek 502');
    expect(score.correct).toBe(false);
    expect(score.error).toBe('deepseek 502');
  });

  it('rejects a right answer buried in prose under the strict scorer', () => {
    // The dataset asks for one word. If the model explains instead, that is a real
    // instruction-following failure, not something the scorer should paper over.
    expect(scoreResponse(item(), 0, 'The article is das.', null).correct).toBe(false);
  });

  it('accepts the same answer under the lenient scorer', () => {
    expect(scoreResponse(item({ scorer: 'contains' }), 0, 'The article is das.', null).correct).toBe(true);
  });

  it('does not let contains match inside a longer word', () => {
    expect(scoreResponse(item({ expected: 'der', scorer: 'contains' }), 0, 'anderer', null).correct).toBe(false);
  });

  it('reads a field out of JSON, fences and all', () => {
    const json = item({ scorer: 'json-field', jsonField: 'article', expected: 'das' });
    expect(scoreResponse(json, 0, '```json\n{"article":"das"}\n```', null).correct).toBe(true);
  });

  it('counts unparseable JSON as a failure of the task', () => {
    const json = item({ scorer: 'json-field', jsonField: 'article' });
    const score = scoreResponse(json, 0, 'not json at all', null);
    expect(score.correct).toBe(false);
    expect(score.error).toBe('invalid JSON');
  });
});

describe('statistics', () => {
  it('reports zero deviation for a single sample rather than undefined', () => {
    expect(stdDev([0.8])).toBe(0);
    expect(stdDev([])).toBe(0);
  });

  it('measures spread across sample runs', () => {
    expect(mean([0, 1])).toBe(0.5);
    expect(stdDev([0.5, 0.5, 0.5])).toBe(0);
    expect(stdDev([0, 1])).toBeCloseTo(0.5, 5);
  });
});

describe('requestHash', () => {
  const base: BenchRequest = {
    model: 'm', provider: 'deepseek', systemInstruction: 's', prompt: 'p',
    temperature: 0, maxTokens: 120, reasoningEffort: 'none',
  };

  it('is stable for an identical request', () => {
    expect(requestHash(base)).toBe(requestHash({ ...base }));
  });

  it('changes when anything that changes the answer changes', () => {
    // If a prompt A/B collided in the cache, v2 would score v1's responses and the
    // comparison meant to settle the change would be measuring nothing.
    for (const variant of [
      { prompt: 'different' },
      { systemInstruction: 'different' },
      { temperature: 1 },
      { maxTokens: 500 },
      { model: 'other' },
      { reasoningEffort: 'high' },
    ]) {
      expect(requestHash({ ...base, ...variant })).not.toBe(requestHash(base));
    }
  });
});

describe('the shipped grammar dataset', () => {
  const dataset = loadDataset('grammar');

  it('loads and passes every validation rule', () => {
    // loadDataset throws on duplicate ids, unknown scorers or splits, empty prompts,
    // and an expected answer repeated in its own alternatives.
    expect(dataset.items.length).toBeGreaterThan(0);
    expect(dataset.systemInstruction).toBeTruthy();
  });

  it('keeps train, validation and test separate', () => {
    for (const split of ['train', 'validation', 'test'] as const) {
      expect(selectItems(dataset, split).length).toBeGreaterThan(0);
    }
    const total = (['train', 'validation', 'test'] as const)
      .reduce((sum, s) => sum + selectItems(dataset, s).length, 0);
    expect(total).toBe(dataset.items.length);
  });

  it('carries no synthetic items, so nothing here is model-generated ground truth', () => {
    expect(syntheticCount(dataset.items)).toBe(0);
  });

  it('covers every category in the held-out test split', () => {
    // A category present only in train can be tuned against and never measured.
    expect(categoriesOf(selectItems(dataset, 'test'))).toEqual(categoriesOf(dataset.items));
  });

  it('never lists an expected answer among its own alternatives', () => {
    const redundant = dataset.items.filter((i) =>
      (i.acceptableAlternatives ?? []).includes(i.expected),
    );
    expect(redundant).toEqual([]);
  });

  it('explains every alternative it accepts', () => {
    // An undocumented alternative is indistinguishable from a typo in the dataset.
    const unexplained = dataset.items
      .filter((i) => (i.acceptableAlternatives ?? []).length > 0 && !i.note)
      .map((i) => i.id);
    expect(unexplained).toEqual([]);
  });

  it('scores its own expected answers as correct', () => {
    // The instrument has to agree with itself before it can measure anything else.
    const disagreeing = dataset.items
      .filter((i) => acceptedAnswers(i).some((a) => !scoreResponse(i, 0, a, null).correct))
      .map((i) => i.id);
    expect(disagreeing).toEqual([]);
  });
});
