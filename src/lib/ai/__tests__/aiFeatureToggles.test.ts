import { describe, expect, it } from 'vitest';

import { AI_TOGGLE_FEATURES, getBilledFeature, type AIToggleFeature } from '../aiFeatureToggles';
import { CREDIT_COSTS } from '../../billing/creditTypes';

const ALL_TOGGLES = Object.keys(AI_TOGGLE_FEATURES) as AIToggleFeature[];

describe('AI feature toggle pricing', () => {
  // The bug this guards: the panel advertised 8 credits for writing feedback while
  // the gateway charged 5. A quoted price the server will not honour is worse than
  // no price at all, so the number is derived rather than typed in.
  it('quotes the price the server actually charges, for every toggle', () => {
    const mismatched = ALL_TOGGLES.filter((toggle) => {
      const billed = getBilledFeature(toggle);
      const expected = billed === null ? 'Free' : String(CREDIT_COSTS[billed]);
      return AI_TOGGLE_FEATURES[toggle].creditCost !== expected;
    });

    expect(mismatched).toEqual([]);
  });

  it('quotes writing feedback at 5 credits, not the old hardcoded 8', () => {
    expect(AI_TOGGLE_FEATURES.writingFeedback.creditCost).toBe('5');
    expect(CREDIT_COSTS.writingFeedback).toBe(5);
  });

  it('maps every toggle to a real billable feature, or to nothing at all', () => {
    const unknown = ALL_TOGGLES.filter((toggle) => {
      const billed = getBilledFeature(toggle);
      return billed !== null && !(billed in CREDIT_COSTS);
    });

    expect(unknown).toEqual([]);
  });

  it('bills nothing for the toggles that no longer call a provider', () => {
    // Daily vocabulary comes from the app's own decks now. If it ever regains a
    // billed feature, the "Free" label has to go with it.
    expect(getBilledFeature('dailyVocab')).toBeNull();
    expect(AI_TOGGLE_FEATURES.dailyVocab.creditCost).toBe('Free');
  });

  it('caps only the toggles that fire automatically', () => {
    // An automatic feature without a cap can spend a learner's balance unattended.
    const uncapped = ALL_TOGGLES.filter(
      (toggle) => AI_TOGGLE_FEATURES[toggle].automatic && !AI_TOGGLE_FEATURES[toggle].dailyCap,
    );

    expect(uncapped).toEqual([]);
  });
});
