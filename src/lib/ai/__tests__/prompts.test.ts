import { describe, expect, it } from 'vitest';

import {
  buildStorySystemInstruction,
  buildSystemInstruction,
  FEATURE_ROLES,
} from '../prompts';
import { CREDIT_COSTS } from '../../billing/creditTypes';

/**
 * Features whose prompts live on the server and never pass through
 * buildSystemInstruction: conversation turns and scenario generation are assembled in
 * backend/src/routes/conversations.ts from backend/src/data/characters.ts, and
 * conversationStart buys a session without ever calling a model.
 */
const SERVER_OWNED = ['conversationStart', 'conversation_turn', 'scenarioGeneration'];

describe('buildSystemInstruction', () => {
  it('gives every client-side billable feature its own role', () => {
    // A feature with no role silently inherits `default`, which is how a task ends up
    // being told it is the wrong kind of expert. Adding a credit cost should force a
    // deliberate casting decision, the same way it forces a routing decision.
    const clientFeatures = Object.keys(CREDIT_COSTS)
      .filter((f) => f !== 'default' && !SERVER_OWNED.includes(f));

    expect(clientFeatures.filter((f) => !(f in FEATURE_ROLES))).toEqual([]);
  });

  it('casts only story generation as a storyteller', () => {
    // The actual regression: every feature used to open with "You are a master German
    // storyteller and linguist", including dictionary lookups and writing feedback.
    const storytellers = Object.keys(FEATURE_ROLES)
      .filter((f) => /storyteller/i.test(FEATURE_ROLES[f]));

    expect(storytellers).toEqual(['storyGeneration']);
  });

  it('tells the dictionary it is a lexicographer, not a novelist', () => {
    const instruction = buildSystemInstruction('dictionaryLookup', 'A2');

    expect(instruction).toContain('lexicographer');
    expect(instruction).not.toContain('storyteller');
  });

  it('tells writing feedback it is correcting a learner, not writing prose', () => {
    const instruction = buildSystemInstruction('writingFeedback', 'B1');

    expect(instruction).toContain('writing tutor');
    expect(instruction).not.toContain('storyteller');
  });

  it('describes speaking feedback as transcript assessment', () => {
    // Web Speech hands back normalised text, so nothing here may claim to judge
    // pronunciation — the role has to stay honest about what it receives.
    expect(FEATURE_ROLES.pronunciationFeedback).toContain('transcript');
  });

  it('still carries the CEFR level into every role', () => {
    for (const feature of Object.keys(FEATURE_ROLES)) {
      expect(buildSystemInstruction(feature, 'C1')).toContain('C1');
    }
  });

  it('falls back to the default role for an unknown feature instead of throwing', () => {
    expect(buildSystemInstruction('not-a-real-feature', 'A1'))
      .toBe(buildSystemInstruction('default', 'A1'));
    expect(buildSystemInstruction(undefined, 'A1'))
      .toBe(buildSystemInstruction('default', 'A1'));
  });

  it('reproduces the old single-role behaviour verbatim under v1', () => {
    // v1 is the benchmark baseline. If it stops matching buildStorySystemInstruction,
    // the A/B that is meant to settle this change is comparing against a fiction.
    for (const level of ['A1', 'B2', 'C2']) {
      for (const feature of ['dictionaryLookup', 'writingFeedback', 'storyGeneration']) {
        expect(buildSystemInstruction(feature, level, 'v1-storyteller'))
          .toBe(buildStorySystemInstruction(level));
      }
    }
  });

  it('changes the instruction between v1 and v2 for a non-story feature', () => {
    expect(buildSystemInstruction('dictionaryLookup', 'A2', 'v2-per-feature'))
      .not.toBe(buildSystemInstruction('dictionaryLookup', 'A2', 'v1-storyteller'));
  });
});
