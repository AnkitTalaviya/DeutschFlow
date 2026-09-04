import { describe, expect, it } from 'vitest';

import { estimateCostMicroUsd, pricedModels, PRICING_CONFIRMED_ON, type ProviderUsage } from '../ai-pricing.js';
import { DEEPSEEK_MODELS, routedFeatures, resolveModel } from '../model-router.js';

const usage = (over: Partial<ProviderUsage> = {}): ProviderUsage => ({
  inputTokens: 1_000_000, outputTokens: 0, cachedInputTokens: null, ...over,
});

describe('estimateCostMicroUsd', () => {
  it('costs a BYOK call at zero, whatever it used', () => {
    // The learner's own key paid. What it cost them is not ours to record, and it is
    // certainly not application spend.
    expect(estimateCostMicroUsd('user_key', 'deepseek-v4-flash', usage())).toBe(0);
    expect(estimateCostMicroUsd('user_key', 'gemini-2.5-flash', usage())).toBe(0);
  });

  it('prices a full million uncached input tokens at the published rate', () => {
    // flash cache-miss input is $0.44 per 1M at peak = 440,000 micro-USD.
    expect(estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage())).toBe(440_000);
  });

  it('prices output separately and more dearly than input', () => {
    const out = estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ inputTokens: 0, outputTokens: 1_000_000 }));
    expect(out).toBe(1_320_000);
  });

  it('charges cache hits far less than misses', () => {
    // The whole reason conversation turns are affordable: they resend the character
    // prompt every turn and it lands in the prefix cache.
    const allCached = estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ cachedInputTokens: 1_000_000 }));
    const allMissed = estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ cachedInputTokens: 0 }));

    expect(allCached).toBe(14_000);
    expect(allMissed as number).toBeGreaterThan((allCached as number) * 20);
  });

  it('treats input as uncached when the provider reports no split', () => {
    // Over-estimating is safe to budget against; under-estimating is not.
    expect(estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ cachedInputTokens: null })))
      .toBe(estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ cachedInputTokens: 0 })));
  });

  it('never lets a claimed cache hit exceed the input it was part of', () => {
    // A provider reporting more cached tokens than prompt tokens would otherwise
    // produce a negative uncached count and undercharge the call.
    const cost = estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ inputTokens: 100, cachedInputTokens: 999_999 }));
    expect(cost as number).toBeGreaterThanOrEqual(0);
    expect(cost).toBe(estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ inputTokens: 100, cachedInputTokens: 100 })));
  });

  it('refuses to price what it does not know', () => {
    // A fabricated cost with two decimal places is worse than an absent one.
    expect(estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ inputTokens: null }))).toBeNull();
    expect(estimateCostMicroUsd('platform_key', 'deepseek-v4-flash', usage({ outputTokens: null }))).toBeNull();
    expect(estimateCostMicroUsd('platform_key', 'some-model-we-never-priced', usage())).toBeNull();
  });

  it('prices pro above flash for identical usage', () => {
    const flash = estimateCostMicroUsd('platform_key', DEEPSEEK_MODELS.flash, usage({ outputTokens: 1000 })) as number;
    const pro   = estimateCostMicroUsd('platform_key', DEEPSEEK_MODELS.pro,   usage({ outputTokens: 1000 })) as number;

    expect(pro).toBeGreaterThan(flash);
  });
});

describe('pricing coverage', () => {
  it('prices every model the router can actually send traffic to', () => {
    // A routed model with no price silently reports NULL cost forever, which looks
    // identical to "we spent nothing".
    const routedModels = new Set(routedFeatures().map((f) => resolveModel(f).model));
    const priced = new Set(pricedModels());

    expect([...routedModels].filter((m) => !priced.has(m))).toEqual([]);
  });

  it('records when the prices were last confirmed', () => {
    // Provider prices move. An undated price table is an unverifiable one.
    expect(PRICING_CONFIRMED_ON).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
