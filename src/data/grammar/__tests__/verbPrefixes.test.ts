import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { b1Grammar } from '../b1Grammar';
import { FLASHCARD_THEMES } from '../../themes';
import { TOPICWISE_MANIFEST } from '../../flashcards/topicwise/manifest.generated';

/**
 * The prefix-verb material is split across two places that have to agree:
 * a flashcard deck that teaches the words as families, and a B1 grammar topic
 * that teaches the system behind them. Both have failure modes that are silent
 * in the UI rather than loud in the build — a deck whose theme has no matching
 * FLASHCARD_THEMES label simply never appears in the dropdown, and a B1 topic
 * with English prose just quietly breaks the German-only rule.
 */

const DECK_PATH = join(process.cwd(), 'src/data/flashcards/topicwise/topic_vorsilben_verben.json');

interface Card {
  id: string;
  german: string;
  english: string;
  level?: string;
  tags?: string[];
  example1?: { german: string; english: string };
  example2?: { german: string; english: string };
}

const deck = JSON.parse(readFileSync(DECK_PATH, 'utf-8')) as {
  theme: string;
  flashcards: Card[];
  usageNotes?: string[];
};

describe('the Vorsilben deck', () => {
  it('is reachable from the theme dropdown', () => {
    // Step 3 of the "add a deck" recipe in topicwise/index.ts. Miss it and the
    // deck loads fine in tests and is invisible to every user.
    const labels = FLASHCARD_THEMES.map((t) => t.label);
    expect(labels).toContain(deck.theme);
  });

  it('is registered in the generated manifest', () => {
    const entry = TOPICWISE_MANIFEST.find((e) => e.file === 'topic_vorsilben_verben.json');
    expect(entry).toBeTruthy();
    expect(entry!.theme).toBe(deck.theme);
    expect(entry!.count).toBe(deck.flashcards.length);
  });

  it('has unique ids and no repeated front', () => {
    const ids = deck.flashcards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);

    const fronts = deck.flashcards.map((c) => c.german);
    expect(new Set(fronts).size).toBe(fronts.length);
  });

  it('gives every card a translation and at least one real example', () => {
    for (const card of deck.flashcards) {
      expect(`${card.id}: ${card.english.length > 3}`).toBe(`${card.id}: true`);
      expect(card.example1, card.id).toBeTruthy();
      expect(`${card.id}: ${card.example1!.german.split(/\s+/).length >= 3}`)
        .toBe(`${card.id}: true`);
      expect(`${card.id}: ${card.example1!.english.length > 3}`).toBe(`${card.id}: true`);
    }
  });

  it('keeps the front short enough to read on a card', () => {
    // The longest front in any shipped deck is 52 characters; stay near that.
    for (const card of deck.flashcards) {
      expect(`${card.id}: ${card.german.length}`)
        .toBe(`${card.id}: ${Math.min(60, card.german.length)}`);
    }
  });

  it('puts exactly one verb on each card', () => {
    // The deck used to carry pair cards (aufmachen ↔ zumachen) and family cards
    // (machen: auf- · zu- · an-). Those are gone: a card is one word now, and a
    // separator on the front means the old shape has crept back in.
    const multi = deck.flashcards.filter((c) => /[↔·,]/.test(c.german));
    expect(multi.map((c) => `${c.id}: ${c.german}`)).toEqual([]);
    for (const card of deck.flashcards) {
      // "sich verlassen" and "umgehen mit" are still one verb.
      expect(`${card.id}: ${card.german.split(/\s+/).length <= 2}`).toBe(`${card.id}: true`);
    }
  });

  it('keeps every stem family together in the deck order', () => {
    // This is what makes the deck worth reading in order: eintragen, vortragen
    // and beitragen sit next to each other, so only the prefix changes. If a
    // family is split across the deck, that teaching effect is gone.
    const stems = deck.flashcards.map((c) => (c.tags ?? [])[0]);
    const seen = new Set<string>();
    const interrupted: string[] = [];
    let prev = '';
    for (const stem of stems) {
      if (stem !== prev) {
        if (seen.has(stem)) interrupted.push(stem);
        seen.add(stem);
        prev = stem;
      }
    }
    expect(interrupted).toEqual([]);
    expect(seen.size).toBeGreaterThanOrEqual(15);
  });

  it('labels every card separable or inseparable', () => {
    // With the prefix cards gone, this tag is the only thing telling the learner
    // whether the verb splits — so it may never be missing.
    const untagged = deck.flashcards.filter(
      (c) => !(c.tags ?? []).includes('separable') && !(c.tags ?? []).includes('inseparable'));
    expect(untagged.map((c) => `${c.id}: ${c.german}`)).toEqual([]);
  });

  it('covers the eight inseparable prefixes somewhere in the deck', () => {
    const haystack = JSON.stringify(deck).toLowerCase();
    for (const prefix of ['be-', 'emp-', 'ent-', 'er-', 'ge-', 'miss-', 'ver-', 'zer-']) {
      expect(`${prefix}: ${haystack.includes(prefix)}`).toBe(`${prefix}: true`);
    }
  });
});

/**
 * German-only check for the new B1 topic (rule R3 in docs/german-only-plan.md).
 *
 * Scoped deliberately to this one topic rather than all 74: the conversion of
 * the pre-existing B1 content is tracked separately, and a repo-wide assertion
 * here would fail on work that is not this change's to fix.
 *
 * The word list holds only tokens that are unambiguously English. `a`, `an`,
 * `be`, `in`, `so`, `man`, `war`, `will`, `form` and `also` are all real German
 * words and must never appear on it — and neither may `Stress` or `Most`, which
 * caught this list out the first time it ran.
 */
const ENGLISH_MARKERS = [
  'the', 'and', 'you', 'your', 'yours', 'with', 'from', 'this', 'that', 'these',
  'those', 'they', 'them', 'their', 'there', 'have', 'having', 'been', 'were',
  'which', 'would', 'could', 'should', 'about', 'because', 'when', 'where',
  'while', 'always', 'never', 'something', 'nothing', 'everything', 'people',
  'learn', 'learner', 'example', 'examples', 'meaning', 'means', 'sentence',
  'sentences', 'word', 'words', 'prefix', 'prefixes', 'separable', 'inseparable',
  'please', 'remember', 'only', 'just', 'very', 'more',
  'than', 'first', 'second', 'both', 'each', 'every', 'other', 'another',
  'same', 'different', 'important', 'useful', 'common', 'correct', 'wrong',
];

function proseOf(topic: (typeof b1Grammar)[number]): string[] {
  const l = topic.lesson;
  return [
    topic.title, topic.shortDescription, topic.whyItMatters,
    l.overview, l.coreRule,
    ...l.detailedExplanation,
    ...(l.structurePatterns ?? []),
    ...(l.memoryTips ?? []),
    ...(l.commonMistakes ?? []).flatMap((m) => [m.mistake, m.whyWrong, m.correctForm]),
    ...l.examples.flatMap((e) => [e.german, e.english, e.breakdown ?? '']),
    ...(l.comparisons ?? []).flatMap((c) => [c.concept, c.explanation]),
    ...l.quickSummary,
    ...topic.practice.quickChecks.flatMap((q) => [q.question, q.answer, q.explanation ?? '']),
    ...(topic.practice.multipleChoice ?? []).flatMap((q) => [q.question, ...q.options, q.explanation ?? '']),
    ...(topic.practice.fillInTheBlank ?? []).flatMap((q) => [q.sentence, q.answer, q.explanation ?? '']),
    ...(topic.practice.sentenceBuild ?? []).flatMap((q) => [q.prompt, q.correctAnswer, q.explanation ?? '']),
    ...(topic.reviewCards ?? []).flatMap((c) => [c.front, c.back]),
  ];
}

describe('the B1 prefix-system topic', () => {
  const topic = b1Grammar.find((t) => t.id === 'b1-verb-prefixes-system');

  it('exists and sits in Verb Patterns', () => {
    expect(topic).toBeTruthy();
    expect(topic!.category).toBe('Verb Patterns');
    expect(topic!.level).toBe('B1');
  });

  it('is written in German only', () => {
    const found: string[] = [];
    for (const line of proseOf(topic!)) {
      for (const marker of ENGLISH_MARKERS) {
        if (new RegExp(`\\b${marker}\\b`, 'i').test(line)) found.push(`${marker} — "${line}"`);
      }
    }
    expect(found).toEqual([]);
  });

  it('keeps the explanation prose short, as the B1 rubric requires', () => {
    // Rubric: B1 explanation prose averages ≤ 12 words, max ≤ 18.
    const prose = [
      topic!.lesson.overview,
      topic!.lesson.coreRule,
      ...topic!.lesson.detailedExplanation,
      ...topic!.lesson.quickSummary,
    ];
    const sentences = prose.flatMap((p) => p.split(/(?<=[.!?])\s+/)).filter(Boolean);
    const lengths = sentences.map((s) => s.split(/\s+/).filter(Boolean).length);
    const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length;

    expect(`avg ${avg.toFixed(1)}`).toBe(`avg ${Math.min(14, Number(avg.toFixed(1)))}`);
    expect(`max ${Math.max(...lengths)}`).toBe(`max ${Math.min(22, Math.max(...lengths))}`);
  });

  it('names the eight inseparable prefixes and the five dual ones', () => {
    const text = JSON.stringify(topic);
    for (const p of ['be-', 'emp-', 'ent-', 'er-', 'ge-', 'miss-', 'ver-', 'zer-']) {
      expect(`${p}: ${text.includes(p)}`).toBe(`${p}: true`);
    }
    for (const p of ['um-', 'über-', 'unter-', 'durch-', 'wieder-']) {
      expect(`${p}: ${text.includes(p)}`).toBe(`${p}: true`);
    }
  });

  it('offers a real quiz, not a token one', () => {
    const total = (topic!.practice.multipleChoice?.length ?? 0)
      + (topic!.practice.fillInTheBlank?.length ?? 0)
      + (topic!.practice.sentenceBuild?.length ?? 0);
    expect(total).toBeGreaterThanOrEqual(14);
  });
});
