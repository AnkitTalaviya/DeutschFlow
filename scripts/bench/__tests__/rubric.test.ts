import { describe, expect, it } from 'vitest';

import {
  agreementWith, buildJudgePrompt, loadRubric, meanScore, parseJudgement, pickJudge,
  type Judgement,
} from '../lib/rubric.ts';

const rubric = loadRubric('grammar-explanation');

const judgement = (scores: Record<string, number>): Judgement => ({ scores, notes: '' });

describe('pickJudge', () => {
  it('never lets a family grade itself', () => {
    // Self-preferential bias is large and well documented. A DeepSeek judge scoring
    // DeepSeek prose would flatter it, and the number would look like every other
    // number in the report while quietly meaning less.
    expect(pickJudge('deepseek')).toBe('gemini-2.5-flash');
    expect(pickJudge('gemini')).toBe('deepseek-v4-flash');
  });

  it('throws rather than quietly falling back to a same-family judge', () => {
    // A silent fallback is the dangerous case: the run still produces numbers.
    expect(() => pickJudge('anthropic' as never)).toThrow(/cross-family/i);
  });
});

describe('the shipped rubric', () => {
  it('loads and is versioned', () => {
    // A score without the standard it was scored against is not a measurement.
    expect(rubric.version).toBeGreaterThanOrEqual(1);
    expect(rubric.dimensions.length).toBeGreaterThan(0);
  });

  it('anchors every dimension at 5, 3 and 1', () => {
    // An unanchored 1-5 scale is a vibe with a number attached, and two graders will
    // not mean the same thing by "4".
    for (const dimension of rubric.dimensions) {
      expect(Object.keys(dimension.anchors).sort()).toEqual(['1', '3', '5']);
      for (const anchor of Object.values(dimension.anchors)) expect(anchor.length).toBeGreaterThan(10);
    }
  });

  it('covers the rules the German-only plan actually sets', () => {
    const ids = rubric.dimensions.map((d) => d.id);
    expect(ids).toContain('language');       // R1/R2/R3
    expect(ids).toContain('calibration');    // §0a target − 1
    expect(ids).toContain('selfReference');  // §0a rule 1
  });
});

describe('buildJudgePrompt', () => {
  it('puts the anchors in front of the judge, not just the dimension names', () => {
    const prompt = buildJudgePrompt(rubric, 'Konjunktiv II', 'B1', 'Eine Erklärung.');
    for (const dimension of rubric.dimensions) {
      expect(prompt).toContain(dimension.anchors['5']);
    }
  });

  it('tells the judge not to be generous', () => {
    expect(buildJudgePrompt(rubric, 'x', 'B1', 'y')).toMatch(/not be generous/i);
  });

  it('includes the answer under review and the level it was written for', () => {
    const prompt = buildJudgePrompt(rubric, 'Genitiv', 'C1', 'DIE_ERKLAERUNG');
    expect(prompt).toContain('DIE_ERKLAERUNG');
    expect(prompt).toContain('C1');
  });
});

describe('parseJudgement', () => {
  const full = Object.fromEntries(rubric.dimensions.map((d) => [d.id, 4]));

  it('accepts a complete set of scores', () => {
    expect(parseJudgement(rubric, { scores: full, notes: 'fine' })?.scores).toEqual(full);
  });

  it('rejects a judgement missing a dimension', () => {
    // A partial judgement averaged as if it were complete would silently weight the
    // dimensions the judge happened to answer.
    const partial = { ...full };
    delete partial[rubric.dimensions[0].id];
    expect(parseJudgement(rubric, { scores: partial })).toBeNull();
  });

  it('rejects a non-numeric score rather than coercing it', () => {
    expect(parseJudgement(rubric, { scores: { ...full, accuracy: 'good' } })).toBeNull();
  });

  it('clamps a score outside the scale', () => {
    expect(parseJudgement(rubric, { scores: { ...full, accuracy: 9 } })?.scores.accuracy).toBe(5);
    expect(parseJudgement(rubric, { scores: { ...full, accuracy: 0 } })?.scores.accuracy).toBe(1);
  });

  it('rejects anything that is not a scored object', () => {
    for (const bad of [null, 'text', 42, [], { notes: 'no scores' }]) {
      expect(parseJudgement(rubric, bad)).toBeNull();
    }
  });
});

describe('agreementWith', () => {
  const ref = { a: judgement({ x: 4, y: 2 }), b: judgement({ x: 5, y: 3 }) };

  it('reports perfect agreement when the judge matches exactly', () => {
    const result = agreementWith(ref, { a: judgement({ x: 4, y: 2 }), b: judgement({ x: 5, y: 3 }) });
    expect(result.n).toBe(4);
    expect(result.exact).toBe(1);
    expect(result.meanAbsoluteError).toBe(0);
    expect(result.bias).toBe(0);
  });

  it('separates "close" from "exact" on an ordinal scale', () => {
    // A judge one point out every time is usable; one that swings three points is not.
    // Exact agreement alone cannot tell those apart.
    const result = agreementWith(ref, { a: judgement({ x: 5, y: 3 }), b: judgement({ x: 4, y: 2 }) });
    expect(result.exact).toBe(0);
    expect(result.within1).toBe(1);
    expect(result.meanAbsoluteError).toBe(1);
  });

  it('detects a systematically generous judge', () => {
    // Bias averages away in mean-absolute-error but matters a lot when the same judge
    // grades two models that are then compared to each other.
    const result = agreementWith(ref, { a: judgement({ x: 5, y: 3 }), b: judgement({ x: 5, y: 4 }) });
    expect(result.bias).toBeGreaterThan(0);
  });

  it('ignores items the judge never scored instead of counting them as agreement', () => {
    const result = agreementWith(ref, { a: judgement({ x: 4, y: 2 }) });
    expect(result.n).toBe(2);
    expect(result.exact).toBe(1);
  });

  it('returns zeroes rather than dividing by nothing', () => {
    expect(agreementWith(ref, {}).n).toBe(0);
    expect(agreementWith(ref, {}).exact).toBe(0);
  });
});

describe('meanScore', () => {
  it('averages the dimensions', () => {
    expect(meanScore(judgement({ a: 5, b: 3 }))).toBe(4);
  });

  it('is zero for an empty judgement rather than NaN', () => {
    expect(meanScore(judgement({}))).toBe(0);
  });
});
