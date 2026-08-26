import { describe, expect, it } from 'vitest';

import { CREDIT_COSTS } from '../ai-gateway.js';
import { DEEPSEEK_MODELS, resolveModel, routedFeatures } from '../model-router.js';

describe('resolveModel', () => {
  // conversationStart buys a session, not a generation: it charges through
  // deductCreditsOnly and never reaches a model. It is the only such feature.
  const CHARGE_ONLY = ['conversationStart'];

  it('routes every feature that actually calls a model', () => {
    // A generating feature with no route silently lands on `default`, which is how
    // a task quietly ends up on the wrong model. Adding a credit cost should force
    // a routing decision.
    const generating = Object.keys(CREDIT_COSTS)
      .filter((f) => f !== 'default' && !CHARGE_ONLY.includes(f));
    const routed = new Set(routedFeatures());

    expect(generating.filter((f) => !routed.has(f))).toEqual([]);
  });

  it('does not route the charge-only features', () => {
    // If one of these ever gains a route, it started calling a model and the
    // pre-paid billing story needs revisiting.
    const routed = new Set(routedFeatures());
    expect(CHARGE_ONLY.filter((f) => routed.has(f))).toEqual([]);
  });

  it('falls back to default for an unknown feature instead of throwing', () => {
    expect(resolveModel('something-that-does-not-exist')).toEqual(resolveModel('default'));
  });

  it('never leaves reasoning enabled', () => {
    // Reasoning bills as output and measurably did not improve accuracy on any of
    // this app's tasks. Worse, it can consume the whole token budget and return an
    // empty string. Any route that turns it on is a cost and correctness regression.
    for (const feature of routedFeatures()) {
      expect(resolveModel(feature).reasoningEffort, feature).toBe('none');
    }
  });

  it('only ever names a real DeepSeek model', () => {
    const known = Object.values(DEEPSEEK_MODELS) as string[];
    for (const feature of routedFeatures()) {
      expect(known, feature).toContain(resolveModel(feature).model);
    }
  });

  it('gives long-form tasks enough room to finish', () => {
    // Truncation is the realistic failure mode and produces unparseable JSON.
    expect(resolveModel('storyGeneration').maxTokens).toBeGreaterThanOrEqual(3000);
    expect(resolveModel('grammarExplanation').maxTokens).toBeGreaterThanOrEqual(2000);
  });

  it('sends conversation turns to the fast model', () => {
    // Live chat is latency-bound, and flash also caught a correction pro missed.
    expect(resolveModel('conversation_turn').model).toBe(DEEPSEEK_MODELS.flash);
  });

  it('sends prose and graded feedback to the stronger model', () => {
    expect(resolveModel('storyGeneration').model).toBe(DEEPSEEK_MODELS.pro);
    expect(resolveModel('writingFeedback').model).toBe(DEEPSEEK_MODELS.pro);
  });

  it('splits grammar quizzes off explanations without changing the price', () => {
    expect(resolveModel('grammarQuiz').model).toBe(DEEPSEEK_MODELS.flash);
    expect(resolveModel('grammarExplanation').model).toBe(DEEPSEEK_MODELS.pro);
    expect(CREDIT_COSTS.grammarQuiz).toBe(CREDIT_COSTS.grammarExplanation);
  });
});
