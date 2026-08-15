import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { FLASHCARD_THEMES } from '../../themes';
import { TOPICWISE_MANIFEST } from '../topicwise/manifest.generated';

/**
 * The three Endungen decks teach one idea: the ending of a German noun usually
 * tells you its article. That only works if the decks are literally true — a
 * single misfiled word ("das Museum" in the die deck) teaches the opposite of
 * the rule, and would be almost invisible in a 257-card set.
 *
 * So the tests here are content tests, not plumbing tests:
 *   · every card in a deck carries that deck's article
 *   · every word actually ends in the ending its family claims
 *   · families stay contiguous, because deck order IS the teaching order —
 *     the same promise as the Vorsilben deck
 *   · no word appears in two decks, since a noun has exactly one gender
 *
 * The last one is deliberately narrower than the app-wide rule that repeats
 * across decks are fine. Repetition elsewhere is intentional; the same headword
 * in two of THESE decks is a contradiction.
 */

const DIR = join(process.cwd(), 'src/data/flashcards/topicwise');

interface Card {
  id: string;
  german: string;
  english: string;
  gender?: string;
  plural?: string;
  level?: string;
  partOfSpeech?: string;
  tags?: string[];
  example1?: { german: string; english: string };
  /** Only the exceptions deck uses this, for the contrast pair. */
  example2?: { german: string; english: string };
}

interface Deck {
  topicId: string;
  theme: string;
  flashcards: Card[];
}

const ARTICLES = ['der', 'die', 'das'] as const;
type Article = (typeof ARTICLES)[number];

const decks: Record<Article, Deck> = {
  der: JSON.parse(readFileSync(join(DIR, 'topic_endungen_der.json'), 'utf-8')),
  die: JSON.parse(readFileSync(join(DIR, 'topic_endungen_die.json'), 'utf-8')),
  das: JSON.parse(readFileSync(join(DIR, 'topic_endungen_das.json'), 'utf-8')),
};

/**
 * What each family's words must actually look like. Most families are a plain
 * suffix. Three are not, and rather than exempt them into a blind spot they get
 * their own predicate: Ge- is a prefix, a nominalised infinitive is a whole word
 * form ending in -n, and the calendar/weather group is a meaning with no shape
 * at all — that one, and only that one, is genuinely unconstrained.
 */
type FamilyCheck = { endings: string[] } | { predicate: (word: string) => boolean } | null;

const FAMILY_ENDINGS: Record<string, FamilyCheck> = {
  // die
  ung: { endings: ['ung'] }, heit: { endings: ['heit'] }, keit: { endings: ['keit'] },
  schaft: { endings: ['schaft'] }, ion: { endings: ['ion'] }, taet: { endings: ['tät'] },
  ie: { endings: ['ie'] }, ik: { endings: ['ik'] }, ur: { endings: ['ur'] },
  anz: { endings: ['anz', 'enz'] }, ei: { endings: ['ei'] }, in: { endings: ['in'] },
  e: { endings: ['e'] }, age: { endings: ['age'] }, ade: { endings: ['ade', 'ette', 'üre'] },
  // der
  er: { endings: ['er'] }, ling: { endings: ['ling'] }, ismus: { endings: ['ismus'] },
  ant: { endings: ['ant', 'ent'] }, or: { endings: ['or'] }, eur: { endings: ['eur'] },
  ich: { endings: ['ich', 'ig'] }, us: { endings: ['us'] }, en: { endings: ['en'] },
  at: { endings: ['at', 'är'] },
  zeit: null,
  // das
  chen: { endings: ['chen'] }, lein: { endings: ['lein'] }, ment: { endings: ['ment'] },
  um: { endings: ['um'] }, tum: { endings: ['tum'] }, nis: { endings: ['nis'] },
  ma: { endings: ['ma'] }, o: { endings: ['o'] }, zeug: { endings: ['zeug'] },
  tel: { endings: ['tel'] },
  ge: { predicate: (w) => w.startsWith('ge') },
  verb: { predicate: (w) => w.endsWith('n') },
};

const familyOf = (card: Card) => card.id.split('-')[2];
const isRule = (card: Card) => (card.tags ?? []).includes('regel');

describe.each(ARTICLES)('the Endungen deck for "%s"', (article) => {
  const deck = decks[article];
  const file = `topic_endungen_${article}.json`;

  it('is reachable from the theme dropdown', () => {
    expect(FLASHCARD_THEMES.map((t) => t.label)).toContain(deck.theme);
  });

  it('is registered in the generated manifest', () => {
    const entry = TOPICWISE_MANIFEST.find((e) => e.file === file);
    expect(entry).toBeTruthy();
    expect(entry!.theme).toBe(deck.theme);
    expect(entry!.count).toBe(deck.flashcards.length);
  });

  it('gives every single card this deck\'s article', () => {
    // The whole premise. One wrong gender here and the deck argues against
    // itself, and the card would also render in the wrong colour.
    const wrong = deck.flashcards.filter((c) => c.gender !== article);
    expect(wrong.map((c) => `${c.id}: ${c.german} → ${c.gender || '(none)'}`)).toEqual([]);
  });

  it('opens every family with exactly one rule card', () => {
    const families = [...new Set(deck.flashcards.map(familyOf))];
    for (const fam of families) {
      const cards = deck.flashcards.filter((c) => familyOf(c) === fam);
      const rules = cards.filter(isRule);
      expect(`${fam}: ${rules.length} rule(s)`).toBe(`${fam}: 1 rule(s)`);
      expect(`${fam}: rule first = ${isRule(cards[0])}`).toBe(`${fam}: rule first = true`);
    }
  });

  it('keeps each family contiguous, because deck order is the teaching order', () => {
    // A learner going through in deck order should meet -ung ten times in a
    // row, then -heit eight times. Interleaving would destroy the point.
    const seen: string[] = [];
    for (const card of deck.flashcards) {
      const fam = familyOf(card);
      if (seen[seen.length - 1] !== fam) seen.push(fam);
    }
    expect(seen.length).toBe(new Set(seen).size);
  });

  it('only puts a word in a family whose ending it really has', () => {
    const misfiled: string[] = [];
    for (const card of deck.flashcards) {
      if (isRule(card)) continue;
      const fam = familyOf(card);
      expect(fam in FAMILY_ENDINGS, `unknown family ${fam}`).toBe(true);
      const check = FAMILY_ENDINGS[fam];
      if (check === null) continue;
      const word = card.german.toLocaleLowerCase('de-DE');
      const ok = 'endings' in check
        ? check.endings.some((e) => word.endsWith(e))
        : check.predicate(word);
      if (!ok) misfiled.push(`${card.id}: ${card.german} does not fit family ${fam}`);
    }
    expect(misfiled).toEqual([]);
  });

  it('states the rule and shows examples on every rule card', () => {
    for (const card of deck.flashcards.filter(isRule)) {
      expect(card.english.startsWith('RULE'), card.id).toBe(true);
      expect(card.english.length, card.id).toBeGreaterThan(60);
      expect(card.example1?.german, card.id).toBeTruthy();
    }
  });

  it('gives every word card a translation, a sentence and a level', () => {
    for (const card of deck.flashcards) {
      expect(card.english.trim(), card.id).toBeTruthy();
      expect(card.example1?.german.trim(), card.id).toBeTruthy();
      expect(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], card.id).toContain(card.level);
    }
  });

  it('has unique ids and no repeated front', () => {
    const ids = deck.flashcards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    const fronts = deck.flashcards.map((c) => c.german);
    expect(new Set(fronts).size).toBe(fronts.length);
  });

  it('uses the example sentence to show the word in its own gender', () => {
    // Rule cards list several words, so they are exempt; every word card should
    // demonstrate the noun rather than merely mention something else.
    const silent = deck.flashcards
      .filter((c) => !isRule(c))
      .filter((c) => !c.example1!.german.toLocaleLowerCase('de-DE').includes(
        c.german.toLocaleLowerCase('de-DE').slice(0, Math.max(4, c.german.length - 3)),
      ));
    expect(silent.map((c) => `${c.id}: ${c.german} — ${c.example1!.german}`)).toEqual([]);
  });
});

describe('the three Endungen decks together', () => {
  const all = ARTICLES.flatMap((a) => decks[a].flashcards.map((c) => ({ ...c, article: a })));

  it('covers every family listed in the ending table, and no others', () => {
    const used = new Set(all.map(familyOf));
    expect([...used].sort()).toEqual(Object.keys(FAMILY_ENDINGS).sort());
  });

  it('spans the levels it advertises', () => {
    const levels = new Set(all.map((c) => c.level));
    for (const level of ['A1', 'A2', 'B1', 'B2']) {
      expect(`${level}: ${levels.has(level)}`).toBe(`${level}: true`);
    }
  });
});

// ─── The exceptions deck ─────────────────────────────────────────────────────

const exceptions = JSON.parse(
  readFileSync(join(DIR, 'topic_endungen_ausnahmen.json'), 'utf-8'),
) as Deck & { usageNotes?: string[] };

const exFamilyOf = (card: Card) => card.id.split('-')[1];

describe('the Ausnahmen deck', () => {
  it('is reachable from the theme dropdown and the manifest', () => {
    expect(FLASHCARD_THEMES.map((t) => t.label)).toContain(exceptions.theme);
    const entry = TOPICWISE_MANIFEST.find((e) => e.file === 'topic_endungen_ausnahmen.json');
    expect(entry).toBeTruthy();
    expect(entry!.count).toBe(exceptions.flashcards.length);
  });

  it('is deliberately mixed — no single article owns it', () => {
    // The point of the deck. If every card here were one gender, it would be a
    // fourth rule deck rather than the place where the rules break down.
    const genders = new Set(exceptions.flashcards.filter((c) => c.gender).map((c) => c.gender));
    expect([...genders].sort()).toEqual(['das', 'der', 'die']);
  });

  it('leaves the rule cards without an article', () => {
    // A rule card standing over der, die and das words cannot claim one of them.
    for (const card of exceptions.flashcards.filter(isRule)) {
      expect(`${card.id}: ${card.gender || '(none)'}`).toBe(`${card.id}: (none)`);
    }
  });

  it('names the broken rule at the top of every rule card', () => {
    for (const card of exceptions.flashcards.filter(isRule)) {
      expect(/^(RULE BROKEN|NO RULE AT ALL)/.test(card.english), `${card.id}: ${card.english.slice(0, 30)}`).toBe(true);
    }
  });

  it('gives every exception its contrast pair', () => {
    // "der Lehrer, aber die Mutter" is the teaching unit here — the lone word
    // is just vocabulary, the pair is the lesson.
    const missing = exceptions.flashcards
      .filter((c) => !isRule(c))
      .filter((c) => !c.example2?.german.trim());
    expect(missing.map((c) => `${c.id}: ${c.german}`)).toEqual([]);
  });

  it('opens every family with exactly one rule card and keeps families contiguous', () => {
    const seen: string[] = [];
    for (const card of exceptions.flashcards) {
      const fam = exFamilyOf(card);
      if (seen[seen.length - 1] !== fam) seen.push(fam);
    }
    expect(seen.length).toBe(new Set(seen).size);
    for (const fam of seen) {
      const cards = exceptions.flashcards.filter((c) => exFamilyOf(c) === fam);
      expect(`${fam}: ${cards.filter(isRule).length}`).toBe(`${fam}: 1`);
      expect(`${fam}: ${isRule(cards[0])}`).toBe(`${fam}: true`);
    }
  });

  it('tells the learner to do the rule decks first', () => {
    const notes = (exceptions.usageNotes ?? []).join(' ').toLowerCase();
    expect(notes).toContain('rule');
  });
});

describe('all four Endungen decks together', () => {
  const all = [
    ...ARTICLES.flatMap((a) => decks[a].flashcards),
    ...exceptions.flashcards,
  ].filter((c) => c.gender);

  it('never claims two different articles for the same noun', () => {
    // A noun has exactly one gender, so the same headword appearing under two
    // articles anywhere in this family of decks is a factual error. Repeating a
    // word with the SAME article is fine and sometimes deliberate: der Kuchen
    // earns a card in the der deck as an -en noun and another in the exceptions
    // deck as a fake diminutive.
    const byWord = new Map<string, Set<string>>();
    for (const card of all) {
      const key = card.german.toLocaleLowerCase('de-DE');
      byWord.set(key, (byWord.get(key) ?? new Set()).add(card.gender!));
    }
    const clashes = [...byWord.entries()].filter(([, arts]) => arts.size > 1);
    expect(clashes.map(([w, arts]) => `${w}: ${[...arts].join(' / ')}`)).toEqual([]);
  });

  it('backs every exception named on a rule card with a card of its own', () => {
    // The three rule decks name their exceptions in prose. Naming is not
    // teaching, so each named word must also exist as a real card somewhere.
    // Harvested from the rule cards by the regex below rather than hand-listed,
    // so adding an exception to a rule card without writing its card fails.
    const known = new Set(all.map((c) => c.german.toLocaleLowerCase('de-DE')));
    const ruleCards = [
      ...ARTICLES.flatMap((a) => decks[a].flashcards),
      ...exceptions.flashcards,
    ].filter(isRule);

    // Only the sample line, not the whole rule text: the prose legitimately
    // mentions plurals (die Museen), sources (die Magd) and derivations
    // (der Freund → die Freundschaft), none of which need a card. The sample
    // line is where exceptions actually get named.
    const missing: string[] = [];
    for (const card of ruleCards) {
      const line = card.example1?.english ?? '';
      for (const [, word] of line.matchAll(/\b(?:der|die|das)\s+([A-ZÄÖÜ][a-zäöüß]+)/g)) {
        if (!known.has(word.toLocaleLowerCase('de-DE'))) missing.push(`${card.id}: ${word}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('names an exception on every rule card that has one', () => {
    // The -ling card once claimed every -ling is "a person or a living thing"
    // while its own first word was der Frühling; the -ant card claimed "a
    // person" over a list holding der Elefant and der Diamant; and the -tel
    // card flatly asserted "-tel is das", which der Zettel disproves. A rule
    // card that stops at the rule teaches a false absolute, so every family
    // that HAS exceptions must name at least one where the learner will see it.
    const EXCEPTIONLESS = new Set([
      'ismus',  // der: no counter-example exists
      'zeug',   // das: likewise
      'verb',   // das: any infinitive, the one watertight rule in the set
      'heit', 'keit', 'schaft', 'taet', // die: all four are absolute
      'eur',    // der: reliable for the persons this family lists
      'lein',   // das: the -chen twin, equally absolute
      'in',     // die: scoped to female persons, so true by definition
    ]);
    const silent: string[] = [];
    for (const article of ARTICLES) {
      for (const card of decks[article].flashcards.filter(isRule)) {
        const fam = familyOf(card);
        if (EXCEPTIONLESS.has(fam)) continue;
        const names = /\b(?:der|die|das)\s+[A-ZÄÖÜ]/.test(card.example1?.english ?? '');
        if (!names) silent.push(`${article}/${fam}: has exceptions but names none`);
      }
    }
    expect(silent).toEqual([]);
  });
});
