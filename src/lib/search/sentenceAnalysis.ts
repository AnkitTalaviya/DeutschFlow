import { norm, stem, tokenize, STOPWORDS } from './germanStem';

/**
 * Type a German sentence into search and get back the grammar it uses and the
 * words in it you already have decks for.
 *
 * This is pattern spotting, not parsing. German marks most of its grammar on
 * the surface — a form of werden next to a Partizip II is passive, hätte is
 * Konjunktiv II — and that gets you a long way with no parser, no network and
 * no API cost. What it cannot do is resolve genuine ambiguity, so every finding
 * carries the text that triggered it and the UI shows that text. A learner who
 * can see *why* it said Perfekt can dismiss it when it is wrong; a bare label
 * they cannot check would be worse than saying nothing.
 *
 * Known and accepted limits:
 *   · "als" is both a conjunction and half of a comparison, and both fire.
 *   · A participle used as an adjective ("ein gekauftes Auto") reads as Perfekt.
 *   · wollte/sollte are left out of Konjunktiv II entirely: they collide with
 *     the Präteritum, and a wrong tense label is worse than a missing one.
 */

export interface GrammarFinding {
  /** Slug — also the i18n key under `sentence.grammar`. */
  id: string;
  /** The words that triggered it. Shown to the learner, never hidden. */
  evidence: string;
  /** Real grammar topic ids, easiest level first. */
  topicIds: string[];
}

export interface VocabFinding {
  /** The word as the sentence spells it. */
  surface: string;
  /** The headword as its deck spells it. */
  headword: string;
  article?: string;
  themes: string[];
  /** The match needed the lossy stem key rather than an exact hit. */
  approximate: boolean;
}

export interface DeckSuggestion {
  theme: string;
  score: number;
  /** Which words put it here — so the suggestion can be judged, not trusted. */
  matched: string[];
}

export interface SentenceAnalysis {
  grammar: GrammarFinding[];
  vocab: VocabFinding[];
  decks: DeckSuggestion[];
}

// ─── Building blocks ─────────────────────────────────────────────────────────

/**
 * Partizip II, in its four shapes.
 *
 * The first alternative is the one that matters most and was missing at first:
 * a separable verb puts the ge- *inside* the word, so angerufen, ausgefüllt,
 * eingekauft and aufgestanden do not begin with ge- at all. Without it
 * "Ich habe ihn gestern angerufen" produced no findings whatsoever, and
 * separable verbs are among the commonest verbs in the language.
 *
 * Then the ordinary ge-…-t/-en, an inseparable prefix plus -t/-en (verstanden,
 * erklärt) and -iert for borrowed verbs. The last two also match some
 * infinitives — bekommen is both — which is why the evidence is always shown.
 */
const PARTIZIP = /\b(?:(?:an|auf|aus|ab|ein|mit|vor|nach|zu|her|hin|um|über|unter|durch|weg|bei|los|fest|frei|zurück|zusammen|statt|teil|wieder|hoch|weiter|fort)ge[a-zäöüß]{2,}(?:t|en)|ge[a-zäöüß]{2,}(?:t|en)|(?:be|er|ver|zer|ent|emp|miss)[a-zäöüß]{3,}(?:t|en)|[a-zäöüß]{3,}iert)\b/i;

const HABEN_SEIN_PRESENT = /\b(?:habe|hast|hat|haben|habt|bin|bist|ist|sind|seid)\b/i;
const HABEN_SEIN_PAST = /\b(?:hatte|hattest|hatten|hattet|war|warst|waren|wart)\b/i;
const WERDEN = /\b(?:werde|wirst|wird|werden|werdet|wurde|wurdest|wurden|wurdet|worden)\b/i;
/** A bare infinitive parked at the end of the clause. */
const FINAL_INFINITIVE = /\b[a-zäöüß]{3,}en\b\s*[.!?]?\s*$/;

/** Global twin of PARTIZIP, so findPartizip can skip an impostor and continue. */
const PARTIZIP_ALL = new RegExp(PARTIZIP.source, 'gi');

/**
 * Words that satisfy the participle shape without being participles.
 *
 * angenehm is an+ge+nehm by etymology and a plain adjective today, so the
 * separable-participle branch matched it and reported "Er hat einen angenehmen
 * Charakter" as a perfect tense. Genuine participles used as adjectives
 * (ausgezeichnet, aufgeregt) are *not* listed: those really are participles,
 * and reading them as a perfect is the documented limit of pattern matching.
 */
const PARTIZIP_IMPOSTORS = /^angenehm/i;

function match(text: string, re: RegExp): string | null {
  const m = text.match(re);
  return m ? m[0].trim() : null;
}

/** The first genuine Partizip II, skipping the impostors. */
function findPartizip(text: string): string | null {
  for (const found of text.matchAll(PARTIZIP_ALL)) {
    if (!PARTIZIP_IMPOSTORS.test(found[0])) return found[0];
  }
  return null;
}

/** An auxiliary and a participle both present, reported as one piece of evidence. */
function pairWithPartizip(text: string, auxiliary: RegExp): string | null {
  const aux = match(text, auxiliary);
  const partizip = findPartizip(text);
  return aux && partizip ? `${aux} … ${partizip}` : null;
}

// ─── Rules ───────────────────────────────────────────────────────────────────

interface Rule {
  id: string;
  topicIds: string[];
  find: (s: string) => string | null;
  /** Ids this rule silences when it fires — the tenses all share a participle. */
  suppresses?: string[];
}

const RULES: Rule[] = [
  {
    id: 'passiv',
    topicIds: ['b1-passive-present-praeteritum', 'b1-passive-perfect', 'b2-passive-advanced'],
    find: (s) => pairWithPartizip(s, WERDEN),
    suppresses: ['perfekt', 'plusquamperfekt', 'futur1', 'praeteritum'],
  },
  {
    id: 'plusquamperfekt',
    topicIds: ['b1-plusquamperfekt-intro', 'b2-plusquamperfekt'],
    find: (s) => pairWithPartizip(s, HABEN_SEIN_PAST),
    suppresses: ['perfekt', 'praeteritum'],
  },
  {
    id: 'perfekt',
    topicIds: ['a1-perfekt-haben', 'a1-perfekt-sein', 'a2-perfekt-depth', 'b1-perfekt-vs-praeteritum'],
    find: (s) => pairWithPartizip(s, HABEN_SEIN_PRESENT),
  },
  {
    id: 'futur1',
    topicIds: ['a2-future-present-werden', 'b2-futur-vermutung'],
    /*
     * The werden form has to come *before* the closing infinitive, and cannot
     * be that infinitive. "Das Formular muss ausgefüllt werden." ends in
     * werden, which satisfied both halves of a naive pair() and reported a
     * passive sentence as future.
     */
    find: (s) => {
      if (findPartizip(s)) return null;
      const infinitive = match(s, FINAL_INFINITIVE);
      if (!infinitive) return null;
      const before = s.slice(0, s.lastIndexOf(infinitive));
      const auxiliary = match(before, WERDEN);
      return auxiliary ? `${auxiliary} … ${infinitive}` : null;
    },
  },
  {
    id: 'konjunktiv2',
    // wollte/sollte deliberately absent: they are Präteritum just as often.
    topicIds: ['b1-konjunktiv-ii-polite', 'b1-wuerde-infinitive-fixed-forms', 'b2-konjunktiv2-advanced'],
    find: (s) => match(s, /\b(?:hätte|hättest|hätten|hättet|wäre|wärst|wären|wärt|würde|würdest|würden|würdet|könnte|könntest|könnten|könntet|müsste|müsstest|müssten|dürfte|dürften|gäbe|käme|kämen|wüsste|ginge|bräuchte|hieße|ließe)\b/i),
  },
  {
    id: 'praeteritum',
    topicIds: ['a1-praeteritum-sein-haben', 'b1-regular-praeteritum', 'b1-irregular-praeteritum'],
    find: (s) => match(s, /\b(?:war|warst|waren|wart|hatte|hatten|ging|gingen|kam|kamen|sah|sahen|gab|gaben|fand|fanden|nahm|nahmen|stand|standen|blieb|blieben|sprach|schrieb|las|saß|lag|fuhr|trug|half|wusste|dachte|brachte|konnte|konnten|musste|mussten|wollte|wollten|sollte|sollten|durfte|mochte)\b/i),
  },
  {
    id: 'modalverb',
    topicIds: ['a1-modal-koennen', 'a1-modal-muessen', 'a2-modal-verbs-deeper', 'b1-modal-praeteritum'],
    find: (s) => match(s, /\b(?:muss|musst|müssen|müsst|kann|kannst|können|könnt|darf|darfst|dürfen|dürft|soll|sollst|sollen|sollt|will|willst|wollen|wollt|mag|magst|mögen|mögt|möchte|möchtest|möchten|möchtet)\b/i),
  },
  {
    id: 'relativsatz',
    topicIds: ['b1-relative-clauses-core', 'b1-relative-dative-plural', 'b2-relative-clauses-advanced'],
    find: (s) =>
      match(s, /,\s*(?:der|die|das|den|dem|deren|dessen|welche[rmns]?)\b/i)
      ?? match(s, /,\s*(?:mit|in|auf|für|von|bei|zu|an|über|durch|gegen)\s+(?:dem|der|den|denen|das|die)\b/i),
  },
  {
    id: 'nebensatz',
    topicIds: ['b1-subordinate-modal-perfect-order', 'b2-subordinate-clause-types'],
    find: (s) => match(s, /\b(?:weil|dass|wenn|obwohl|damit|während|bevor|nachdem|falls|sobald|solange|seitdem|sodass|indem)\b/i),
  },
  {
    id: 'umzu',
    topicIds: ['a2-um-zu', 'b1-ohne-statt-um-zu', 'b1-damit-vs-umzu-advanced'],
    find: (s) => match(s, /\b(?:um|ohne|statt|anstatt)\b[^,.;!?]*?\bzu\s+[a-zäöüß]{3,}en\b/i),
    suppresses: ['zuinfinitiv'],
  },
  {
    id: 'zuinfinitiv',
    // "zu Hause" must not count, so the word after zu has to be lower case.
    topicIds: ['a2-zu-infinitive-common', 'b1-zu-infinitive-expanded'],
    find: (s) => match(s, /\bzu\s+[a-zäöüß]{3,}en\b/),
  },
  {
    id: 'trennbar',
    topicIds: ['a1-separable-verbs', 'a2-separable-verbs-present-perfekt', 'b1-verb-prefixes-system'],
    find: (s) => match(s, /\b(?:an|auf|ab|aus|ein|mit|vor|nach|her|hin|zurück|zusammen|weg|los|fest|teil|wieder)\s*[.!?]\s*$/i),
  },
  {
    id: 'reflexiv',
    topicIds: ['a2-reflexive-verbs-core', 'a2-reflexive-pronouns-cases', 'b1-reflexive-verbs-with-prepositions'],
    find: (s) => match(s, /\bsich\b/i),
  },
  {
    id: 'komparativ',
    topicIds: ['a2-comparative-superlative-irregular', 'b1-adjective-comparison-review'],
    find: (s) => match(s, /\b[a-zäöüß]{3,}er\s+als\b/i) ?? match(s, /\bam\s+[a-zäöüß]{3,}sten\b/i),
  },
  {
    id: 'genitiv',
    topicIds: ['b1-genitive-intro-articles', 'b1-genitive-names-possession', 'b2-genitiv-kasus'],
    find: (s) => match(s, /\b(?:des|eines|meines|deines|seines|ihres|unseres|eures)\s+[A-Za-zÄÖÜäöüß]+(?:s|es)\b/),
  },
  {
    id: 'praepGenitiv',
    topicIds: ['b2-prepositions-advanced', 'b2-genitiv-kasus', 'c1-advanced-prepositions'],
    find: (s) => match(s, /\b(?:wegen|trotz|während|statt|anstatt|innerhalb|außerhalb|aufgrund|mittels|seitens)\b/i),
  },
  {
    id: 'praepDativ',
    topicIds: ['a1-prepositions-dative', 'a2-dative-prepositions', 'a2-fixed-case-prepositions'],
    find: (s) => match(s, /\b(?:mit|bei|seit|von|aus|gegenüber|außer|beim|vom|zum|zur)\b/i),
  },
  {
    id: 'praepAkkusativ',
    topicIds: ['a1-prepositions-accusative', 'a2-accusative-prepositions', 'a2-fixed-case-prepositions'],
    find: (s) => match(s, /\b(?:für|ohne|gegen|durch|fürs|ums|durchs)\b/i),
  },
  {
    id: 'wechselpraeposition',
    topicIds: ['a1-two-way-prepositions', 'a2-two-way-prepositions-depth', 'a2-two-way-preposition-set'],
    find: (s) => match(s, /\b(?:in|an|auf|über|unter|vor|hinter|neben|zwischen|im|ins|am|ans|aufs|übers|unterm|vorm)\b/i),
  },
  {
    id: 'adjektivendung',
    topicIds: ['a1-adjective-attributive', 'a2-adjective-endings-definite', 'b1-adjective-endings-all-patterns'],
    find: (s) =>
      match(s, /\b(?:der|die|das|den|dem|ein|eine|einen|einem|einer|meine?[nmrs]?|keine?[nmrs]?)\s+[a-zäöüß]{3,}(?:e|en|er|es|em)\s+[A-ZÄÖÜ][a-zäöüß]+/),
  },
  {
    id: 'negation',
    topicIds: ['a1-nicht-negation', 'a1-kein-negation', 'b2-negation-advanced'],
    find: (s) => match(s, /\b(?:nicht|keine?[nmrs]?)\b/i),
  },
  {
    id: 'indirekterede',
    topicIds: ['b2-reported-speech', 'c1-konjunktiv-i-advanced'],
    find: (s) => match(s, /\b(?:sei|seien)\b/i),
  },
];

/**
 * Verb + fixed preposition. Detected as co-occurrence rather than by position,
 * because the two halves can sit far apart — "Ich warte seit einer Stunde auf
 * den Bus". Worth its own rule: the pairing has to be learned, never derived.
 */
const REKTION: [RegExp, RegExp, string][] = [
  [/\bwart\w*\b/i, /\bauf\b/i, 'warten auf'],
  [/\bdenk\w*\b/i, /\ban\b/i, 'denken an'],
  [/\bfreu\w*\b/i, /\b(?:auf|über)\b/i, 'sich freuen auf/über'],
  [/\bkümmer\w*\b/i, /\bum\b/i, 'sich kümmern um'],
  [/\bgehör\w*\b/i, /\bzu\b/i, 'gehören zu'],
  [/\bhoff\w*\b/i, /\bauf\b/i, 'hoffen auf'],
  [/\binteressier\w*\b/i, /\bfür\b/i, 'sich interessieren für'],
  [/\babhäng\w*|\bhängt\b/i, /\bvon\b/i, 'abhängen von'],
  [/\bteilnehm\w*|\bnimmt teil\b/i, /\ban\b/i, 'teilnehmen an'],
  [/\berinner\w*\b/i, /\ban\b/i, 'sich erinnern an'],
  [/\bbesteh\w*|\bbesteht\b/i, /\baus\b/i, 'bestehen aus'],
  [/\bacht\w*\b/i, /\bauf\b/i, 'achten auf'],
  [/\bbewerb\w*\b/i, /\bum\b/i, 'sich bewerben um'],
  [/\bbeschäftig\w*\b/i, /\bmit\b/i, 'sich beschäftigen mit'],
  [/\bbitt\w*\b/i, /\bum\b/i, 'bitten um'],
  [/\bdank\w*\b/i, /\bfür\b/i, 'danken für'],
  [/\bträum\w*\b/i, /\bvon\b/i, 'träumen von'],
  [/\bsorg\w*\b/i, /\bfür\b/i, 'sorgen für'],
  [/\bärger\w*\b/i, /\büber\b/i, 'sich ärgern über'],
  [/\bgewöhn\w*\b/i, /\ban\b/i, 'sich gewöhnen an'],
  [/\bglaub\w*\b/i, /\ban\b/i, 'glauben an'],
  [/\bvereinbar\w*\b/i, /\bmit\b/i, 'etwas vereinbaren mit'],
];

// ─── Public API ──────────────────────────────────────────────────────────────

/**
 * Worth analysing at all. Four words is the floor: below that a query is a
 * lookup ("Dativ Präpositionen"), not a sentence, and the ordinary search
 * already answers it well.
 */
export function looksLikeSentence(query: string): boolean {
  return tokenize(query).length >= 4;
}

/**
 * Bounds for a pasted wall of text. This is a sentence tool: 600 characters is
 * roughly ninety words, far more than any one sentence, and without the cap a
 * pasted article ran twenty-three regexes over nine thousand characters on
 * every keystroke and rendered forty-five vocabulary chips in a single row.
 */
const MAX_INPUT = 600;
const MAX_VOCAB = 20;

/** Grammar only. Synchronous and free — no index, no network. */
export function detectGrammar(sentence: string): GrammarFinding[] {
  const found: GrammarFinding[] = [];
  const silenced = new Set<string>();

  for (const rule of RULES) {
    const evidence = rule.find(sentence);
    if (!evidence) continue;
    found.push({ id: rule.id, evidence, topicIds: rule.topicIds });
    rule.suppresses?.forEach((id) => silenced.add(id));
  }

  for (const [verb, prep, label] of REKTION) {
    if (verb.test(sentence) && prep.test(sentence)) {
      found.push({
        id: 'rektion',
        evidence: label,
        topicIds: ['a2-verbs-with-prepositions', 'b1-verbs-with-prepositions-depth'],
      });
      break; // one is the teaching point; a list of near-misses is noise
    }
  }

  return found.filter((f) => !silenced.has(f.id));
}

let indexPromise: Promise<typeof import('../../data/search/wordIndex.generated')> | null = null;

/** 78 KB gzipped, so it is fetched only once a sentence is actually analysed. */
function loadWordIndex() {
  indexPromise ??= import('../../data/search/wordIndex.generated');
  return indexPromise;
}

export async function analyseSentence(input: string): Promise<SentenceAnalysis> {
  const sentence = input.slice(0, MAX_INPUT);
  const grammar = detectGrammar(sentence);
  const { EXACT_INDEX, STEM_INDEX, DECK_THEMES, DECK_SIZES, DECK_PATTERN } = await loadWordIndex();

  const vocab: VocabFinding[] = [];
  const seen = new Set<string>();
  const deckScores = new Map<number, { score: number; matched: string[] }>();
  const deckCount = DECK_THEMES.length;

  for (const token of tokenize(sentence)) {
    if (STOPWORDS.has(token.toLowerCase())) continue;

    /*
     * Exact first, and only then the lossy stem. Sharing one namespace used to
     * let "Seite" (stem: seit) answer a search for the preposition seit, and
     * "buchen" (stem: buch) shadow the noun Buch.
     *
     * The third step catches the mirror case: the sentence carries the
     * inflected form (Regens) while the deck holds the base one (Regen), whose
     * stem equals its exact key and so is not stored twice.
     */
    const exact = EXACT_INDEX[norm(token)];
    const key = stem(token);
    const entry = exact ?? STEM_INDEX[key] ?? EXACT_INDEX[key];
    if (!entry) continue;
    if (seen.has(entry.w)) continue;
    seen.add(entry.w);

    // Deck scoring still sees every word — only the visible list is capped.
    if (vocab.length < MAX_VOCAB) vocab.push({
      surface: token,
      headword: entry.w,
      article: entry.g || undefined,
      themes: entry.d.map((i) => DECK_THEMES[i]),
      approximate: !exact,
    });

    // A word sitting in 40 decks says nothing about which deck to study, so
    // rarity is the whole signal. Dividing by deck size stops a 449-card
    // general deck from winning simply by containing everything.
    if (entry.d.length > deckCount * 0.35) continue;
    const idf = Math.log(deckCount / entry.d.length);
    for (const di of entry.d) {
      // Pattern decks stay in `vocab` — knowing a word appears in Endungen is
      // useful — but they must not be *suggested* as a topical deck. Regen and
      // Supermarkt appear there as illustrations of a rule, not as a subject.
      if (DECK_PATTERN[di]) continue;
      const row = deckScores.get(di) ?? { score: 0, matched: [] };
      row.score += idf / Math.log(DECK_SIZES[di] + 10);
      row.matched.push(entry.w);
      deckScores.set(di, row);
    }
  }

  const decks: DeckSuggestion[] = [...deckScores.entries()]
    .map(([di, row]) => ({ theme: DECK_THEMES[di], score: row.score, matched: row.matched }))
    .sort((a, b) => b.score - a.score || a.theme.localeCompare(b.theme))
    .slice(0, 4);

  return { grammar, vocab, decks };
}
