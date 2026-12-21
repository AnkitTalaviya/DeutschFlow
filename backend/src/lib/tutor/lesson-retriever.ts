/**
 * Finds the grammar lessons that answer a question.
 *
 * BM25 in memory rather than embeddings, for three reasons that all point the same way:
 *
 *   1. COST. Embeddings need a paid model on every query and somewhere to keep the
 *      vectors. This needs neither, and the project's AI budget is $12 a month.
 *   2. FIT. People ask about grammar by name — "Dativ", "weil", "two-way prepositions".
 *      Matching the actual word is what they want; a vector search for "Dativ" happily
 *      returns Akkusativ, because the two appear in identical contexts.
 *   3. SIZE. 274 lessons score in about a millisecond.
 *
 * What plain BM25 gets wrong here is language. A1/A2 lessons are written in English and
 * B1+ in German, so "dative" and "Dativ" are one concept spelled two ways, and learners
 * type "fuer" or "für" depending on their keyboard. normalise() and CONCEPT_WORDS fix
 * exactly those two things.
 */

import { BaseRetriever, type BaseRetrieverInput } from '@langchain/core/retrievers';
import { Document } from '@langchain/core/documents';

import { TUTOR_LESSONS } from '../../content/tutor/lessons.generated.js';
import type { CefrLevel, TutorLesson } from './types.js';

const LEVEL_ORDER: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

// Standard BM25 parameters. B is a little below the usual 0.75 because the lessons are
// deliberately capped to similar lengths, so length says less than it normally would.
const K1 = 1.4;
const B  = 0.6;

/** How much a match in each field counts. A lesson's title is what it is about. */
const FIELD_WEIGHT = { title: 6, category: 2, summary: 2, rule: 2, body: 1 } as const;

/**
 * One concept, every word a learner or a lesson uses for it. The first is the canonical
 * token all the others are rewritten to, on both sides of the comparison.
 */
const CONCEPT_WORDS: string[][] = [
  ['dativ', 'dative'],
  ['akkusativ', 'accusative'],
  ['genitiv', 'genitive'],
  ['nominativ', 'nominative'],
  ['praeposition', 'praepositionen', 'preposition', 'prepositions'],
  ['artikel', 'article', 'articles'],
  ['genus', 'gender', 'genders', 'geschlecht'],
  ['adjektivendung', 'adjektivdeklination'],
  ['adjektiv', 'adjektive', 'adjective', 'adjectives'],
  ['endung', 'endungen', 'ending', 'endings'],
  ['modalverb', 'modalverben', 'modal', 'modals'],
  ['trennbar', 'trennbare', 'trennbaren', 'separable'],
  ['reflexiv', 'reflexive', 'reflexiven', 'reflexivverben'],
  ['perfekt', 'perfect'],
  ['praeteritum', 'preterite', 'imperfekt'],
  ['plusquamperfekt', 'pluperfect'],
  ['futur', 'future'],
  ['passiv', 'passive', 'vorgangspassiv'],
  ['konjunktiv', 'subjunctive'],
  ['imperativ', 'imperative', 'command', 'commands'],
  ['relativsatz', 'relativsaetze', 'relative'],
  ['nebensatz', 'nebensaetze', 'subordinate', 'subclause'],
  ['wortstellung', 'satzstellung', 'verbstellung', 'satzbau'],
  ['pronomen', 'pronoun', 'pronouns'],
  ['konjunktion', 'konjunktionen', 'conjunction', 'conjunctions', 'konnektor', 'konnektoren'],
  ['komparativ', 'comparative', 'comparison', 'steigerung'],
  ['negation', 'verneinung', 'negative'],
  ['konjugation', 'conjugation', 'conjugate'],
  ['partizip', 'partizipien', 'participle', 'participles'],
  ['infinitiv', 'infinitive', 'infinitives'],
];

const CANONICAL = new Map(
  CONCEPT_WORDS.flatMap(([canonical, ...rest]) => [canonical, ...rest].map((w) => [w, canonical] as const)),
);

/**
 * Words that carry no topic. German function words that ARE grammar topics — weil, dass,
 * mit, nicht, kein, der/die/das, zu, um — are deliberately missing from this list: a
 * learner who types only "weil oder denn" has asked a precise question.
 */
const STOPWORDS = new Set((
  'the a an is are was were be been do does did how what when where why which who i you he she it we they my your ' +
  'me to of in on at for and or but with from this that these those can could would should will explain about help ' +
  'please tell give use used using get getting got keep difference between learn practice understand mean means ' +
  'wrong right mistake mistakes always never again really more some any not much many correct correctly need want know ' +
  'ich du er sie es wir ihr ist sind war bin mir mich dir dich mein dein und oder wie was wann wo wer ' +
  'erklaer erklaere erklaeren bitte hilfe benutze benutzt man unterschied zwischen lernen ueben verstehe bedeutet'
).split(/\s+/));

/**
 * Names that are one compound in German and a phrase in English. Token-by-token
 * matching cannot join these up, so the phrase is rewritten to the compound first.
 */
const PHRASES: Array<[RegExp, string]> = [
  [/two[- ]way(?: prepositions?)?/g, 'wechselpraeposition praeposition'],
  [/wechselpraepositionen?/g,        'wechselpraeposition praeposition'],
  [/adjective endings?/g,            'adjektivendung adjektiv endung'],
  [/adjektivendungen?/g,             'adjektivendung adjektiv endung'],
  [/word order/g,                    'wortstellung'],
  [/simple past/g,                   'praeteritum'],
  [/relative clauses?/g,             'relativsatz'],
  [/subordinate clauses?/g,          'nebensatz'],
];

/** Lower-cases and spells umlauts out, so für, fuer and FÜR are one token. */
export function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export function tokenise(text: string): string[] {
  const rewritten = PHRASES.reduce((t, [pattern, to]) => t.replace(pattern, to), normalise(text));
  return (rewritten.match(/[a-z0-9]+/g) ?? [])
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map((w) => CANONICAL.get(w) ?? w);
}

interface IndexedLesson {
  lesson: TutorLesson;
  /** Weighted term frequency across every field. */
  terms:  Map<string, number>;
  length: number;
}

function indexLesson(lesson: TutorLesson): IndexedLesson {
  const terms = new Map<string, number>();
  let length = 0;

  const add = (text: string, weight: number) => {
    for (const term of tokenise(text)) {
      terms.set(term, (terms.get(term) ?? 0) + weight);
      length += weight;
    }
  };

  // The id is a hand-written English slug ("b1-relativsaetze-dativ", "a1-dative-intro"),
  // so it names the topic as reliably as the title does.
  add(`${lesson.title} ${lesson.id.replace(/-/g, ' ')}`, FIELD_WEIGHT.title);
  add(lesson.category, FIELD_WEIGHT.category);
  add(lesson.summary,  FIELD_WEIGHT.summary);
  add(lesson.rule,     FIELD_WEIGHT.rule);
  add([...lesson.detail, ...lesson.patterns, ...lesson.comparisons].join(' '), FIELD_WEIGHT.body);

  return { lesson, terms, length };
}

export interface LessonRetrieverInput extends BaseRetrieverInput {
  /** Lessons near this level rank higher. Lessons far from it are still findable. */
  level?:   CefrLevel;
  k?:       number;
  /** Test seam; production always searches the generated library. */
  lessons?: TutorLesson[];
}

export class LessonRetriever extends BaseRetriever {
  lc_namespace = ['deutschflow', 'tutor'];

  private readonly level?: CefrLevel;
  private readonly k: number;
  private readonly index: IndexedLesson[];
  private readonly documentFrequency: Map<string, number>;
  private readonly averageLength: number;

  constructor(input: LessonRetrieverInput = {}) {
    super(input);
    this.level = input.level;
    this.k     = input.k ?? 5;

    const shared = input.lessons ? buildIndex(input.lessons) : libraryIndex();
    this.index             = shared.index;
    this.documentFrequency = shared.documentFrequency;
    this.averageLength     = shared.averageLength;
  }

  async _getRelevantDocuments(query: string): Promise<Document[]> {
    return this.search(query).map(({ lesson, score }) => new Document({
      id:          lesson.id,
      pageContent: `${lesson.title}\n${lesson.summary}\n${lesson.rule}`,
      metadata:    { id: lesson.id, level: lesson.level, title: lesson.title, score },
    }));
  }

  search(query: string): Array<{ lesson: TutorLesson; score: number }> {
    const terms = [...new Set(tokenise(query))];
    if (terms.length === 0) return [];

    return this.index
      .map((entry) => ({ lesson: entry.lesson, score: this.score(entry, terms) * this.levelFactor(entry.lesson.level) }))
      .filter((hit) => hit.score > 0)
      .sort((a, b) => b.score - a.score || a.lesson.id.localeCompare(b.lesson.id))
      .slice(0, this.k);
  }

  private score(entry: IndexedLesson, terms: string[]): number {
    let total = 0;
    for (const term of terms) {
      const tf = entry.terms.get(term);
      if (!tf) continue;
      const df  = this.documentFrequency.get(term) ?? 0;
      const idf = Math.log(1 + (this.index.length - df + 0.5) / (df + 0.5));
      total += idf * (tf * (K1 + 1)) / (tf + K1 * (1 - B + B * entry.length / this.averageLength));
    }
    return total;
  }

  /** 1 at the learner's level, falling 12% per level away — a nudge, never a filter. */
  private levelFactor(level: CefrLevel): number {
    if (!this.level) return 1;
    const distance = Math.abs(LEVEL_ORDER.indexOf(level) - LEVEL_ORDER.indexOf(this.level));
    return 1 - 0.12 * distance;
  }
}

function buildIndex(lessons: TutorLesson[]) {
  const index = lessons.map(indexLesson);
  const documentFrequency = new Map<string, number>();
  for (const { terms } of index) {
    for (const term of terms.keys()) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
  }
  const averageLength = index.reduce((sum, e) => sum + e.length, 0) / Math.max(index.length, 1);
  return { index, documentFrequency, averageLength };
}

// Built once per process, on the first question anyone asks.
let cachedLibrary: ReturnType<typeof buildIndex> | null = null;
function libraryIndex() {
  cachedLibrary ??= buildIndex(TUTOR_LESSONS);
  return cachedLibrary;
}

const LESSON_BY_ID = new Map(TUTOR_LESSONS.map((l) => [l.id, l]));

export function getLesson(id: string): TutorLesson | null {
  return LESSON_BY_ID.get(id.trim()) ?? null;
}
