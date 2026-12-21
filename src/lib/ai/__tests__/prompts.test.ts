import { describe, expect, it } from 'vitest';

import {
  buildGrammarPrompt,
  buildGrammarQuizQuestionPrompt,
  buildStorySystemInstruction,
  buildSystemInstruction,
  FEATURE_ROLES,
  isGermanOnlyGrammarLevel,
} from '../prompts';
import { CREDIT_COSTS } from '../../billing/creditTypes';

/**
 * Features whose prompts live on the server and never pass through
 * buildSystemInstruction: conversation turns and scenario generation are assembled in
 * backend/src/routes/conversations.ts from backend/src/data/characters.ts, and
 * conversationStart buys a session without ever calling a model. The tutor's prompt is
 * in backend/src/lib/tutor/prompt.ts, next to the tools it describes.
 */
const SERVER_OWNED = ['conversationStart', 'conversation_turn', 'scenarioGeneration', 'tutorMessage'];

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

/**
 * docs/german-only-plan.md is a settled product decision, and the AI prompts silently
 * broke it: every generated grammar explanation asked for English at every level, and
 * every generated quiz question asked for "the question prompt in English". These tests
 * exist so it cannot drift back without someone noticing.
 */
describe('the German-only policy', () => {
  const GERMAN_ONLY_LEVELS = ['B1', 'B2', 'C1', 'C2'];
  const ENGLISH_LEVELS     = ['A1', 'A2'];

  describe('isGermanOnlyGrammarLevel', () => {
    it('exempts A1 and A2, which is the explicit exception (R2)', () => {
      for (const level of ENGLISH_LEVELS) expect(isGermanOnlyGrammarLevel(level)).toBe(false);
    });

    it('covers B1 and above (R3)', () => {
      for (const level of GERMAN_ONLY_LEVELS) expect(isGermanOnlyGrammarLevel(level)).toBe(true);
    });

    it('is not fooled by case or stray whitespace', () => {
      // Level strings arrive from content data and from user profiles; a mismatch here
      // would silently drop a B1 topic back into the English branch.
      expect(isGermanOnlyGrammarLevel(' b2 ')).toBe(true);
      expect(isGermanOnlyGrammarLevel('a1')).toBe(false);
    });
  });

  describe('grammar explanations', () => {
    it('states the English requirement for A1 and A2 rather than assuming it', () => {
      // Regression guard. This prompt used to name no language at all and produced
      // English only because the system instruction happened to cast the model as a
      // storyteller. Re-casting that role as "a German grammar teacher" flipped A2
      // explanations into German and broke R2 — silently, because nothing asserted it.
      for (const level of ENGLISH_LEVELS) {
        const prompt = buildGrammarPrompt({ topic: 'Artikel', level });
        expect(prompt).toContain('in ENGLISH');
        expect(prompt).not.toContain('Kein Englisch');
      }
    });

    it('does not depend on the system instruction to pick a language', () => {
      // Every grammar prompt must name its own language, at every level, so no change
      // to an unrelated role line can move it.
      for (const level of [...ENGLISH_LEVELS, ...GERMAN_ONLY_LEVELS]) {
        const prompt = buildGrammarPrompt({ topic: 'x', level });
        expect(prompt).toMatch(/in ENGLISH|Kein Englisch/);
      }
    });

    it('demands German and forbids English from B1 up', () => {
      for (const level of GERMAN_ONLY_LEVELS) {
        const prompt = buildGrammarPrompt({ topic: 'Konjunktiv II', level });
        expect(prompt).toContain('Kein Englisch');
        expect(prompt).not.toContain('Explain the German grammar topic');
      }
    });

    it('calibrates the explanation to the level below the topic (§0a target − 1)', () => {
      // The explanation must be easier than the grammar it teaches, or the learner
      // spends their effort decoding the prose instead of learning the structure.
      expect(buildGrammarPrompt({ topic: 'x', level: 'B1' })).toContain('A2–B1-Deutsch');
      expect(buildGrammarPrompt({ topic: 'x', level: 'B2' })).toContain('B1-Deutsch');
      expect(buildGrammarPrompt({ topic: 'x', level: 'C1' })).toContain('B2-Deutsch');
      expect(buildGrammarPrompt({ topic: 'x', level: 'C2' })).toContain('C1-Deutsch');
    });

    it('keeps example sentences at the topic level, not at the explanation level', () => {
      // §0a: examples are the model material the learner is aiming at, so they must
      // not be dragged down to the easier explanation register.
      expect(buildGrammarPrompt({ topic: 'x', level: 'C1' })).toContain('Beispielsätze bleiben auf Niveau C1');
    });

    it('tells the model the "english" field carries German, since the name cannot change', () => {
      // The UI and AIGrammarExplanation type both read `english`. Renaming it would
      // break the contract, so the field stays and its contents become a German gloss.
      const prompt = buildGrammarPrompt({ topic: 'x', level: 'B2' });
      expect(prompt).toMatch(/"english"/);
      expect(prompt).toContain('DEUTSCHE');
    });

    it('forbids explaining a structure with itself', () => {
      // §0a rule 1 — the single biggest lever on whether an explanation reads easily.
      expect(buildGrammarPrompt({ topic: 'x', level: 'B1' })).toContain('NIE mit derselben Struktur');
    });
  });

  describe('quiz questions', () => {
    it('is German at every level, including A1 (R1 has no level exception)', () => {
      // R2 exempts A1/A2 grammar EXPLANATIONS, not quizzes. All 540 static questions
      // were converted, so an English AI question would appear beside German ones on
      // the same screen.
      for (const level of [...ENGLISH_LEVELS, ...GERMAN_ONLY_LEVELS]) {
        const prompt = buildGrammarQuizQuestionPrompt({ topic: 'Artikel', level });
        expect(prompt).toContain('Kein Englisch');
        expect(prompt).not.toContain('in English');
      }
    });

    it('asks for the explanation in German too, not just the question', () => {
      const prompt = buildGrammarQuizQuestionPrompt({ topic: 'x', level: 'B1' });
      expect(prompt).toContain('ein Satz auf Deutsch');
    });

    it('still avoids repeating existing questions', () => {
      // Behaviour that predates the language fix and must survive it.
      const prompt = buildGrammarQuizQuestionPrompt({
        topic: 'x', level: 'B1', existingPrompts: ['Frage eins', 'Frage zwei'],
      });
      expect(prompt).toContain('Frage eins');
    });
  });
});
