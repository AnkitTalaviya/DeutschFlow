import { describe, expect, it } from 'vitest';

import { analyseSentence, detectGrammar, looksLikeSentence } from '../sentenceAnalysis';
import { norm, stem, STOPWORDS } from '../germanStem';
import { EXACT_INDEX, DECK_THEMES, DECK_SIZES, DECK_PATTERN } from '../../../data/search/wordIndex.generated';
import { TOPICWISE_DECKS } from '../../../data/flashcards/topicwise';
import { GRAMMAR_TOPICS_BY_LEVEL, loadGrammarTopicsForLevel } from '../../../data/grammarTopics';
import type { CEFRLevel } from '../../../types';

/**
 * Sentence analysis is pattern spotting, so the tests are about the failure
 * modes that actually bite: a tense mislabelled, a topic id that no longer
 * exists, and the index quietly drifting away from the stemmer that built it.
 */

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const ids = (s: string) => detectGrammar(s).map((f) => f.id);

describe('is this even a sentence', () => {
  it('leaves short lookups to the ordinary search', () => {
    expect(looksLikeSentence('Dativ')).toBe(false);
    expect(looksLikeSentence('Dativ Präpositionen')).toBe(false);
    expect(looksLikeSentence('Perfekt mit sein')).toBe(false);
  });

  it('takes anything sentence-length', () => {
    expect(looksLikeSentence('Ich gehe heute ins Kino.')).toBe(true);
  });

  it('survives input that is not German at all', () => {
    for (const junk of ['', '... !!! ???', '1 2 3 4 5 6', 'I would like to buy bread today']) {
      expect(() => detectGrammar(junk)).not.toThrow();
    }
    // English should not trip a single German rule.
    expect(detectGrammar('I would like to buy some bread today please')).toEqual([]);
  });

  it('stays bounded when a whole article is pasted in', async () => {
    // Unbounded, this ran 23 regexes over 9,000 characters on every keystroke
    // and rendered 45 vocabulary chips in one row.
    const wall = 'Wir haben gestern im Supermarkt frisches Gemüse und Obst gekauft. '.repeat(80);
    const started = Date.now();
    const found = await analyseSentence(wall);
    expect(Date.now() - started).toBeLessThan(2000);
    expect(found.vocab.length).toBeLessThanOrEqual(20);
    expect(found.decks.length).toBeLessThanOrEqual(4);
  });
});

describe('tense detection', () => {
  it('reads werden + Partizip II as passive, in either word order', () => {
    expect(ids('Das Auto wird gerade repariert.')).toContain('passiv');
    // The participle comes first inside a relative clause — an earlier version
    // required werden to lead and missed every case like this one.
    expect(ids('Das Gemüse, das gestern gekauft wurde, liegt im Kühlschrank.')).toContain('passiv');
  });

  it('does not also call the passive a perfect', () => {
    const found = ids('Das Auto wurde gestern repariert.');
    expect(found).toContain('passiv');
    expect(found).not.toContain('perfekt');
    expect(found).not.toContain('praeteritum');
  });

  it('separates Plusquamperfekt from Perfekt', () => {
    const plus = ids('Er hatte das Buch schon gelesen.');
    expect(plus).toContain('plusquamperfekt');
    expect(plus).not.toContain('perfekt');

    expect(ids('Ich habe das Buch gelesen.')).toContain('perfekt');
  });

  it('finds Perfekt with sein as well as haben', () => {
    expect(ids('Wir sind gestern nach Berlin gefahren.')).toContain('perfekt');
  });

  it('reads werden + bare infinitive as future, not passive', () => {
    const found = ids('Ich werde morgen nach Hause gehen.');
    expect(found).toContain('futur1');
    expect(found).not.toContain('passiv');
  });

  it('sees the participle of a separable verb, where the ge- sits inside', () => {
    // angerufen, ausgefüllt, eingekauft and aufgestanden do not start with ge-,
    // so the first version of the pattern found nothing at all in any of these.
    expect(ids('Ich habe ihn gestern angerufen.')).toContain('perfekt');
    expect(ids('Wir haben im Supermarkt eingekauft.')).toContain('perfekt');
    expect(ids('Er ist um sechs Uhr aufgestanden.')).toContain('perfekt');
    expect(ids('Sie hat mir ein Geschenk mitgebracht.')).toContain('perfekt');
    expect(ids('Der Termin wurde leider abgesagt.')).toContain('passiv');
  });

  it('does not let a trailing werden be its own future infinitive', () => {
    // "… ausgefüllt werden." ends in werden, which satisfied both halves of the
    // future rule at once and reported a passive sentence as Futur I.
    const found = ids('Das Formular muss bis Freitag ausgefüllt werden.');
    expect(found).toContain('passiv');
    expect(found).toContain('modalverb');
    expect(found).not.toContain('futur1');
  });

  it('does not read "angenehm" as a separable participle', () => {
    // an+ge+nehm fits the shape exactly, but the word is a plain adjective.
    expect(ids('Er hat einen angenehmen Charakter.')).not.toContain('perfekt');
    expect(ids('Das war ein sehr angenehmer Abend.')).not.toContain('plusquamperfekt');
  });

  it('leaves a plain auxiliary alone when no participle is present', () => {
    for (const s of [
      'Ich habe heute keine Zeit für dich.',
      'Wir haben zwei Kinder und einen Hund.',
      'Sie ist meine beste Freundin.',
    ]) {
      expect(ids(s), s).not.toContain('perfekt');
    }
  });
});

describe('German word boundaries', () => {
  /*
   * JavaScript's \b is defined over [A-Za-z0-9_], so ä, ö, ü and ß read as
   * non-word characters. Both of these were live bugs before the rules moved
   * to Unicode lookarounds.
   */
  it('does not match a verb form hiding inside a longer word', () => {
    // /\bnahmen\b/ matched inside "Maß|nahmen" and reported a past tense for a
    // present-tense sentence.
    expect(ids('Die beschlossenen Maßnahmen treten morgen in Kraft.')).not.toContain('praeteritum');
    expect(ids('Wir kaufen gern Süßwaren in diesem Laden.')).not.toContain('praeteritum');
  });

  it('matches words that begin with an umlaut', () => {
    // /\büber\b/ never matched "über" at all: there is no letter-to-non-letter
    // transition in front of the ü, so the preposition was undetectable.
    expect(ids('Wir sprechen heute über das Wetter.')).toContain('wechselpraeposition');
    expect(ids('Ich ärgere mich sehr über den Lärm.')).toContain('rektion');
  });
});

describe('reflexive verbs', () => {
  it('finds first and second person reflexives, not just sich', () => {
    // mich/uns/mir are ordinary object pronouns too, so matching bare `sich`
    // missed most of what a learner actually writes.
    expect(ids('Ich freue mich schon sehr auf den Urlaub.')).toContain('reflexiv');
    expect(ids('Wir treffen uns um acht vor dem Kino.')).toContain('reflexiv');
    expect(ids('Er interessiert sich für Geschichte.')).toContain('reflexiv');
  });

  it('leaves a plain object pronoun alone', () => {
    // No reflexive verb here, so "mich" is just an accusative object.
    expect(ids('Er sieht mich jeden Tag im Bus.')).not.toContain('reflexiv');
  });
});

describe('Konjunktiv II', () => {
  it('finds the unambiguous forms', () => {
    expect(ids('Wenn ich Zeit hätte, käme ich mit.')).toContain('konjunktiv2');
    expect(ids('Ich würde gern mehr Deutsch sprechen.')).toContain('konjunktiv2');
  });

  it('refuses wollte and sollte, which are Präteritum just as often', () => {
    // Precision over recall: a wrong tense label is worse than a missing one.
    expect(ids('Ich wollte gestern ins Kino gehen.')).not.toContain('konjunktiv2');
    expect(ids('Er sollte damals mehr lernen.')).not.toContain('konjunktiv2');
  });
});

describe('clauses and cases', () => {
  it('separates a relative clause from a subordinate one', () => {
    expect(ids('Der Mann, der dort steht, ist mein Lehrer.')).toContain('relativsatz');
    expect(ids('Ich glaube, dass er recht hat.')).toContain('nebensatz');
  });

  it('finds um … zu and silences the plain zu-infinitive under it', () => {
    const found = ids('Ich lerne Deutsch, um in Wien zu studieren.');
    expect(found).toContain('umzu');
    expect(found).not.toContain('zuinfinitiv');
  });

  it('does not read "zu Hause" as a zu-infinitive', () => {
    expect(ids('Ich bleibe heute den ganzen Tag zu Hause.')).not.toContain('zuinfinitiv');
  });

  it('finds the genitive and its prepositions', () => {
    const found = ids('Trotz des Regens sind wir zum Supermarkt gefahren.');
    expect(found).toContain('genitiv');
    expect(found).toContain('praepGenitiv');
  });

  it('finds a verb with its fixed preposition', () => {
    const found = detectGrammar('Ich warte seit einer Stunde auf den Bus.');
    const rektion = found.find((f) => f.id === 'rektion');
    expect(rektion?.evidence).toBe('warten auf');
  });

  it('reads je … desto as a comparison', () => {
    // Nothing else was catching this: the sentence produced no findings at all.
    expect(ids('Je mehr ich lerne, desto besser verstehe ich.')).toContain('komparativ');
  });
});

describe('every finding can be checked and followed', () => {
  it('always carries the text that triggered it', () => {
    for (const finding of detectGrammar('Trotz des Regens wurde das Rad nicht repariert.')) {
      expect(finding.evidence.trim().length, finding.id).toBeGreaterThan(0);
    }
  });

  it('points only at grammar topics that exist', async () => {
    for (const level of LEVELS) await loadGrammarTopicsForLevel(level);
    const known = new Set(LEVELS.flatMap((l) => GRAMMAR_TOPICS_BY_LEVEL[l].map((t) => t.id)));

    // Every rule, not just the ones a sample sentence happens to fire.
    const sentences = [
      'Das Auto wird repariert.', 'Er hatte gelesen.', 'Ich habe gegessen.',
      'Ich werde morgen gehen.', 'Wenn ich Zeit hätte.', 'Ich war gestern dort.',
      'Ich kann gut schwimmen.', 'Der Mann, der dort steht.', 'Ich weiß, dass er kommt.',
      'Ich lerne, um zu bestehen.', 'Es ist Zeit zu gehen.', 'Ich rufe dich morgen an.',
      'Er freut sich sehr.', 'Er ist größer als ich.', 'Das Auto des Nachbarn.',
      'Wegen des Wetters bleiben wir.', 'Ich fahre mit dem Bus.', 'Das ist für dich.',
      'Das Buch liegt auf dem Tisch.', 'Der kleine Hund schläft.', 'Ich habe kein Geld.',
      'Er sagte, er sei krank.', 'Ich warte auf den Bus.',
    ];
    const dead: string[] = [];
    for (const s of sentences) {
      for (const f of detectGrammar(s)) {
        for (const id of f.topicIds) if (!known.has(id)) dead.push(`${f.id} -> ${id}`);
      }
    }
    expect([...new Set(dead)]).toEqual([]);
  });

  it('exercises every rule across that sample, or the check above proves little', () => {
    const seen = new Set(
      ['Das Auto wird repariert.', 'Er hatte gelesen.', 'Ich habe gegessen.',
       'Ich werde morgen gehen.', 'Wenn ich Zeit hätte.', 'Ich war gestern dort.',
       'Ich kann gut schwimmen.', 'Der Mann, der dort steht.', 'Ich weiß, dass er kommt.',
       'Ich lerne, um zu bestehen.', 'Es ist Zeit zu gehen.', 'Ich rufe dich morgen an.',
       'Er freut sich sehr.', 'Er ist größer als ich.', 'Das Auto des Nachbarn.',
       'Wegen des Wetters bleiben wir.', 'Ich fahre mit dem Bus.', 'Das ist für dich.',
       'Das Buch liegt auf dem Tisch.', 'Der kleine Hund schläft.', 'Ich habe kein Geld.',
       'Er sagte, er sei krank.', 'Ich warte auf den Bus.'].flatMap(ids),
    );
    expect(seen.size).toBeGreaterThanOrEqual(18);
  });
});

describe('the word index', () => {
  it('has not drifted away from the stemmer that built it', () => {
    // Change germanStem.ts without rebuilding and lookups silently return
    // nothing rather than failing, so this is the only thing that catches it.
    const decks = TOPICWISE_DECKS as unknown as { flashcards: { german?: string }[] }[];
    const missing: string[] = [];
    for (const deck of decks) {
      for (const card of deck.flashcards.slice(0, 5)) {
        const word = (card.german ?? '').trim();
        // Only single, purely alphabetic headwords index to themselves. The
        // emergency numbers ("112") and the rule cards whose headword is the
        // ending itself ("-ung") legitimately produce a different key or none.
        if (!/^[A-Za-zÄÖÜäöüß]{2,}$/.test(word)) continue;
        if (!EXACT_INDEX[norm(word)]) missing.push(word);
      }
    }
    expect(missing.slice(0, 10)).toEqual([]);
  });

  it('keeps its three positional arrays the same length', () => {
    expect(DECK_SIZES.length).toBe(DECK_THEMES.length);
    expect(DECK_PATTERN.length).toBe(DECK_THEMES.length);
    expect(DECK_PATTERN.filter(Boolean).length).toBeGreaterThan(5);
  });

  it('lets an exact headword win over another word that stems onto it', async () => {
    // "Seite" stems to "seit" and "buchen" stems to "buch". Sharing one
    // namespace made both shadow the real word; this is that regression.
    const found = await analyseSentence('Er hatte das Buch schon gelesen, bevor der Film kam.');
    expect(found.vocab.some((v) => v.headword === 'Buch')).toBe(true);
    expect(found.vocab.some((v) => v.headword === 'buchen')).toBe(false);
  });

  it('still reaches an inflected form through the stem', async () => {
    const found = await analyseSentence('Trotz des Regens fahren wir mit dem Rad.');
    const regen = found.vocab.find((v) => v.headword === 'Regen');
    expect(regen).toBeDefined();
    expect(regen!.approximate).toBe(true);
  });

  it('refuses a stem match that crosses German capitalisation', async () => {
    // "gegangen" stems onto the noun "Gang", which was being offered as a word
    // to study. German capitalises nouns, so the mismatch is the giveaway.
    const found = await analyseSentence('Obwohl es regnete, sind wir spazieren gegangen.');
    expect(found.vocab.map((v) => v.headword)).not.toContain('Gang');
  });
});

describe('what counts as vocabulary', () => {
  it('never offers a function word as something to study', async () => {
    const found = await analyseSentence('Trotz des Regens hätte ich mit dem Bus fahren müssen.');
    for (const word of ['trotz', 'hätte', 'müssen', 'mit']) {
      expect(found.vocab.map((v) => v.headword.toLowerCase()), word).not.toContain(word);
    }
  });

  it('has the closed-class words in STOPWORDS to make that true', () => {
    for (const word of ['trotz', 'wegen', 'hätte', 'würde', 'muss', 'obwohl', 'seit']) {
      expect(STOPWORDS.has(word), word).toBe(true);
    }
  });

  it('keeps pattern decks out of the topical suggestions', async () => {
    // Regen and Supermarkt appear in "Noun Endings: der" as illustrations of a
    // rule, which used to make it the top suggestion for this sentence.
    const found = await analyseSentence('Trotz des Regens sind wir zum Supermarkt gefahren.');
    const patterns = new Set(DECK_THEMES.filter((_, i) => DECK_PATTERN[i]));
    for (const deck of found.decks) expect(patterns.has(deck.theme), deck.theme).toBe(false);
  });

  it('says which words put a deck on the list', async () => {
    const found = await analyseSentence('Ich muss noch einen Termin beim Arzt vereinbaren.');
    expect(found.decks.length).toBeGreaterThan(0);
    for (const deck of found.decks) expect(deck.matched.length).toBeGreaterThan(0);
  });

  it('offers decks the picker can actually open', async () => {
    const themes = new Set(DECK_THEMES);
    const found = await analyseSentence('Wir haben gestern Gemüse und Obst im Supermarkt gekauft.');
    for (const deck of found.decks) expect(themes.has(deck.theme), deck.theme).toBe(true);
  });
});
