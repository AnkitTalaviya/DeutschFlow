import type { CEFRLevel } from '../types';
import type { GrammarTopic } from '../types/grammar';
import { a2Grammar } from './grammar/a2Grammar';
import { b1Grammar } from './grammar/b1Grammar';
import { loadB2GrammarTopics } from './grammar/b2';
import { loadC1GrammarTopics } from './grammar/c1';
import { loadC2GrammarTopics } from './grammar/c2';

// `true_false` is used by the standalone Quizzes section (src/data/quizzes); the
// grammar-browser data never produces it, and the shared engine (quizScoring)
// compares answers as plain strings, so it is handled generically.
export type GrammarQuizType = 'multiple_choice' | 'fill_blank' | 'sentence_order' | 'true_false';

export interface GrammarExample {
  german: string;
  english: string;
}

export interface GrammarQuizQuestionDefinition {
  id: string;
  type: GrammarQuizType;
  prompt: string;
  options?: string[];
  tokens?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

/**
 * The lesson content in the shape it was authored, instead of flattened into
 * one `explanation` blob.
 *
 * Why this exists: the adapter used to join overview + coreRule +
 * detailedExplanation + structurePatterns + quickSummary into a single string,
 * which the topic page then split back apart and rendered as ~39 identical
 * paragraphs. Two whole fields never made it to the screen at all —
 * `comparisons` was dropped, and five of the six `memoryTips` were discarded
 * because only `[0]` became `quickTip`.
 *
 * Keeping the parts separate lets the lesson view render each one as what it
 * actually is: a rule, a table, a wrong/right pair, a checklist. `explanation`
 * is still produced for the inline A1/A2 topics and as a fallback.
 */
export interface GrammarLessonContent {
  overview: string;
  coreRule: string;
  detail: string[];
  patterns: string[];
  tips: string[];
  comparisons: { concept: string; explanation: string }[];
  summary: string[];
  mistakes: { wrong: string; why: string; right: string }[];
  /** Q/A pairs used for the between-section checks. Previously unused entirely. */
  checks: { question: string; answer: string; explanation?: string }[];
  /** Front/back recap pairs, used for the matching game. */
  recap: { front: string; back: string }[];
  /**
   * Answerable practice, mirrored into the lesson so activities can be
   * interleaved between sections instead of all being saved for the end quiz.
   * The quiz still gets the same items — this is a read, not a move.
   */
  choices: { question: string; options: string[]; correctIndex: number; explanation?: string }[];
  blanks: { sentence: string; answer: string; explanation?: string }[];
  builds: { prompt: string; correctAnswer: string; explanation?: string }[];
}

export interface GrammarTopicDefinition {
  id: string;
  level: CEFRLevel;
  /**
   * Grouping label for the topic browser ('Past Tenses', 'Cases', …). Optional
   * because the inline A1 topics below predate it — those render as one
   * ungrouped list.
   */
  category?: string;
  title: string;
  summary: string;
  explanation: string;
  whyItMatters: string;
  commonMistakes: string[];
  examples: GrammarExample[];
  quickTip: string;
  quiz: GrammarQuizQuestionDefinition[];
  /**
   * Present only for topics that come through `adaptBackendGrammarTopic`
   * (B1 and above). The inline A1/A2 topics have no structured lesson, so the
   * topic page falls back to rendering `explanation`.
   */
  lesson?: GrammarLessonContent;
  /** Example sentences keep their breakdown line for the lesson view. */
  exampleNotes?: Record<string, string>;
  /** Ids of topics to offer as the next step once the lesson is finished. */
  relatedTopics?: string[];
}

function createTopic(topic: GrammarTopicDefinition) {
  return topic;
}

// A1 and A2 grammar is taught in English; B1 and above is monolingual German.
// The adapter stitches its own connective words into `explanation` and
// `commonMistakes`, so those have to follow the same split.
const ADAPTER_GLUE = {
  en: { pattern: 'Pattern', summary: 'Summary', correct: 'Correct' },
  de: { pattern: 'Muster', summary: 'Kurz', correct: 'Richtig' },
} as const;

function glueFor(level: CEFRLevel) {
  return level === 'A1' || level === 'A2' ? ADAPTER_GLUE.en : ADAPTER_GLUE.de;
}

// How many practice items of each type may become quiz questions. Most topics
// ship one item per type, so these caps never bind there — they only exist so a
// content-expanded topic cannot produce an endless quiz.
const MAX_MULTIPLE_CHOICE = 20;
const MAX_FILL_BLANK = 20;
const MAX_SENTENCE_BUILD = 10;

/**
 * Round-robin merge, so a long quiz alternates question types instead of running
 * every multiple-choice question first. For the usual one-item-per-type topic
 * this yields exactly the previous order (multiple choice → fill blank → build).
 */
function interleave<T>(...pools: T[][]): T[] {
  const longest = pools.reduce((max, pool) => Math.max(max, pool.length), 0);
  const merged: T[] = [];
  for (let i = 0; i < longest; i += 1) {
    for (const pool of pools) {
      const item = pool[i];
      if (item !== undefined) merged.push(item);
    }
  }
  return merged;
}

export function adaptBackendGrammarTopic(topic: GrammarTopic): GrammarTopicDefinition {
  const glue = glueFor(topic.level);
  const multipleChoiceQuestions: GrammarQuizQuestionDefinition[] = (topic.practice.multipleChoice ?? [])
    .slice(0, MAX_MULTIPLE_CHOICE)
    .map((question, index) => ({
      id: `${topic.id}-mc-${index + 1}`,
      type: 'multiple_choice',
      prompt: question.question,
      options: question.options,
      correctAnswer: question.options[question.correctIndex] ?? '',
      explanation: question.explanation ?? topic.lesson.coreRule,
    }));

  const fillBlankQuestions: GrammarQuizQuestionDefinition[] = (topic.practice.fillInTheBlank ?? [])
    .slice(0, MAX_FILL_BLANK)
    .map((question, index) => ({
      id: `${topic.id}-fb-${index + 1}`,
      type: 'fill_blank',
      prompt: question.sentence,
      correctAnswer: question.answer,
      explanation: question.explanation ?? topic.lesson.coreRule,
    }));

  const sentenceOrderQuestions: GrammarQuizQuestionDefinition[] = (topic.practice.sentenceBuild ?? [])
    .slice(0, MAX_SENTENCE_BUILD)
    .map((question, index) => {
      const answerTokens = question.correctAnswer.split(/\s+/);
      const tokens =
        answerTokens.length > 2
          ? [...answerTokens.slice(1), answerTokens[0]]
          : [...answerTokens].reverse();

      return {
        id: `${topic.id}-so-${index + 1}`,
        type: 'sentence_order',
        prompt: question.prompt,
        tokens,
        correctAnswer: answerTokens,
        explanation: question.explanation ?? topic.lesson.coreRule,
      };
    });

  return createTopic({
    id: topic.id,
    level: topic.level,
    category: topic.category,
    title: topic.title,
    summary: topic.shortDescription,
    explanation: [
      topic.lesson.overview,
      topic.lesson.coreRule,
      ...topic.lesson.detailedExplanation,
      ...(topic.lesson.structurePatterns ?? []).map((pattern) => `${glue.pattern}: ${pattern}`),
      ...topic.lesson.quickSummary.map((item) => `${glue.summary}: ${item}`),
    ].join('\n\n'),
    whyItMatters: topic.whyItMatters,
    quickTip: topic.lesson.memoryTips?.[0] ?? topic.lesson.quickSummary[0] ?? topic.lesson.coreRule,
    commonMistakes:
      topic.lesson.commonMistakes?.map(
        (mistake) => `${mistake.mistake} ${mistake.whyWrong} ${glue.correct}: ${mistake.correctForm}`,
      ) ?? [],
    examples: topic.lesson.examples.map(({ german, english }) => ({ german, english })),
    quiz: interleave(multipleChoiceQuestions, fillBlankQuestions, sentenceOrderQuestions),
    lesson: {
      overview: topic.lesson.overview,
      coreRule: topic.lesson.coreRule,
      detail: topic.lesson.detailedExplanation,
      patterns: topic.lesson.structurePatterns ?? [],
      tips: topic.lesson.memoryTips ?? [],
      comparisons: topic.lesson.comparisons ?? [],
      summary: topic.lesson.quickSummary,
      mistakes:
        topic.lesson.commonMistakes?.map((m) => ({
          wrong: m.mistake,
          why: m.whyWrong,
          right: m.correctForm,
        })) ?? [],
      checks: topic.practice.quickChecks ?? [],
      recap: topic.reviewCards ?? [],
      choices: topic.practice.multipleChoice ?? [],
      blanks: topic.practice.fillInTheBlank ?? [],
      builds: topic.practice.sentenceBuild ?? [],
    },
    relatedTopics: topic.relatedTopics ?? [],
    exampleNotes: Object.fromEntries(
      topic.lesson.examples
        .filter((e) => e.breakdown)
        .map((e) => [e.german, e.breakdown as string]),
    ),
  });
}

export const GRAMMAR_TOPICS_BY_LEVEL: Record<CEFRLevel, GrammarTopicDefinition[]> = {
  A1: [
    createTopic({
      id: 'a1-articles',
      level: 'A1',
      category: 'Nouns & Articles',
      title: 'Definite & Indefinite Articles',
      summary: 'Learn when German nouns use der, die, das, ein, and eine.',
      explanation:
        'German nouns have grammatical gender — masculine, feminine, or neuter. The definite article (the) is der for masculine, die for feminine, and das for neuter. The indefinite article (a/an) is ein for masculine and neuter, and eine for feminine. Getting the base article right from the start makes every later grammar topic easier.',
      whyItMatters: 'Articles signal noun gender and case — two things that affect adjective endings, pronouns, and preposition behaviour throughout the language.',
      quickTip: 'Always learn every new noun together with its article: say "der Tisch" not "Tisch."',
      commonMistakes: [
        'Memorising Auto instead of das Auto, which makes adjective and case work harder later.',
        'Mixing ein and eine because English does not force noun gender.',
        'Dropping the article completely in short spoken answers.',
      ],
      examples: [
        { german: 'Der Kaffee ist heiß.', english: 'The coffee is hot.' },
        { german: 'Die Lehrerin ist sehr nett.', english: 'The teacher is very nice.' },
        { german: 'Das Kind schläft.', english: 'The child is sleeping.' },
        { german: 'Ich habe eine Tasche.', english: 'I have a bag.' },
        { german: 'Er kauft ein Buch.', english: 'He is buying a book.' },
      ],
      quiz: [
        {
          id: 'a1-articles-q1',
          type: 'multiple_choice',
          prompt: 'Which article matches the noun Buch?',
          options: ['der', 'die', 'das'],
          correctAnswer: 'das',
          explanation: 'Buch is neuter, so the correct base article is das.',
        },
        {
          id: 'a1-articles-q2',
          type: 'fill_blank',
          prompt: 'Complete the phrase: Ich habe ___ Katze.',
          correctAnswer: 'eine',
          explanation: 'Katze is feminine, so the indefinite article is eine.',
        },
        {
          id: 'a1-articles-q3',
          type: 'multiple_choice',
          prompt: 'Which sentence uses the correct indefinite article? "Ich kaufe ___ Computer."',
          options: ['einen', 'eine', 'ein'],
          correctAnswer: 'einen',
          explanation: 'Computer is masculine, and kaufen takes an accusative object — so ein becomes einen. In the nominative it would be: Das ist ein Computer.',
        },
        { id: 'a1-articles-q4', type: 'multiple_choice', prompt: 'Choose: ___ Fenster ist offen.', options: ['Das', 'Der', 'Die'], correctAnswer: 'Das', explanation: 'das Fenster is neuter. Nouns ending in -ster are not a rule — this one simply has to be learned with its article.' },
        { id: 'a1-articles-q5', type: 'multiple_choice', prompt: 'Choose the plural: ___ Kinder spielen draußen.', options: ['Die', 'Der', 'Das'], correctAnswer: 'Die', explanation: 'In the plural every gender uses die. That is the one piece of good news in the whole system.' },
        { id: 'a1-articles-q6', type: 'multiple_choice', prompt: 'Which is correct? "Ich sehe ___ Frau."', options: ['die', 'der', 'den'], correctAnswer: 'die', explanation: 'Feminine die stays die in the accusative. Only masculine changes: der becomes den.' },
        { id: 'a1-articles-q7', type: 'multiple_choice', prompt: 'Which is correct? "Ich sehe ___ Mann."', options: ['den', 'der', 'dem'], correctAnswer: 'den', explanation: 'Masculine der becomes den in the accusative — the single most important article change at A1.' },
        { id: 'a1-articles-q8', type: 'multiple_choice', prompt: 'When do you use no article at all?', options: ['Before a profession after sein', 'Before every plural noun', 'After the verb haben'], correctAnswer: 'Before a profession after sein', explanation: 'Ich bin Lehrer — no article. English needs one here, German does not.' },
        { id: 'a1-articles-q9', type: 'fill_blank', prompt: 'Complete: Das ist ___ Buch. (indefinite)', correctAnswer: 'ein', explanation: 'das Buch is neuter, and after sein it stays nominative: ein Buch.' },
        { id: 'a1-articles-q10', type: 'fill_blank', prompt: 'Complete: Ich habe ___ Hund. (indefinite)', correctAnswer: 'einen', explanation: 'der Hund is masculine and haben takes the accusative: einen Hund.' },
        { id: 'a1-articles-q11', type: 'fill_blank', prompt: 'Complete: ___ Wohnung ist sehr groß.', correctAnswer: 'Die', explanation: 'die Wohnung — nouns ending in -ung are always feminine.' },
        { id: 'a1-articles-q12', type: 'fill_blank', prompt: 'Complete: Ich brauche ___ Stift. (indefinite, masculine)', correctAnswer: 'einen', explanation: 'brauchen takes the accusative, so ein becomes einen.' },
        { id: 'a1-articles-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['einen', 'Ich', 'Bruder', 'habe'], correctAnswer: ['Ich', 'habe', 'einen', 'Bruder'], explanation: 'The object of haben is accusative: einen Bruder.' },
        { id: 'a1-articles-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['ist', 'Das', 'Buch', 'ein'], correctAnswer: ['Das', 'ist', 'ein', 'Buch'], explanation: 'After sein the article stays nominative: ein Buch.' },
      ],
      lesson: {
        overview:
          'Every German noun carries a gender, and the article is where that gender shows. There are three definite articles — der, die, das — and two indefinite ones, ein and eine. Getting them right early is what makes cases, adjectives and pronouns work later; getting them wrong compounds through every topic that follows.',
        coreRule:
          'Definite: der (m) · die (f) · das (n) · die (plural). Indefinite: ein (m/n) · eine (f) · no plural form.',
        detail: [
          'Gender is a property of the word, not the thing. das Mädchen (girl) is neuter because -chen is neuter, regardless of the person it describes.',
          'The plural is the one simple part: every gender uses die in the plural. die Männer, die Frauen, die Kinder.',
          'ein has no plural. "Ich habe ein Auto" becomes "Ich habe Autos" — the article simply disappears.',
          'In the accusative only masculine changes: der becomes den, ein becomes einen. Feminine, neuter and plural stay exactly as they are.',
          'That single change — der/den, ein/einen — accounts for most article errors at A1. Feminine and neuter need no attention here at all.',
          'Some endings predict gender reliably: -ung, -heit, -keit, -schaft, -ion are feminine; -chen and -lein are neuter; -er for a person is usually masculine.',
          'After sein, professions and nationalities take no article: Ich bin Lehrer, Sie ist Ärztin.',
        ],
        patterns: [
          'Nominative (subject): Der Mann ist hier. · Die Frau ist hier. · Das Kind ist hier.',
          'Accusative (object): Ich sehe den Mann. · Ich sehe die Frau. · Ich sehe das Kind.',
          'Indefinite nominative: Das ist ein Mann / eine Frau / ein Kind.',
          'Indefinite accusative: Ich habe einen Bruder / eine Schwester / ein Kind.',
          'Plural: die Männer, die Frauen, die Kinder — and no indefinite article at all.',
        ],
        tips: [
          'Never learn a noun alone. Say der Tisch, not Tisch — the article is part of the word.',
          'Colour-code or group new nouns by gender when you write them down. Gender learned late is gender learned twice.',
          'If you only remember one case change, make it der → den. It covers the majority of A1 mistakes.',
        ],
        comparisons: [
          { concept: 'der vs. den', explanation: 'Same word, different job. der Mann is the one doing something; den Mann is the one it is done to.' },
          { concept: 'ein vs. einen', explanation: 'Identical logic to der/den. Ich habe einen Hund, but Das ist ein Hund.' },
          { concept: 'die (feminine) vs. die (plural)', explanation: 'The same form for two different things. Only the noun tells you which: die Frau (one woman) vs. die Frauen (women).' },
        ],
        summary: [
          'der · die · das, and die for every plural.',
          'ein (m/n) · eine (f), and nothing in the plural.',
          'Only masculine changes in the accusative: den, einen.',
          '-ung/-heit/-keit are feminine; -chen/-lein are neuter.',
        ],
        mistakes: [
          { wrong: 'Ich kaufe ein Computer.', why: 'kaufen takes an accusative object, and masculine ein becomes einen.', right: 'Ich kaufe einen Computer.' },
          { wrong: 'Der Mädchen ist nett.', why: 'The suffix -chen makes any noun neuter, whatever it refers to.', right: 'Das Mädchen ist nett.' },
          { wrong: 'Ich sehe der Mann.', why: 'The object of sehen is accusative: der becomes den.', right: 'Ich sehe den Mann.' },
          { wrong: 'Ich bin ein Lehrer.', why: 'Professions take no article after sein.', right: 'Ich bin Lehrer.' },
        ],
        checks: [
          { question: 'Which article do all plural nouns take?', answer: 'die', explanation: 'Regardless of the singular gender.' },
          { question: 'What happens to ein in the accusative masculine?', answer: 'It becomes einen.', explanation: 'The only indefinite article that changes at A1.' },
          { question: 'What gender are nouns ending in -ung?', answer: 'Feminine', explanation: 'die Zeitung, die Wohnung, die Meinung — no exceptions worth worrying about.' },
          { question: 'Why is it das Mädchen?', answer: 'The suffix -chen is always neuter.', explanation: 'Grammatical gender overrides natural gender.' },
        ],
        recap: [
          { front: 'der', back: 'masculine, nominative — der Mann' },
          { front: 'den', back: 'masculine, accusative — Ich sehe den Mann' },
          { front: 'die', back: 'feminine and all plurals — die Frau, die Kinder' },
          { front: 'das', back: 'neuter — das Kind' },
          { front: 'ein / einen', back: 'masculine: ein Hund → Ich habe einen Hund' },
          { front: '-ung, -heit, -keit', back: 'always feminine' },
          { front: '-chen, -lein', back: 'always neuter' },
        ],
        choices: [
          { question: 'Ich sehe ___ Mann.', options: ['den', 'der', 'dem'], correctIndex: 0, explanation: 'Masculine accusative: den.' },
          { question: '___ Kinder spielen draußen.', options: ['Die', 'Der', 'Das'], correctIndex: 0, explanation: 'All plurals take die.' },
          { question: 'Ich kaufe ___ Computer.', options: ['einen', 'ein', 'eine'], correctIndex: 0, explanation: 'Masculine accusative: einen.' },
        ],
        blanks: [
          { sentence: 'Das ist ___ Buch. (indefinite)', answer: 'ein', explanation: 'Neuter, nominative after sein.' },
          { sentence: 'Ich habe ___ Hund. (indefinite)', answer: 'einen', explanation: 'Masculine accusative after haben.' },
          { sentence: '___ Wohnung ist sehr groß.', answer: 'Die', explanation: '-ung is feminine.' },
        ],
        builds: [
          { prompt: 'Build: I / see / the man', correctAnswer: 'Ich sehe den Mann.', explanation: 'Accusative masculine: den.' },
          { prompt: 'Build: that / is / a woman', correctAnswer: 'Das ist eine Frau.', explanation: 'Feminine stays eine after sein.' },
          { prompt: 'Build: I / have / a brother', correctAnswer: 'Ich habe einen Bruder.', explanation: 'Accusative masculine: einen.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-present-tense',
      level: 'A1',
      category: 'Verbs: Present Tense',
      title: 'Present Tense Verb Conjugation',
      summary: 'Conjugate regular -en verbs in the present tense across all six persons.',
      explanation:
        'German verbs change their ending depending on the subject. For regular verbs drop the -en infinitive ending to get the stem, then add: -e (ich), -st (du), -t (er/sie/es), -en (wir), -t (ihr), -en (sie/Sie). Present tense covers current actions, habits, facts, and near-future plans.',
      whyItMatters: 'Present tense is the backbone of beginner communication — without correct conjugation every sentence falls apart.',
      quickTip: 'Chant all six forms of a new verb the day you learn it: lerne, lernst, lernt, lernen, lernt, lernen.',
      commonMistakes: [
        'Using the infinitive after ich — say ich lerne, not ich lernen.',
        'Forgetting that du takes -st and ihr takes -t, not -en.',
        'Applying regular endings to irregular verbs like sein or haben.',
      ],
      examples: [
        { german: 'Ich lerne Deutsch.', english: 'I am learning German.' },
        { german: 'Du spielst Gitarre.', english: 'You play guitar.' },
        { german: 'Sie wohnt in Berlin.', english: 'She lives in Berlin.' },
        { german: 'Wir arbeiten heute von zu Hause.', english: 'We are working from home today.' },
        { german: 'Ihr macht die Hausaufgaben.', english: 'You all do the homework.' },
      ],
      quiz: [
        {
          id: 'a1-present-q1',
          type: 'multiple_choice',
          prompt: 'Choose the correct form: Er ___ in Berlin.',
          options: ['wohne', 'wohnt', 'wohnst'],
          correctAnswer: 'wohnt',
          explanation: 'Er/sie/es takes the third-person singular ending -t: wohnt.',
        },
        {
          id: 'a1-present-q2',
          type: 'sentence_order',
          prompt: 'Put the sentence in the correct order.',
          tokens: ['jeden', 'Deutsch', 'Tag', 'lernt', 'Sie'],
          correctAnswer: ['Sie', 'lernt', 'jeden', 'Tag', 'Deutsch'],
          explanation: 'The conjugated verb lernt stays in second position; the subject Sie comes first.',
        },
        {
          id: 'a1-present-q3',
          type: 'multiple_choice',
          prompt: 'Choose the correct form: Ich ___ jeden Tag Deutsch.',
          options: ['lerne', 'lernst', 'lernen'],
          correctAnswer: 'lerne',
          explanation: 'Ich always takes -e. Using the infinitive lernen here is the single most common beginner slip.',
        },
        {
          id: 'a1-present-q4',
          type: 'multiple_choice',
          prompt: 'Choose the correct form: ___ ihr heute Fußball?',
          options: ['Spielt', 'Spielen', 'Spielst'],
          correctAnswer: 'Spielt',
          explanation: 'ihr takes -t, the same ending as er/sie/es. Only the pronoun tells you which one is meant.',
        },
        {
          id: 'a1-present-q5',
          type: 'multiple_choice',
          prompt: 'Choose the correct form: Wir ___ am Wochenende.',
          options: ['arbeitet', 'arbeiten', 'arbeite'],
          correctAnswer: 'arbeiten',
          explanation: 'wir takes -en, which is identical to the infinitive. So do sie (they) and Sie (formal you).',
        },
        {
          id: 'a1-present-q6',
          type: 'multiple_choice',
          prompt: 'Choose the correct form: Du ___ sehr gut.',
          options: ['kocht', 'kochst', 'koche'],
          correctAnswer: 'kochst',
          explanation: 'du takes -st. Watch for it: many languages have no separate ending here at all.',
        },
        {
          id: 'a1-present-q7',
          type: 'multiple_choice',
          prompt: 'Choose the correct form: Ihr ___ zu schnell.',
          options: ['arbeitet', 'arbeitt', 'arbeitest'],
          correctAnswer: 'arbeitet',
          explanation: 'The stem arbeit- already ends in -t, so an -e is slipped in before the ending: arbeitet. Without it the word would be unpronounceable.',
        },
        {
          id: 'a1-present-q8',
          type: 'multiple_choice',
          prompt: 'Choose the correct form: Du ___ deinem Bruder.',
          options: ['antwortest', 'antwortst', 'antwortet'],
          correctAnswer: 'antwortest',
          explanation: 'Same rule as arbeiten: a stem ending in -t or -d adds -e before -st, giving du antwortest.',
        },
        {
          id: 'a1-present-q9',
          type: 'multiple_choice',
          prompt: 'Which sentence is correct?',
          options: [
            'Morgen ich fahre nach Köln.',
            'Morgen fahre ich nach Köln.',
            'Morgen fahren ich nach Köln.',
          ],
          correctAnswer: 'Morgen fahre ich nach Köln.',
          explanation: 'The verb stays in second position, so the subject moves behind it. The ending still follows ich: fahre.',
        },
        {
          id: 'a1-present-q10',
          type: 'fill_blank',
          prompt: 'Complete: Sie (she) ___ (kommen) aus Spanien.',
          correctAnswer: 'kommt',
          explanation: 'Third-person singular: stem komm- plus -t.',
        },
        {
          id: 'a1-present-q11',
          type: 'fill_blank',
          prompt: 'Complete: Wir ___ (spielen) heute Abend Karten.',
          correctAnswer: 'spielen',
          explanation: 'wir takes -en, so the form matches the infinitive exactly.',
        },
        {
          id: 'a1-present-q12',
          type: 'fill_blank',
          prompt: 'Complete: ___ (arbeiten) du am Samstag?',
          correctAnswer: 'Arbeitest',
          explanation: 'A yes/no question puts the verb first, and the -t stem still needs its extra -e: Arbeitest du?',
        },
        {
          id: 'a1-present-q13',
          type: 'fill_blank',
          prompt: 'Complete: Ihr ___ (wohnen) in Hamburg, oder?',
          correctAnswer: 'wohnt',
          explanation: 'ihr takes -t: ihr wohnt.',
        },
        {
          id: 'a1-present-q14',
          type: 'sentence_order',
          prompt: 'Put the sentence in the correct order.',
          tokens: ['wir', 'Am', 'Wochenende', 'lange', 'schlafen'],
          correctAnswer: ['Am', 'Wochenende', 'schlafen', 'wir', 'lange'],
          explanation: 'The time phrase opens the sentence, so the verb follows immediately and the subject comes after it.',
        },
        {
          id: 'a1-present-q15',
          type: 'sentence_order',
          prompt: 'Put the question in the correct order.',
          tokens: ['du', 'Woher', 'kommst'],
          correctAnswer: ['Woher', 'kommst', 'du'],
          explanation: 'Question word first, verb second, subject third — the same second-position rule as in statements.',
        },
      ],
      lesson: {
        overview:
          'Every German verb changes its ending to match who is doing the action. English does this only once (he works), so the habit has to be built deliberately. Learn the six endings as one set and most regular verbs are finished business.',
        coreRule:
          'Drop -en from the infinitive to get the stem, then add: -e (ich), -st (du), -t (er/sie/es), -en (wir), -t (ihr), -en (sie/Sie).',
        detail: [
          'The stem is what is left after removing -en: lernen → lern-, wohnen → wohn-, spielen → spiel-.',
          'Three of the six endings repeat: wir, sie and Sie all take -en, and er/sie/es shares -t with ihr. So there are really only four endings to learn, not six.',
          'The -en forms are identical to the infinitive. That is not a coincidence you need to worry about — it simply means wir lernen and the dictionary form look the same.',
          'If the stem already ends in -t or -d (arbeiten → arbeit-, finden → find-), an -e is inserted before the -st and -t endings: du arbeitest, er arbeitet, ihr arbeitet. Without it the ending could not be pronounced.',
          'If the stem ends in -s, -ss, -ß, -z or -tz (heißen → heiß-), the du form loses its -s and takes only -t: du heißt, not du heißst.',
          'German present tense covers more ground than the English one. Ich lerne Deutsch is both "I learn German" and "I am learning German" — there is no separate continuous form to build.',
          'It also carries the near future when a time word makes the timing clear: Morgen fahre ich nach Köln means "I am going to Cologne tomorrow". No future tense is needed.',
        ],
        patterns: [
          'lernen: ich lerne · du lernst · er/sie/es lernt · wir lernen · ihr lernt · sie/Sie lernen',
          'arbeiten (-t stem): ich arbeite · du arbeitest · er arbeitet · wir arbeiten · ihr arbeitet · sie arbeiten',
          'heißen (-ß stem): ich heiße · du heißt · er heißt · wir heißen · ihr heißt · sie heißen',
          'Statement: [Subject] + [verb in 2nd position] + rest — Ich wohne in Berlin.',
          'Time first: [Time] + [verb] + [subject] + rest — Heute wohne ich in Berlin.',
        ],
        tips: [
          'Say all six forms out loud the day you meet a new verb. Reading them silently does not build the reflex.',
          'When you catch yourself about to use the infinitive after ich, stop and add the -e. That one habit removes the most frequent A1 error.',
          'If a verb stem ends in -t or -d, expect an extra -e and it will never surprise you.',
        ],
        comparisons: [
          { concept: 'wir lernen vs. lernen (infinitive)', explanation: 'Identical in form, different in job. In wir lernen it is a conjugated verb with a subject; on its own it is the dictionary form.' },
          { concept: '-t for er/sie/es vs. -t for ihr', explanation: 'The same ending serves two different persons. Only the pronoun distinguishes them: er wohnt (he lives) vs. ihr wohnt (you all live).' },
          { concept: 'German present vs. English continuous', explanation: 'German has one present tense where English has two. Ich arbeite covers both "I work" and "I am working"; there is nothing extra to add.' },
        ],
        summary: [
          'Stem = infinitive minus -en.',
          'Endings: -e, -st, -t, -en, -t, -en.',
          'Stems ending in -t/-d take an extra -e before -st and -t.',
          'The present tense also expresses the near future when a time word is present.',
        ],
        mistakes: [
          { wrong: 'Ich lernen Deutsch.', why: 'The infinitive was used instead of the ich form.', right: 'Ich lerne Deutsch.' },
          { wrong: 'Du arbeitst viel.', why: 'The stem arbeit- ends in -t, so it needs an -e before -st.', right: 'Du arbeitest viel.' },
          { wrong: 'Ihr wohnen in Berlin.', why: 'ihr takes -t, not -en.', right: 'Ihr wohnt in Berlin.' },
          { wrong: 'Morgen ich fahre nach Köln.', why: 'The verb must stay in second position, so the subject moves behind it.', right: 'Morgen fahre ich nach Köln.' },
        ],
        checks: [
          { question: 'What is the stem of spielen?', answer: 'spiel-', explanation: 'Remove the -en ending from the infinitive.' },
          { question: 'Which three pronouns take the ending -en?', answer: 'wir, sie (they) and Sie (formal you)', explanation: 'All three share the infinitive form.' },
          { question: 'Why is it du arbeitest and not du arbeitst?', answer: 'The stem ends in -t, so an -e is inserted.', explanation: 'Otherwise the two t sounds would collide and could not be pronounced.' },
          { question: 'How do you say "I am working" in German?', answer: 'Ich arbeite.', explanation: 'There is no separate continuous form — the plain present covers it.' },
        ],
        recap: [
          { front: 'ich', back: '-e — ich lerne' },
          { front: 'du', back: '-st — du lernst' },
          { front: 'er / sie / es', back: '-t — er lernt' },
          { front: 'wir', back: '-en — wir lernen' },
          { front: 'ihr', back: '-t — ihr lernt' },
          { front: 'sie / Sie', back: '-en — sie lernen' },
          { front: 'Stem ends in -t or -d', back: 'Add -e first: du arbeitest, er arbeitet' },
        ],
        choices: [
          { question: 'Ich ___ jeden Tag Deutsch.', options: ['lerne', 'lernst', 'lernen'], correctIndex: 0, explanation: 'ich always takes -e.' },
          { question: '___ ihr heute Fußball?', options: ['Spielt', 'Spielen', 'Spielst'], correctIndex: 0, explanation: 'ihr takes -t.' },
          { question: 'Du ___ sehr gut.', options: ['kocht', 'kochst', 'koche'], correctIndex: 1, explanation: 'du takes -st.' },
          { question: 'Ihr ___ zu schnell.', options: ['arbeitet', 'arbeitt', 'arbeitest'], correctIndex: 0, explanation: 'The -t stem adds -e: arbeitet.' },
        ],
        blanks: [
          { sentence: 'Sie (she) ___ (kommen) aus Spanien.', answer: 'kommt', explanation: 'Third person singular takes -t.' },
          { sentence: 'Wir ___ (spielen) heute Abend Karten.', answer: 'spielen', explanation: 'wir takes -en.' },
          { sentence: '___ (arbeiten) du am Samstag?', answer: 'Arbeitest', explanation: 'Verb first in a yes/no question, and the -t stem keeps its extra -e.' },
        ],
        builds: [
          { prompt: 'Build: she / live / in Berlin', correctAnswer: 'Sie wohnt in Berlin.', explanation: 'Third person singular: wohn- plus -t.' },
          { prompt: 'Build: tomorrow / I / drive / to Cologne', correctAnswer: 'Morgen fahre ich nach Köln.', explanation: 'Time first pushes the subject behind the verb.' },
          { prompt: 'Build: where / come / you (du) / from', correctAnswer: 'Woher kommst du?', explanation: 'Question word, then verb, then subject.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-sentence-structure',
      level: 'A1',
      category: 'Sentence Structure',
      title: 'Basic German Sentence Structure',
      summary: 'German main clauses follow a Subject–Verb–Object baseline before any variation.',
      explanation:
        'In the simplest German sentences the subject comes first, the conjugated verb comes second, and the object or other information follows. This Subject–Verb–Object order is the foundation. Once you know it, you can learn inversions and subordinate clauses as deliberate departures from this base.',
      whyItMatters: 'Knowing the default order helps you spot when something is moved for emphasis and when you are inside a different clause type.',
      quickTip: 'Build every new sentence as Subject → Verb → Rest until inversion feels natural.',
      commonMistakes: [
        'Placing the verb at the end of a main clause — that only happens in subordinate clauses.',
        'Putting the object before the verb without inverting the subject.',
        'Omitting the subject pronoun because English sometimes drops it.',
      ],
      examples: [
        { german: 'Ich kaufe Brot.', english: 'I am buying bread.' },
        { german: 'Meine Schwester lernt Deutsch.', english: 'My sister is learning German.' },
        { german: 'Wir essen jetzt Abendessen.', english: 'We are eating dinner now.' },
        { german: 'Der Hund schläft auf dem Sofa.', english: 'The dog is sleeping on the sofa.' },
      ],
      quiz: [
        {
          id: 'a1-sentence-structure-q1',
          type: 'multiple_choice',
          prompt: 'Which sentence follows correct SVO order?',
          options: ['Brot kaufe ich.', 'Ich kaufe Brot.', 'Kaufe Brot ich.'],
          correctAnswer: 'Ich kaufe Brot.',
          explanation: 'Subject (Ich) + verb (kaufe) + object (Brot) is the standard SVO order.',
        },
        {
          id: 'a1-sentence-structure-q2',
          type: 'sentence_order',
          prompt: 'Arrange into a correct German sentence.',
          tokens: ['Kaffee', 'trinkt', 'Meine', 'Mutter'],
          correctAnswer: ['Meine', 'Mutter', 'trinkt', 'Kaffee'],
          explanation: 'Subject (Meine Mutter) first, conjugated verb (trinkt) second, object (Kaffee) last.',
        },
        { id: 'a1-struct-q3', type: 'multiple_choice', prompt: 'What is the one fixed point in a German statement?', options: ['The conjugated verb, in second position', 'The subject, first', 'The object, last'], correctAnswer: 'The conjugated verb, in second position', explanation: 'Everything else can move. The verb cannot.' },
        { id: 'a1-struct-q4', type: 'multiple_choice', prompt: 'Where do infinitives and participles go?', options: ['At the very end', 'Next to the conjugated verb', 'In first position'], correctAnswer: 'At the very end', explanation: 'This creates the Satzklammer — the bracket that holds the sentence together.' },
        { id: 'a1-struct-q5', type: 'multiple_choice', prompt: 'What is the "Mittelfeld"?', options: ['Everything between the two verb parts', 'The first position', 'The end of the sentence'], correctAnswer: 'Everything between the two verb parts', explanation: 'Ich habe [gestern lange gearbeitet] — the middle field sits inside the bracket.' },
        { id: 'a1-struct-q6', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich habe gestern ein Buch gekauft.', 'Ich habe gekauft gestern ein Buch.', 'Ich gestern ein Buch gekauft habe.'], correctAnswer: 'Ich habe gestern ein Buch gekauft.', explanation: 'Auxiliary second, participle last, everything else between them.' },
        { id: 'a1-struct-q7', type: 'multiple_choice', prompt: 'Why can German move the object to the front?', options: ['Because case marks who does what', 'Because word order is free', 'It cannot'], correctAnswer: 'Because case marks who does what', explanation: 'Den Kaffee trinke ich is unambiguous because den marks it as the object.' },
        { id: 'a1-struct-q8', type: 'multiple_choice', prompt: 'What happens to the verb after weil or dass?', options: ['It goes to the very end', 'It stays second', 'It goes first'], correctAnswer: 'It goes to the very end', explanation: 'Subordinate clauses are the one place the second-position rule does not apply.' },
        { id: 'a1-struct-q9', type: 'fill_blank', prompt: 'Complete: Ich ___ (haben) gestern lange gearbeitet.', correctAnswer: 'habe', explanation: 'Auxiliary in second position.' },
        { id: 'a1-struct-q10', type: 'fill_blank', prompt: 'Complete: Meine Mutter ___ (trinken) jeden Morgen Kaffee.', correctAnswer: 'trinkt', explanation: 'Verb second, matched to the subject.' },
        { id: 'a1-struct-q11', type: 'fill_blank', prompt: 'Complete: Wir ___ (wollen) am Wochenende wandern.', correctAnswer: 'wollen', explanation: 'Modal second, infinitive last.' },
        { id: 'a1-struct-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gekauft', 'Ich', 'ein Buch', 'habe'], correctAnswer: ['Ich', 'habe', 'ein Buch', 'gekauft'], explanation: 'The bracket: habe … gekauft.' },
        { id: 'a1-struct-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['aufstehen', 'Ich', 'früh', 'muss'], correctAnswer: ['Ich', 'muss', 'früh', 'aufstehen'], explanation: 'Modal second, infinitive last.' },
        { id: 'a1-struct-q14', type: 'multiple_choice', prompt: 'Compared with English, German word order is…', options: ['freer at the start, stricter about the verb', 'freer everywhere', 'stricter everywhere'], correctAnswer: 'freer at the start, stricter about the verb', explanation: 'Almost anything can open the sentence, but the verb never leaves position 2.' },
      ],
      lesson: {
        overview:
          'German sentence structure has one fixed point and a lot of freedom around it. The conjugated verb sits in second position and does not move; almost everything else can. Understanding that shape — rather than memorising orders — is what makes longer sentences possible.',
        coreRule:
          'Position 1 (anything) + conjugated verb (position 2) + the rest + any infinitive, participle or prefix at the very end.',
        detail: [
          'The basic order is subject, verb, object: Meine Mutter trinkt Kaffee.',
          'Position 1 does not have to be the subject. A time, a place or even the object can go there, and the subject then moves behind the verb.',
          'German can do this because CASE marks who does what. Den Kaffee trinke ich is unambiguous; English would have to keep the order to stay clear.',
          'Any second verb part — infinitive, participle, separable prefix — goes to the very end: Ich habe ein Buch gekauft. Ich muss früh aufstehen. Ich stehe früh auf.',
          'Those two verb parts form the Satzklammer, the sentence bracket, and everything between them is the Mittelfeld.',
          'Inside the Mittelfeld the usual order is time, then manner, then place: Ich fahre morgen mit dem Zug nach Berlin.',
          'Subordinate clauses with weil, dass or wenn are the one exception: there the conjugated verb goes to the end instead.',
          'So there are really only three shapes to know: verb second in a main clause, verb first in a yes/no question, verb last in a subordinate clause.',
        ],
        patterns: [
          'Basic: Meine Mutter trinkt Kaffee.',
          'Fronted time: Morgens trinkt meine Mutter Kaffee.',
          'Bracket (Perfekt): Ich habe gestern ein Buch gekauft.',
          'Bracket (modal): Ich muss morgen früh aufstehen.',
          'Subordinate: …, weil ich früh aufstehen muss.',
        ],
        tips: [
          'Place the conjugated verb first when you plan a sentence, then arrange everything else around it.',
          'If a sentence has two verb parts, say them as a pair before you speak — habe … gekauft — and fill the middle in between.',
          'Three shapes cover A1: verb second, verb first (yes/no question), verb last (weil/dass).',
        ],
        comparisons: [
          { concept: 'German vs. English order', explanation: 'English fixes subject-verb-object; German fixes only the verb, and lets case do the rest.' },
          { concept: 'Main clause vs. subordinate clause', explanation: 'Verb second vs verb last — often in the same sentence: Ich bleibe zu Hause, weil es regnet.' },
          { concept: 'Statement vs. question', explanation: 'Verb second in a statement, verb first in a yes/no question. Du kommst. → Kommst du?' },
        ],
        summary: [
          'The conjugated verb is always the second element.',
          'Second verb parts go to the very end — the Satzklammer.',
          'Position 1 can be almost anything; the subject then follows the verb.',
          'weil/dass/wenn send the verb to the end.',
        ],
        mistakes: [
          { wrong: 'Ich habe gekauft ein Buch.', why: 'The participle must close the sentence.', right: 'Ich habe ein Buch gekauft.' },
          { wrong: 'Morgen ich fahre nach Berlin.', why: 'The verb must stay second.', right: 'Morgen fahre ich nach Berlin.' },
          { wrong: 'Ich muss aufstehen früh.', why: 'The infinitive goes last.', right: 'Ich muss früh aufstehen.' },
          { wrong: 'Ich bleibe zu Hause, weil es regnet nicht.', why: 'In the weil-clause the verb goes last: … weil es nicht regnet.', right: 'Ich bleibe zu Hause, weil es nicht regnet.' },
        ],
        checks: [
          { question: 'What is the fixed point in a German statement?', answer: 'The conjugated verb, in second position.', explanation: 'Everything else can move.' },
          { question: 'Where do participles and infinitives go?', answer: 'At the very end.', explanation: 'Forming the bracket.' },
          { question: 'Why can German front the object?', answer: 'Because case shows who does what.', explanation: 'Den Kaffee trinke ich.' },
          { question: 'Which clause type sends the verb to the end?', answer: 'weil, dass, wenn clauses.', explanation: 'Subordinate clauses.' },
        ],
        recap: [
          { front: 'Main clause', back: 'verb = 2nd element' },
          { front: 'Yes/no question', back: 'verb = 1st' },
          { front: 'weil / dass / wenn', back: 'verb = LAST' },
          { front: 'Participle / infinitive / prefix', back: 'very end' },
          { front: 'Satzklammer', back: 'the two verb parts bracketing the sentence' },
          { front: 'Mittelfeld', back: 'everything between them' },
          { front: 'Position 1', back: 'anything — subject then follows the verb' },
        ],
        choices: [
          { question: 'What is the one fixed point?', options: ['The conjugated verb, second', 'The subject, first', 'The object, last'], correctIndex: 0, explanation: 'The verb never moves.' },
          { question: 'Where do participles go?', options: ['At the very end', 'Next to the verb', 'First'], correctIndex: 0, explanation: 'The bracket.' },
          { question: 'Which is correct?', options: ['Ich habe gestern ein Buch gekauft.', 'Ich habe gekauft gestern ein Buch.', 'Ich gestern ein Buch gekauft habe.'], correctIndex: 0, explanation: 'Participle last.' },
        ],
        blanks: [
          { sentence: 'Ich ___ gestern lange gearbeitet. (haben)', answer: 'habe', explanation: 'Auxiliary second.' },
          { sentence: 'Meine Mutter ___ jeden Morgen Kaffee. (trinken)', answer: 'trinkt', explanation: 'Verb second.' },
          { sentence: 'Wir ___ am Wochenende wandern. (wollen)', answer: 'wollen', explanation: 'Modal second.' },
        ],
        builds: [
          { prompt: 'Build: my mother / drinks / coffee', correctAnswer: 'Meine Mutter trinkt Kaffee.', explanation: 'Subject, verb, object.' },
          { prompt: 'Build: I / bought / a book / yesterday', correctAnswer: 'Ich habe gestern ein Buch gekauft.', explanation: 'The bracket.' },
          { prompt: 'Build: I / have to / get up / early', correctAnswer: 'Ich muss früh aufstehen.', explanation: 'Infinitive last.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-v2-rule',
      level: 'A1',
      category: 'Sentence Structure',
      title: 'The Verb-Second (V2) Rule',
      summary: 'In German main clauses the conjugated verb always occupies exactly the second position.',
      explanation:
        'German allows almost any element — a time expression, a place, an adverb — to move to the front of the sentence for emphasis. When this happens the subject and verb swap positions to keep the verb in slot 2. This is called inversion. The rule is strict: position 2, always, no matter what is in position 1.',
      whyItMatters: 'Without V2 mastery, sentences like "Heute arbeite ich" look wrong but are perfectly natural German — and you will see them constantly.',
      quickTip: 'Count the verb position every time you write a sentence. If it is not second, something needs to move.',
      commonMistakes: [
        'Keeping the subject in first position even after a fronted element, putting the verb in third place.',
        'Confusing subordinate clauses (verb-final) with main clauses (verb-second).',
        'Thinking inversion only applies to time words — it applies to anything in position 1.',
      ],
      examples: [
        { german: 'Heute lerne ich Deutsch.', english: 'Today I am learning German.' },
        { german: 'Um 8 Uhr fährt der Bus ab.', english: 'The bus departs at 8 o\'clock.' },
        { german: 'In der Schule sprechen wir viel Deutsch.', english: 'In school we speak a lot of German.' },
        { german: 'Morgen kaufe ich ein neues Buch.', english: 'Tomorrow I am buying a new book.' },
      ],
      quiz: [
        {
          id: 'a1-v2-rule-q1',
          type: 'sentence_order',
          prompt: 'Put the words in the correct order (time word first).',
          tokens: ['Deutsch', 'Heute', 'lerne', 'ich'],
          correctAnswer: ['Heute', 'lerne', 'ich', 'Deutsch'],
          explanation: 'Heute is in position 1, so the verb lerne stays in position 2 and subject ich follows.',
        },
        {
          id: 'a1-v2-rule-q2',
          type: 'multiple_choice',
          prompt: 'Which sentence correctly applies the V2 rule after "Morgen"?',
          options: ['Morgen ich gehe zur Schule.', 'Morgen gehe ich zur Schule.', 'Morgen zur Schule ich gehe.'],
          correctAnswer: 'Morgen gehe ich zur Schule.',
          explanation: 'After Morgen (position 1), the verb gehe takes position 2, then subject ich follows.',
        },
        { id: 'a1-v2-q3', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['In Berlin ich wohne seit 2020.', 'In Berlin wohne ich seit 2020.', 'Ich in Berlin wohne seit 2020.'], correctAnswer: 'In Berlin wohne ich seit 2020.', explanation: 'The place phrase fills position 1, so the verb comes next and the subject moves behind it.' },
        { id: 'a1-v2-q4', type: 'multiple_choice', prompt: 'What counts as "position 1"?', options: ['One element, however many words', 'Exactly one word', 'Always the subject'], correctAnswer: 'One element, however many words', explanation: 'Am nächsten Montag is four words but one element. The verb still comes straight after it.' },
        { id: 'a1-v2-q5', type: 'multiple_choice', prompt: 'Choose: Heute ___ wir ins Kino.', options: ['gehen', 'wir gehen', 'gehen wir nicht'], correctAnswer: 'gehen', explanation: 'Verb in position 2, subject in position 3.' },
        { id: 'a1-v2-q6', type: 'multiple_choice', prompt: 'Where does the verb go in a yes/no question?', options: ['Position 1', 'Position 2', 'At the end'], correctAnswer: 'Position 1', explanation: 'Yes/no questions are the one case where the verb leads: Kommst du mit?' },
        { id: 'a1-v2-q7', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Weil ich müde bin, gehe ich nach Hause.', 'Weil ich bin müde, ich gehe nach Hause.', 'Weil bin ich müde, gehe ich nach Hause.'], correctAnswer: 'Weil ich müde bin, gehe ich nach Hause.', explanation: 'The weil-clause sends its verb to the end, and because that whole clause is position 1, the main clause starts with its verb.' },
        { id: 'a1-v2-q8', type: 'multiple_choice', prompt: 'Choose: Am Wochenende ___ ich lange.', options: ['schlafe', 'ich schlafe', 'schlafen'], correctAnswer: 'schlafe', explanation: 'The ending still matches ich even though the subject comes after the verb.' },
        { id: 'a1-v2-q9', type: 'fill_blank', prompt: 'Complete: Morgen ___ (fahren) ich nach Hamburg.', correctAnswer: 'fahre', explanation: 'Verb in position 2, ending matched to ich.' },
        { id: 'a1-v2-q10', type: 'fill_blank', prompt: 'Complete: Jeden Tag ___ (trinken) er Kaffee.', correctAnswer: 'trinkt', explanation: 'Time phrase first, then the verb, then the subject.' },
        { id: 'a1-v2-q11', type: 'fill_blank', prompt: 'Complete: Deshalb ___ (bleiben) wir zu Hause.', correctAnswer: 'bleiben', explanation: 'deshalb occupies position 1, so the verb follows immediately.' },
        { id: 'a1-v2-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['ich', 'Am Montag', 'zum Arzt', 'gehe'], correctAnswer: ['Am Montag', 'gehe', 'ich', 'zum Arzt'], explanation: 'Time phrase, verb, subject, then the rest.' },
        { id: 'a1-v2-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gern', 'Ich', 'Deutsch', 'lerne'], correctAnswer: ['Ich', 'lerne', 'gern', 'Deutsch'], explanation: 'Subject first here, so the verb is still second.' },
        { id: 'a1-v2-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['wir', 'ins Kino', 'Heute Abend', 'gehen'], correctAnswer: ['Heute Abend', 'gehen', 'wir', 'ins Kino'], explanation: 'Heute Abend is two words but one element in position 1.' },
      ],
      lesson: {
        overview:
          'German word order is freer than English in what may come first, and much stricter in where the verb sits. In any normal statement the conjugated verb is the second element — not the second word, the second element. Get this one rule and German sentences stop sounding foreign.',
        coreRule:
          'In a statement the conjugated verb is always the second element. Whatever occupies position 1, the verb follows it and the subject moves behind the verb.',
        detail: [
          '"Second element" is not "second word". Am nächsten Montag is one element even though it is four words: Am nächsten Montag gehe ich zum Arzt.',
          'Position 1 can be the subject (Ich gehe heute), a time phrase (Heute gehe ich), a place (In Berlin wohne ich), or an object (Den Film kenne ich).',
          'When something other than the subject opens the sentence, the subject does not disappear — it simply moves to position 3, right after the verb. This swap is called inversion.',
          'The verb ending still matches the subject wherever the subject stands: Morgen fahre ich, not Morgen fährt ich.',
          'Only the conjugated verb takes position 2. Infinitives, participles and separable prefixes go to the very end: Ich möchte heute ins Kino gehen. Ich stehe um sechs auf.',
          'Yes/no questions are the exception: the verb moves to position 1. Kommst du mit? W-questions keep the rule — the question word is position 1, the verb position 2.',
          'Subordinate clauses with weil, dass or wenn break the rule entirely: there the verb goes to the end. And if such a clause opens the sentence, it counts as position 1, so the main clause begins with its verb: Weil ich müde bin, gehe ich nach Hause.',
        ],
        patterns: [
          'Subject first: Ich | gehe | heute ins Kino.',
          'Time first: Heute | gehe | ich ins Kino.',
          'Place first: In Berlin | wohne | ich seit 2020.',
          'Yes/no question: Gehst | du | heute ins Kino?',
          'W-question: Wann | gehst | du ins Kino?',
          'Subordinate clause first: Weil ich Zeit habe, | gehe | ich ins Kino.',
        ],
        tips: [
          'Count elements, not words. If you can move a phrase as a block, it is one element.',
          'Whenever a sentence starts with a time word, expect to swap the subject and verb. It becomes automatic quickly.',
          'If you hear yourself saying "Morgen ich gehe", stop and swap — this is the most audible beginner error in German.',
        ],
        comparisons: [
          { concept: 'German V2 vs. English SVO', explanation: 'English keeps the subject first: "Tomorrow I am going." German does not: Morgen gehe ich. The verb defends its position; the subject yields.' },
          { concept: 'Statement vs. yes/no question', explanation: 'Statement puts the verb second, a yes/no question puts it first. Du kommst mit. → Kommst du mit?' },
          { concept: 'Main clause vs. subordinate clause', explanation: 'Verb second in a main clause, verb last after weil/dass/wenn. Ich bleibe zu Hause, weil ich müde bin.' },
        ],
        summary: [
          'The conjugated verb is the second element in every statement.',
          'Element ≠ word — a phrase counts as one.',
          'If something else comes first, the subject moves after the verb.',
          'Infinitives, participles and prefixes go to the end; weil/dass/wenn send the verb to the end.',
        ],
        mistakes: [
          { wrong: 'Morgen ich gehe zur Schule.', why: 'The verb must be second, so the subject moves behind it.', right: 'Morgen gehe ich zur Schule.' },
          { wrong: 'Heute fährt ich nach Köln.', why: 'The ending still follows the subject ich, wherever it stands.', right: 'Heute fahre ich nach Köln.' },
          { wrong: 'Ich möchte gehen ins Kino.', why: 'The infinitive belongs at the very end.', right: 'Ich möchte ins Kino gehen.' },
          { wrong: 'Weil ich bin müde, ich gehe nach Hause.', why: 'weil sends its verb to the end, and the fronted clause is position 1.', right: 'Weil ich müde bin, gehe ich nach Hause.' },
        ],
        checks: [
          { question: 'Where does the conjugated verb go in a statement?', answer: 'Second element.', explanation: 'Not second word — second element.' },
          { question: 'What happens to the subject when a time phrase comes first?', answer: 'It moves behind the verb.', explanation: 'Heute gehe ich — subject in position 3.' },
          { question: 'Where does the verb go in a yes/no question?', answer: 'Position 1.', explanation: 'Kommst du mit?' },
          { question: 'Where does the verb go after weil?', answer: 'At the end of the clause.', explanation: '…, weil ich müde bin.' },
        ],
        recap: [
          { front: 'Statement', back: 'Verb = 2nd element' },
          { front: 'Time/place first', back: 'Subject moves after the verb' },
          { front: 'Yes/no question', back: 'Verb = 1st' },
          { front: 'W-question', back: 'Question word 1st, verb 2nd' },
          { front: 'weil / dass / wenn', back: 'Verb goes to the END' },
          { front: 'Infinitive, participle, prefix', back: 'Always at the end' },
        ],
        choices: [
          { question: 'Which is correct?', options: ['Morgen gehe ich zur Schule.', 'Morgen ich gehe zur Schule.', 'Morgen zur Schule ich gehe.'], correctIndex: 0, explanation: 'Verb second, subject third.' },
          { question: 'Heute ___ wir ins Kino.', options: ['gehen', 'wir gehen', 'gegangen'], correctIndex: 0, explanation: 'Verb in position 2.' },
          { question: 'Which is correct?', options: ['Weil ich müde bin, gehe ich nach Hause.', 'Weil ich bin müde, ich gehe nach Hause.', 'Weil bin ich müde, gehe ich nach Hause.'], correctIndex: 0, explanation: 'Verb last after weil; fronted clause is position 1.' },
        ],
        blanks: [
          { sentence: 'Morgen ___ (fahren) ich nach Hamburg.', answer: 'fahre', explanation: 'Verb second, ending matched to ich.' },
          { sentence: 'Jeden Tag ___ (trinken) er Kaffee.', answer: 'trinkt', explanation: 'Time first, verb second, subject third.' },
          { sentence: 'Deshalb ___ (bleiben) wir zu Hause.', answer: 'bleiben', explanation: 'deshalb is position 1.' },
        ],
        builds: [
          { prompt: 'Build: tomorrow / I / go / to the doctor', correctAnswer: 'Morgen gehe ich zum Arzt.', explanation: 'Time first forces the swap.' },
          { prompt: 'Build: in Berlin / I / have lived / since 2020', correctAnswer: 'In Berlin wohne ich seit 2020.', explanation: 'Place first, verb second.' },
          { prompt: 'Build: are you coming (du) / along', correctAnswer: 'Kommst du mit?', explanation: 'Yes/no question puts the verb first and the prefix last.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-yes-no-questions',
      level: 'A1',
      category: 'Questions',
      title: 'Yes/No Questions',
      summary: 'Move the conjugated verb to position 1 to turn any statement into a yes/no question.',
      explanation:
        'Unlike English, German does not use a helper verb like do or does. Simply move the conjugated verb to the very first position and the subject follows. The answer is ja (yes) or nein (no). To contradict a negative statement or question use doch rather than ja.',
      whyItMatters: 'Yes/no questions are among the first things you use in real conversation, and getting them right without reaching for do/does is an early confidence boost.',
      quickTip: 'Take your statement, swap positions 1 and 2 (verb moves to front), add a question mark.',
      commonMistakes: [
        'Adding "Machst du" or "Tust du" instead of simply moving the verb to position 1.',
        'Forgetting to place the subject directly after the fronted verb.',
        'Saying nein in response to a negative question when you mean to agree — use doch.',
      ],
      examples: [
        { german: 'Kommst du heute?', english: 'Are you coming today?' },
        { german: 'Sprichst du Deutsch?', english: 'Do you speak German?' },
        { german: 'Hat sie einen Bruder?', english: 'Does she have a brother?' },
        { german: 'Arbeiten Sie morgen?', english: 'Are you working tomorrow?' },
      ],
      quiz: [
        {
          id: 'a1-yes-no-questions-q1',
          type: 'multiple_choice',
          prompt: 'How do you turn "Du trinkst Kaffee." into a yes/no question?',
          options: ['Du trinkst Kaffee?', 'Trinkst du Kaffee?', 'Machst du Kaffee trinken?'],
          correctAnswer: 'Trinkst du Kaffee?',
          explanation: 'Move the verb trinkst to position 1, then place the subject du after it.',
        },
        {
          id: 'a1-yes-no-questions-q2',
          type: 'fill_blank',
          prompt: '___ du morgen frei? (haben)',
          correctAnswer: 'Hast',
          explanation: 'haben conjugated for du is hast, and in a question it moves to position 1.',
        },
        { id: 'a1-jn-q3', type: 'multiple_choice', prompt: 'Choose: ___ Sie aus Deutschland?', options: ['Kommen', 'Kommt', 'Kommst'], correctAnswer: 'Kommen', explanation: 'Formal Sie takes -en, and the verb leads the question.' },
        { id: 'a1-jn-q4', type: 'multiple_choice', prompt: 'Which sentence is a correct yes/no question?', options: ['Du kommst morgen?', 'Kommst du morgen?', 'Morgen kommst du?'], correctAnswer: 'Kommst du morgen?', explanation: 'The verb must be first. The other two are statements — usable as questions in speech with rising intonation, but not the standard form.' },
        { id: 'a1-jn-q5', type: 'multiple_choice', prompt: 'Choose: ___ ihr schon fertig?', options: ['Seid', 'Sind', 'Bist'], correctAnswer: 'Seid', explanation: 'ihr seid, with the verb moved to position 1.' },
        { id: 'a1-jn-q6', type: 'multiple_choice', prompt: 'Choose: ___ du gestern im Kino?', options: ['Warst', 'Warest', 'Bist'], correctAnswer: 'Warst', explanation: 'The past of sein for du is warst — used in speech instead of the Perfekt.' },
        { id: 'a1-jn-q7', type: 'multiple_choice', prompt: 'How do you answer "Hast du keine Zeit?" if you DO have time?', options: ['Doch.', 'Ja.', 'Nein.'], correctAnswer: 'Doch.', explanation: 'German has a third answer word: doch contradicts a negative question. Ja cannot do this job.' },
        { id: 'a1-jn-q8', type: 'multiple_choice', prompt: 'Choose: ___ du mir bitte helfen?', options: ['Kannst', 'Kann', 'Könnt'], correctAnswer: 'Kannst', explanation: 'du kannst, verb first, and the infinitive helfen closes the question.' },
        { id: 'a1-jn-q9', type: 'multiple_choice', prompt: 'Where does a separable prefix go in a yes/no question?', options: ['At the very end', 'Straight after the verb', 'In first position'], correctAnswer: 'At the very end', explanation: 'Kommst du heute Abend mit? The prefix mit still closes the sentence.' },
        { id: 'a1-jn-q10', type: 'fill_blank', prompt: 'Complete: ___ ihr am Wochenende zu Hause? (sein)', correctAnswer: 'Seid', explanation: 'ihr seid, verb in position 1.' },
        { id: 'a1-jn-q11', type: 'fill_blank', prompt: 'Complete: ___ du Deutsch? (sprechen)', correctAnswer: 'Sprichst', explanation: 'sprechen is irregular in the du form: sprichst.' },
        { id: 'a1-jn-q12', type: 'fill_blank', prompt: 'Complete: ___ Sie mir bitte helfen? (können)', correctAnswer: 'Können', explanation: 'The polite request form: modal first, infinitive last.' },
        { id: 'a1-jn-q13', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['mit', 'du', 'Kommst', 'heute'], correctAnswer: ['Kommst', 'du', 'heute', 'mit'], explanation: 'Verb first, subject second, prefix last.' },
        { id: 'a1-jn-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['Sie', 'Haben', 'Zeit', 'morgen'], correctAnswer: ['Haben', 'Sie', 'morgen', 'Zeit'], explanation: 'Verb, subject, time, then the object.' },
      ],
      lesson: {
        overview:
          'A yes/no question has no question word, so nothing occupies position 1 — and the verb moves there instead. That single change is the whole rule. What makes German slightly richer than English here is that it has three possible answers, not two.',
        coreRule:
          'Conjugated verb (position 1) + subject (position 2) + rest. Kommst du mit?',
        detail: [
          'Take a statement, move the verb to the front, and you have the question: Du kommst mit. → Kommst du mit?',
          'The verb ending still matches the subject: Kommst du? but Kommt ihr? The move does not change the conjugation.',
          'Infinitives, participles and separable prefixes still close the sentence: Kannst du mir helfen? Hast du gut geschlafen? Kommst du mit?',
          'German answers such questions with ja, nein — or doch. doch is used to contradict a negative question: Hast du keine Zeit? — Doch! (Yes, I do.) English has no single word for this.',
          'Answering a negative question with ja is ambiguous and usually wrong; if you mean to contradict it, the word must be doch.',
          'In casual speech a statement with rising intonation also works as a question — Du kommst mit? — but the verb-first form is the standard one and the one to produce.',
          'Modal verbs make polite requests in exactly this shape: Können Sie mir helfen? Darf ich hier sitzen?',
        ],
        patterns: [
          'Simple: Kommst du? · Arbeitet er? · Seid ihr fertig?',
          'With a modal: Kannst du mir helfen? · Möchten Sie einen Kaffee?',
          'Perfekt: Hast du gut geschlafen? · Bist du schon angekommen?',
          'Separable: Kommst du heute Abend mit?',
          'Answering: Ja. / Nein. / Doch! (to contradict a negative)',
        ],
        tips: [
          'Build it from the statement — say the sentence, then move the verb to the front. It is faster than assembling from scratch.',
          'Practise doch deliberately. Learners who never use it end up agreeing with negative questions by accident.',
          'For polite requests, reach for Können Sie …? or Könnten Sie …? — the same structure does the work.',
        ],
        comparisons: [
          { concept: 'Yes/no vs. W-question', explanation: 'No question word means the verb takes position 1: Kommst du? With a question word the verb is second: Wann kommst du?' },
          { concept: 'ja vs. doch', explanation: 'ja agrees with a positive question; doch contradicts a negative one. Hast du Zeit? — Ja. Hast du keine Zeit? — Doch.' },
          { concept: 'German vs. English question formation', explanation: 'English needs a helper verb: "Do you come?" German simply moves the main verb: Kommst du?' },
        ],
        summary: [
          'Verb first, subject second.',
          'Conjugation is unchanged by the move.',
          'Infinitives, participles and prefixes still go last.',
          'Three answers: ja, nein, doch.',
        ],
        mistakes: [
          { wrong: 'Du kommst morgen?', why: 'Standard form puts the verb first, though this works in casual speech.', right: 'Kommst du morgen?' },
          { wrong: 'Tust du sprechen Deutsch?', why: 'German needs no helper verb; the main verb moves.', right: 'Sprichst du Deutsch?' },
          { wrong: 'Kommst du mit heute?', why: 'The separable prefix has to close the sentence.', right: 'Kommst du heute mit?' },
          { wrong: 'Hast du keine Zeit? — Ja.', why: 'To contradict a negative question, German uses doch.', right: 'Hast du keine Zeit? — Doch.' },
        ],
        checks: [
          { question: 'Where does the verb go?', answer: 'Position 1.', explanation: 'Nothing else occupies it.' },
          { question: 'How do you contradict "Hast du keine Zeit?"', answer: 'Doch.', explanation: 'ja would be ambiguous.' },
          { question: 'Where does a separable prefix go?', answer: 'At the very end.', explanation: 'Kommst du heute mit?' },
          { question: 'Does the verb ending change when it moves forward?', answer: 'No.', explanation: 'It still matches the subject: Kommst du? / Kommt ihr?' },
        ],
        recap: [
          { front: 'Structure', back: 'Verb + subject + rest' },
          { front: 'Du kommst mit. →', back: 'Kommst du mit?' },
          { front: 'Answer: positive question', back: 'Ja / Nein' },
          { front: 'Answer: negative question, contradicting', back: 'Doch!' },
          { front: 'With a modal', back: 'Kannst du mir helfen? — infinitive last' },
          { front: 'Separable prefix', back: 'Still closes the sentence' },
        ],
        choices: [
          { question: '___ Sie aus Deutschland?', options: ['Kommen', 'Kommt', 'Kommst'], correctIndex: 0, explanation: 'Formal Sie takes -en.' },
          { question: 'How do you answer "Hast du keine Zeit?" if you DO have time?', options: ['Doch.', 'Ja.', 'Nein.'], correctIndex: 0, explanation: 'doch contradicts a negative question.' },
          { question: '___ du mir bitte helfen?', options: ['Kannst', 'Kann', 'Könnt'], correctIndex: 0, explanation: 'du kannst, infinitive last.' },
        ],
        blanks: [
          { sentence: '___ ihr am Wochenende zu Hause? (sein)', answer: 'Seid', explanation: 'ihr seid.' },
          { sentence: '___ du Deutsch? (sprechen)', answer: 'Sprichst', explanation: 'Irregular du form.' },
          { sentence: '___ Sie mir bitte helfen? (können)', answer: 'Können', explanation: 'Polite request.' },
        ],
        builds: [
          { prompt: 'Build: are you (du) / coming along / today', correctAnswer: 'Kommst du heute mit?', explanation: 'Verb first, prefix last.' },
          { prompt: 'Build: do you (formal) / have time / tomorrow', correctAnswer: 'Haben Sie morgen Zeit?', explanation: 'Verb, subject, time, object.' },
          { prompt: 'Build: did you (du) / sleep well', correctAnswer: 'Hast du gut geschlafen?', explanation: 'Auxiliary first, participle last.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-w-questions',
      level: 'A1',
      category: 'Questions',
      title: 'W-Questions',
      summary: 'Use question words (Wer, Was, Wo, Wann, Wie, Warum, Woher, Wohin) in position 1 with the verb in position 2.',
      explanation:
        'German question words all begin with W. The question word takes position 1, the conjugated verb takes position 2, and the subject follows. Wo asks about location, Wohin asks about direction to a place, and Woher asks about origin — these three must be kept distinct.',
      whyItMatters: 'W-questions let you gather all the basic information you need in a conversation and are used every single day.',
      quickTip: 'Wo? (where at) vs Wohin? (where to) vs Woher? (where from) — learn them as a trio.',
      commonMistakes: [
        'Mixing up Wo and Wohin: "Wo gehst du?" is wrong — use "Wohin gehst du?"',
        'Putting the subject before the verb after the question word.',
        'Translating "what kind of" as just Was instead of Was für ein/e.',
      ],
      examples: [
        { german: 'Wer ist das?', english: 'Who is that?' },
        { german: 'Was machst du?', english: 'What are you doing?' },
        { german: 'Wo wohnst du?', english: 'Where do you live?' },
        { german: 'Wann kommt der Bus?', english: 'When does the bus come?' },
        { german: 'Wie heißt du?', english: 'What is your name?' },
      ],
      quiz: [
        {
          id: 'a1-w-questions-q1',
          type: 'multiple_choice',
          prompt: 'Which question word asks about a destination (direction to a place)?',
          options: ['Wo', 'Woher', 'Wohin'],
          correctAnswer: 'Wohin',
          explanation: 'Wohin asks where someone is going TO. Wo asks about location, Woher asks about origin.',
        },
        {
          id: 'a1-w-questions-q2',
          type: 'sentence_order',
          prompt: 'Arrange into a correct W-question.',
          tokens: ['du', 'Wie', 'heißt'],
          correctAnswer: ['Wie', 'heißt', 'du'],
          explanation: 'Question word Wie in position 1, verb heißt in position 2, subject du after.',
        },
        { id: 'a1-wq-q3', type: 'multiple_choice', prompt: 'Choose: ___ kostet das Ticket?', options: ['Was', 'Wo', 'Wer'], correctAnswer: 'Was', explanation: 'Prices are asked with Was or Wie viel — never Wo.' },
        { id: 'a1-wq-q4', type: 'multiple_choice', prompt: 'Choose: ___ ist dein Lehrer?', options: ['Wer', 'Was', 'Wie'], correctAnswer: 'Wer', explanation: 'Wer asks about a person as the subject.' },
        { id: 'a1-wq-q5', type: 'multiple_choice', prompt: 'Choose: ___ Uhr ist es?', options: ['Wie viel', 'Was für', 'Welche'], correctAnswer: 'Wie viel', explanation: 'The fixed phrase is Wie viel Uhr ist es? — or simply Wie spät ist es?' },
        { id: 'a1-wq-q6', type: 'multiple_choice', prompt: 'Choose: ___ kommst du nicht mit?', options: ['Warum', 'Wohin', 'Wann'], correctAnswer: 'Warum', explanation: 'Warum asks for a reason; the answer usually starts with weil.' },
        { id: 'a1-wq-q7', type: 'multiple_choice', prompt: 'Which question asks about a destination?', options: ['Wohin gehst du?', 'Wo bist du?', 'Woher kommst du?'], correctAnswer: 'Wohin gehst du?', explanation: 'wohin = where to. wo = where at, woher = where from.' },
        { id: 'a1-wq-q8', type: 'multiple_choice', prompt: 'Choose: ___ hast du gestern gemacht?', options: ['Was', 'Wer', 'Wie'], correctAnswer: 'Was', explanation: 'Was asks about a thing or an action.' },
        { id: 'a1-wq-q9', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Wann du kommst?', 'Wann kommst du?', 'Wann kommen du?'], correctAnswer: 'Wann kommst du?', explanation: 'Question word first, verb second, subject third — the same V2 rule as in statements.' },
        { id: 'a1-wq-q10', type: 'fill_blank', prompt: 'Complete: ___ alt bist du?', correctAnswer: 'Wie', explanation: 'Wie alt is one question phrase occupying position 1.' },
        { id: 'a1-wq-q11', type: 'fill_blank', prompt: 'Complete: ___ wohnst du? — In Hamburg.', correctAnswer: 'Wo', explanation: 'The answer is a location, so Wo.' },
        { id: 'a1-wq-q12', type: 'fill_blank', prompt: 'Complete: ___ Sprachen sprichst du?', correctAnswer: 'Welche', explanation: 'Welche asks which ones out of a set; die Sprachen is plural.' },
        { id: 'a1-wq-q13', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['du', 'Woher', 'kommst'], correctAnswer: ['Woher', 'kommst', 'du'], explanation: 'Question word, verb, subject.' },
        { id: 'a1-wq-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['der Kurs', 'Wann', 'an', 'fängt'], correctAnswer: ['Wann', 'fängt', 'der Kurs', 'an'], explanation: 'The separable prefix an still goes to the very end.' },
      ],
      lesson: {
        overview:
          'A W-question asks for information rather than yes or no. The structure never varies: question word first, conjugated verb second, subject third. It is the same second-position rule that governs statements, so nothing new has to be learned about word order — only the question words themselves.',
        coreRule:
          'W-word (position 1) + conjugated verb (position 2) + subject (position 3) + rest.',
        detail: [
          'The core set: wer (who), was (what), wo (where), wohin (where to), woher (where from), wann (when), warum (why), wie (how), wie viel / wie viele (how much/many), welcher (which).',
          'Some question words form a phrase with the next word, and the whole phrase counts as position 1: Wie alt bist du? Wie viel Uhr ist es? Welchen Zug nimmst du?',
          'wer changes by case like a der-word: wer (subject), wen (accusative), wem (dative). Wer ist das? Wen siehst du? Wem hilfst du?',
          'welcher also takes der-word endings and asks for a choice from a known set: Welches Buch? Welche Sprachen?',
          'was für ein asks what kind of, not which one: Was für ein Auto hast du? The ein still declines normally.',
          'Separable prefixes and infinitives still go to the very end, exactly as in a statement: Wann fängt der Kurs an? Was möchtest du trinken?',
          'The three-way wo / wohin / woher split has no equivalent in English, which is why it needs separate attention — see the dedicated topic.',
        ],
        patterns: [
          'Wer ist das? · Was machst du? · Wo wohnst du?',
          'Wann kommst du? · Warum lernst du Deutsch? · Wie heißt du?',
          'Phrase in position 1: Wie alt bist du? · Wie viel kostet das?',
          'With a separable verb: Wann fängt der Kurs an?',
          'With a modal: Was möchtest du trinken?',
        ],
        tips: [
          'Learn the W-words as a block — almost all of them start with w, which makes them easy to chant.',
          'If the question word brings a companion (wie alt, wie viel, welchen Zug), treat the pair as one unit and put the verb straight after it.',
          'When you get stuck, remember it is the same skeleton as a statement — only position 1 has changed.',
        ],
        comparisons: [
          { concept: 'W-question vs. yes/no question', explanation: 'A W-question puts the verb second because the question word is first. A yes/no question has nothing in position 1, so the verb leads: Kommst du?' },
          { concept: 'wer vs. wen vs. wem', explanation: 'Same word, three cases. Wer kommt? (subject) · Wen siehst du? (accusative) · Wem gehört das? (dative).' },
          { concept: 'welcher vs. was für ein', explanation: 'welcher picks from a known set — Welches Hemd? was für ein asks what type — Was für ein Hemd suchen Sie?' },
        ],
        summary: [
          'W-word, verb, subject — always in that order.',
          'A question phrase such as wie alt counts as one element.',
          'wer declines: wer / wen / wem.',
          'Prefixes and infinitives still close the sentence.',
        ],
        mistakes: [
          { wrong: 'Wann du kommst?', why: 'The verb must be second, so the subject comes after it.', right: 'Wann kommst du?' },
          { wrong: 'Wo gehst du?', why: 'A destination needs wohin, not wo.', right: 'Wohin gehst du?' },
          { wrong: 'Wer siehst du?', why: 'As an object it must be wen.', right: 'Wen siehst du?' },
          { wrong: 'Wann der Kurs anfängt?', why: 'That is subordinate word order; a direct question keeps the verb second.', right: 'Wann fängt der Kurs an?' },
        ],
        checks: [
          { question: 'Where does the verb go in a W-question?', answer: 'Second position.', explanation: 'Straight after the question word.' },
          { question: 'Which word asks about a destination?', answer: 'wohin', explanation: 'wo is a location, woher an origin.' },
          { question: 'What is the accusative of wer?', answer: 'wen', explanation: 'Wen siehst du?' },
          { question: 'How many elements is "Wie alt"?', answer: 'One.', explanation: 'The whole phrase fills position 1.' },
        ],
        recap: [
          { front: 'wer / wen / wem', back: 'who — subject / accusative / dative' },
          { front: 'wo / wohin / woher', back: 'where at / where to / where from' },
          { front: 'wann', back: 'when' },
          { front: 'warum', back: 'why — answered with weil' },
          { front: 'wie viel / wie viele', back: 'how much / how many' },
          { front: 'welcher', back: 'which one, from a known set' },
          { front: 'Structure', back: 'W-word + verb + subject' },
        ],
        choices: [
          { question: '___ kostet das Ticket?', options: ['Was', 'Wo', 'Wer'], correctIndex: 0, explanation: 'Prices take Was or Wie viel.' },
          { question: '___ kommst du nicht mit?', options: ['Warum', 'Wohin', 'Wann'], correctIndex: 0, explanation: 'Asking for a reason.' },
          { question: 'Which is correct?', options: ['Wann kommst du?', 'Wann du kommst?', 'Wann kommen du?'], correctIndex: 0, explanation: 'Verb second.' },
        ],
        blanks: [
          { sentence: '___ alt bist du?', answer: 'Wie', explanation: 'Wie alt is one phrase.' },
          { sentence: '___ wohnst du? — In Hamburg.', answer: 'Wo', explanation: 'A location.' },
          { sentence: '___ Sprachen sprichst du?', answer: 'Welche', explanation: 'Choice from a set, plural.' },
        ],
        builds: [
          { prompt: 'Build: where / do you (du) / come from', correctAnswer: 'Woher kommst du?', explanation: 'Origin takes woher.' },
          { prompt: 'Build: when / does the course / start', correctAnswer: 'Wann fängt der Kurs an?', explanation: 'Prefix goes last.' },
          { prompt: 'Build: how old / are / you (formal)', correctAnswer: 'Wie alt sind Sie?', explanation: 'Wie alt is one element.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-nicht-negation',
      level: 'A1',
      category: 'Negation',
      title: 'Negation with nicht',
      summary: 'nicht negates verbs, adjectives, adverbs, and definite-article nouns.',
      explanation:
        'nicht is the most flexible negation word. When negating the whole sentence it usually goes near the end. When negating a specific adjective or adverb it goes directly before that element. nicht does not replace articles — use kein for that.',
      whyItMatters: 'Without nicht you cannot express that something is false, wrong, or absent — it is one of the first words every beginner must master.',
      quickTip: 'When in doubt, place nicht at the very end of the clause — that is correct in the majority of simple sentences.',
      commonMistakes: [
        'Placing nicht before the verb when negating the whole sentence — it usually goes at the end or before the complement.',
        'Using kein where nicht is needed (kein only works with nouns replacing an article).',
        'Forgetting that nicht before a predicate adjective is perfectly correct: Das ist nicht schwer.',
      ],
      examples: [
        { german: 'Ich lerne heute nicht.', english: 'I am not learning today.' },
        { german: 'Das ist nicht schwer.', english: 'That is not difficult.' },
        { german: 'Sie arbeitet nicht hier.', english: 'She does not work here.' },
        { german: 'Ich kenne ihn nicht.', english: 'I do not know him.' },
      ],
      quiz: [
        {
          id: 'a1-nicht-negation-q1',
          type: 'multiple_choice',
          prompt: 'Which sentence correctly negates "Ich gehe ins Kino."?',
          options: ['Nicht ich gehe ins Kino.', 'Ich gehe nicht ins Kino.', 'Ich gehe ins nicht Kino.'],
          correctAnswer: 'Ich gehe nicht ins Kino.',
          explanation: 'nicht goes before the prepositional phrase (ins Kino) when negating the action.',
        },
        {
          id: 'a1-nicht-negation-q2',
          type: 'fill_blank',
          prompt: 'Das ist ___ richtig.',
          correctAnswer: 'nicht',
          explanation: 'To negate the predicate adjective richtig, place nicht directly before it.',
        },
        { id: 'a1-nicht-q3', type: 'multiple_choice', prompt: 'Choose: Ich komme heute ___.', options: ['nicht', 'kein', 'keine'], correctAnswer: 'nicht', explanation: 'There is no noun to negate — the verb is being denied, so nicht, and it goes last.' },
        { id: 'a1-nicht-q4', type: 'multiple_choice', prompt: 'Where does nicht go when it negates the whole sentence?', options: ['As late as possible', 'Directly after the subject', 'At the very start'], correctAnswer: 'As late as possible', explanation: 'Ich arbeite heute nicht. It moves to the end, but stops before certain elements.' },
        { id: 'a1-nicht-q5', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich gehe nicht ins Kino.', 'Ich gehe ins Kino nicht.', 'Ich nicht gehe ins Kino.'], correctAnswer: 'Ich gehe nicht ins Kino.', explanation: 'nicht stands before a prepositional phrase of place, not after it.' },
        { id: 'a1-nicht-q6', type: 'multiple_choice', prompt: 'Choose: Der Film war ___ gut.', options: ['nicht', 'kein', 'keinen'], correctAnswer: 'nicht', explanation: 'Adjectives are negated with nicht, placed directly in front.' },
        { id: 'a1-nicht-q7', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich habe nicht gearbeitet.', 'Ich habe gearbeitet nicht.', 'Ich nicht habe gearbeitet.'], correctAnswer: 'Ich habe nicht gearbeitet.', explanation: 'nicht comes before the participle, which must stay at the very end.' },
        { id: 'a1-nicht-q8', type: 'multiple_choice', prompt: 'Choose: Ich kann heute ___ kommen.', options: ['nicht', 'kein', 'nichts'], correctAnswer: 'nicht', explanation: 'nicht sits before the infinitive, which closes the sentence.' },
        { id: 'a1-nicht-q9', type: 'multiple_choice', prompt: 'What does nicht come before?', options: ['Adjectives, infinitives, participles and place phrases', 'Only nouns', 'Only verbs'], correctAnswer: 'Adjectives, infinitives, participles and place phrases', explanation: 'These four block nicht from travelling further right.' },
        { id: 'a1-nicht-q10', type: 'fill_blank', prompt: 'Complete: Ich verstehe dich ___.', correctAnswer: 'nicht', explanation: 'Pronoun objects come before nicht, so it lands at the end.' },
        { id: 'a1-nicht-q11', type: 'fill_blank', prompt: 'Complete: Sie wohnt ___ in Berlin.', correctAnswer: 'nicht', explanation: 'Before a place phrase.' },
        { id: 'a1-nicht-q12', type: 'fill_blank', prompt: 'Complete: Das Zimmer ist ___ groß.', correctAnswer: 'nicht', explanation: 'Directly before the adjective.' },
        { id: 'a1-nicht-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['nicht', 'Ich', 'heute', 'arbeite'], correctAnswer: ['Ich', 'arbeite', 'heute', 'nicht'], explanation: 'Nothing blocks it, so nicht goes last.' },
        { id: 'a1-nicht-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['ins Kino', 'gehe', 'nicht', 'Ich'], correctAnswer: ['Ich', 'gehe', 'nicht', 'ins Kino'], explanation: 'The place phrase blocks nicht, so it stands in front of it.' },
      ],
      lesson: {
        overview:
          'German has two negation words and choosing between them is a decision A1 learners make constantly. nicht is the one for everything that is not a noun — verbs, adjectives, adverbs, whole sentences. Its difficulty is not the word but the position.',
        coreRule:
          'Use nicht for verbs, adjectives, adverbs and whole sentences. It moves as far right as it can, but stops in front of adjectives, infinitives, participles, separable prefixes and place phrases.',
        detail: [
          'To negate a whole sentence, nicht goes as late as possible: Ich arbeite heute nicht.',
          'It stops before a predicate adjective: Das ist nicht richtig. Der Film war nicht gut.',
          'It stops before an infinitive or participle, because those must close the sentence: Ich kann nicht kommen. Ich habe nicht gearbeitet.',
          'It stops before a separable prefix: Ich stehe nicht auf.',
          'It stops before a prepositional phrase of place: Ich gehe nicht ins Kino, not Ich gehe ins Kino nicht.',
          'Pronoun objects come BEFORE nicht: Ich verstehe dich nicht. Noun objects with a definite article also come before it: Ich kenne den Mann nicht.',
          'To negate one specific word rather than the sentence, put nicht directly in front of that word: Ich komme nicht heute, sondern morgen.',
        ],
        patterns: [
          'Whole sentence: Ich arbeite heute nicht.',
          'Adjective: Das ist nicht richtig.',
          'Infinitive: Ich kann heute nicht kommen.',
          'Participle: Ich habe nicht gearbeitet.',
          'Place: Ich gehe nicht ins Kino.',
          'Pronoun object: Ich verstehe dich nicht.',
          'Contrast: Nicht heute, sondern morgen.',
        ],
        tips: [
          'Start by putting nicht at the end, then move it left only if an adjective, infinitive, participle, prefix or place phrase blocks it.',
          'If you want to deny one particular word, park nicht right in front of that word — position carries meaning here.',
          'Say Ich verstehe dich nicht out loud until the pronoun-before-nicht order feels automatic.',
        ],
        comparisons: [
          { concept: 'nicht vs. kein', explanation: 'kein negates a noun that has ein or no article: Ich habe kein Auto. nicht negates everything else: Ich fahre nicht.' },
          { concept: 'nicht ins Kino vs. ins Kino nicht', explanation: 'Only the first is correct. A place phrase blocks nicht from moving past it.' },
          { concept: 'Sentence negation vs. word negation', explanation: 'Ich komme heute nicht denies coming. Ich komme nicht heute denies the day, and usually invites a sondern.' },
        ],
        summary: [
          'nicht for verbs, adjectives, adverbs and whole sentences.',
          'Push it right, but stop before adjective, infinitive, participle, prefix or place.',
          'Pronoun and definite objects come before nicht.',
          'Put nicht directly in front of a word to deny just that word.',
        ],
        mistakes: [
          { wrong: 'Ich gehe ins Kino nicht.', why: 'A place phrase blocks nicht; it must come before it.', right: 'Ich gehe nicht ins Kino.' },
          { wrong: 'Ich nicht arbeite heute.', why: 'nicht never sits between subject and verb.', right: 'Ich arbeite heute nicht.' },
          { wrong: 'Ich habe gearbeitet nicht.', why: 'The participle has to close the sentence, so nicht goes before it.', right: 'Ich habe nicht gearbeitet.' },
          { wrong: 'Ich habe nicht Zeit.', why: 'Zeit is a noun with no article, so it takes kein.', right: 'Ich habe keine Zeit.' },
        ],
        checks: [
          { question: 'What does nicht negate?', answer: 'Verbs, adjectives, adverbs and whole sentences.', explanation: 'Nouns take kein.' },
          { question: 'Where does nicht stand in Ich gehe ___ ins Kino?', answer: 'Before ins Kino.', explanation: 'Place phrases block it.' },
          { question: 'Where does nicht go with a participle?', answer: 'Before it.', explanation: 'Ich habe nicht gearbeitet.' },
          { question: 'How do you negate just one word?', answer: 'Put nicht directly in front of it.', explanation: 'Nicht heute, sondern morgen.' },
        ],
        recap: [
          { front: 'Whole sentence', back: 'nicht as far right as possible' },
          { front: 'Before an adjective', back: 'Das ist nicht richtig' },
          { front: 'Before an infinitive', back: 'Ich kann nicht kommen' },
          { front: 'Before a participle', back: 'Ich habe nicht gearbeitet' },
          { front: 'Before a place phrase', back: 'Ich gehe nicht ins Kino' },
          { front: 'Pronoun object', back: 'comes BEFORE nicht — Ich verstehe dich nicht' },
        ],
        choices: [
          { question: 'Ich komme heute ___.', options: ['nicht', 'kein', 'keine'], correctIndex: 0, explanation: 'No noun to negate.' },
          { question: 'Which is correct?', options: ['Ich gehe nicht ins Kino.', 'Ich gehe ins Kino nicht.', 'Ich nicht gehe ins Kino.'], correctIndex: 0, explanation: 'Place phrases block nicht.' },
          { question: 'Der Film war ___ gut.', options: ['nicht', 'kein', 'keinen'], correctIndex: 0, explanation: 'Adjectives take nicht.' },
        ],
        blanks: [
          { sentence: 'Ich verstehe dich ___.', answer: 'nicht', explanation: 'Pronoun object comes first.' },
          { sentence: 'Sie wohnt ___ in Berlin.', answer: 'nicht', explanation: 'Before the place phrase.' },
          { sentence: 'Das Zimmer ist ___ groß.', answer: 'nicht', explanation: 'Before the adjective.' },
        ],
        builds: [
          { prompt: 'Build: I / am not working / today', correctAnswer: 'Ich arbeite heute nicht.', explanation: 'Nothing blocks it, so nicht goes last.' },
          { prompt: 'Build: I / am not going / to the cinema', correctAnswer: 'Ich gehe nicht ins Kino.', explanation: 'Place phrase blocks it.' },
          { prompt: 'Build: I / do not understand / you (du)', correctAnswer: 'Ich verstehe dich nicht.', explanation: 'Pronoun before nicht.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-kein-negation',
      level: 'A1',
      category: 'Negation',
      title: 'Negation with kein / keine',
      summary: 'kein replaces ein/eine (and the zero article) to negate nouns.',
      explanation:
        'Where English says "not a" or "no," German uses kein. It declines exactly like the indefinite article ein: kein (masculine/neuter nominative), keine (feminine nominative), keine (plural). Use kein instead of nicht whenever the noun has an indefinite article or no article at all.',
      whyItMatters: 'Confusing kein and nicht is one of the most common beginner errors — getting it right immediately makes negation sound natural.',
      quickTip: 'If you can put ein/eine before the noun, use kein/keine to negate it.',
      commonMistakes: [
        'Saying "Ich habe nicht Hunger" instead of "Ich habe keinen Hunger."',
        'Forgetting that kein agrees with gender: kein Mann, keine Frau, kein Kind.',
        'Using kein with a definite article noun — say "Ich kenne den Mann nicht," not kein.',
      ],
      examples: [
        { german: 'Ich habe kein Geld.', english: 'I have no money.' },
        { german: 'Das ist keine gute Idee.', english: 'That is not a good idea.' },
        { german: 'Hier gibt es keine Parkplätze.', english: 'There are no parking spaces here.' },
        { german: 'Ich trinke keinen Alkohol.', english: 'I do not drink alcohol.' },
      ],
      quiz: [
        {
          id: 'a1-kein-negation-q1',
          type: 'multiple_choice',
          prompt: 'Which is correct? "Ich habe ___ Zeit."',
          options: ['keine', 'nicht', 'kein'],
          correctAnswer: 'keine',
          explanation: 'Zeit is feminine, so the form is keine (replacing eine Zeit).',
        },
        {
          id: 'a1-kein-negation-q2',
          type: 'fill_blank',
          prompt: 'Er hat ___ Auto. (He has no car.)',
          correctAnswer: 'kein',
          explanation: 'Auto is neuter, so use kein (like ein but negated).',
        },
        { id: 'a1-kein-q3', type: 'multiple_choice', prompt: 'Choose: Ich habe ___ Zeit.', options: ['keine', 'kein', 'nicht'], correctAnswer: 'keine', explanation: 'die Zeit is feminine, so kein takes -e. Nouns without an article take kein, never nicht.' },
        { id: 'a1-kein-q4', type: 'multiple_choice', prompt: 'Choose: Ich habe ___ Bruder.', options: ['keinen', 'kein', 'keine'], correctAnswer: 'keinen', explanation: 'der Bruder is masculine and haben takes the accusative: keinen.' },
        { id: 'a1-kein-q5', type: 'multiple_choice', prompt: 'When do you use kein instead of nicht?', options: ['Before a noun with ein or no article', 'Before any noun', 'Before adjectives'], correctAnswer: 'Before a noun with ein or no article', explanation: 'A noun with der/die/das takes nicht: Ich kenne den Mann nicht.' },
        { id: 'a1-kein-q6', type: 'multiple_choice', prompt: 'Choose: Das ist ___ Problem.', options: ['kein', 'keine', 'nicht'], correctAnswer: 'kein', explanation: 'das Problem is neuter, and after sein it stays nominative: kein Problem.' },
        { id: 'a1-kein-q7', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich kenne den Mann nicht.', 'Ich kenne keinen Mann nicht.', 'Ich kenne den Mann kein.'], correctAnswer: 'Ich kenne den Mann nicht.', explanation: 'A definite article means nicht, not kein — kein only replaces ein or no article at all.' },
        { id: 'a1-kein-q8', type: 'multiple_choice', prompt: 'Choose the plural: Ich habe ___ Geschwister.', options: ['keine', 'kein', 'keinen'], correctAnswer: 'keine', explanation: 'kein has a plural form even though ein does not: keine.' },
        { id: 'a1-kein-q9', type: 'multiple_choice', prompt: 'What endings does kein take?', options: ['The same as ein, plus a plural form', 'The same as der/die/das', 'No endings at all'], correctAnswer: 'The same as ein, plus a plural form', explanation: 'kein/keine/kein, keinen in the masculine accusative — and keine in the plural, which ein lacks.' },
        { id: 'a1-kein-q10', type: 'fill_blank', prompt: 'Complete: Ich trinke ___ Alkohol.', correctAnswer: 'keinen', explanation: 'der Alkohol is masculine and it is the object: keinen.' },
        { id: 'a1-kein-q11', type: 'fill_blank', prompt: 'Complete: Wir haben ___ Milch mehr.', correctAnswer: 'keine', explanation: 'die Milch is feminine and unchanged in the accusative.' },
        { id: 'a1-kein-q12', type: 'fill_blank', prompt: 'Complete: Sie hat ___ Geld dabei.', correctAnswer: 'kein', explanation: 'das Geld is neuter and unchanged in the accusative.' },
        { id: 'a1-kein-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['keine', 'Ich', 'Zeit', 'habe'], correctAnswer: ['Ich', 'habe', 'keine', 'Zeit'], explanation: 'kein stands directly in front of the noun it negates.' },
        { id: 'a1-kein-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['Problem', 'Das', 'kein', 'ist'], correctAnswer: ['Das', 'ist', 'kein', 'Problem'], explanation: 'After sein the form stays nominative: kein Problem.' },
      ],
      lesson: {
        overview:
          'kein is the negative article. It is the word you need whenever you are denying a noun that would otherwise have ein or no article at all. Structurally it is easy — it copies ein exactly — so the real work is knowing when to reach for it instead of nicht.',
        coreRule:
          'Use kein before a noun that has ein or no article. It takes the same endings as ein, plus a plural form: kein / keine / kein · keinen (masc. acc.) · keine (plural).',
        detail: [
          'kein is used when the positive sentence would have ein: Ich habe ein Auto → Ich habe kein Auto.',
          'It is also used when the positive sentence has no article at all, which covers most uncountable nouns: Ich habe Zeit → Ich habe keine Zeit.',
          'If the noun has der, die or das, you cannot use kein. Use nicht instead: Ich kenne den Mann nicht.',
          'Endings copy ein exactly: kein Mann, keine Frau, kein Kind — and keinen Mann in the accusative.',
          'kein has one thing ein does not: a plural. Ich habe keine Geschwister. There is no positive counterpart, because plural nouns simply drop the article.',
          'kein stands immediately before its noun and moves with it. Ich habe heute keine Zeit — kein does not drift to the end the way nicht does.',
          'Common set phrases use it: kein Problem, keine Ahnung, keine Zeit, kein Geld.',
        ],
        patterns: [
          'Masculine: Ich habe keinen Hund.',
          'Feminine: Ich habe keine Zeit.',
          'Neuter: Ich habe kein Geld.',
          'Plural: Ich habe keine Geschwister.',
          'After sein: Das ist kein Problem.',
          'Contrast with nicht: Ich kenne den Mann nicht.',
        ],
        tips: [
          'Ask what the positive sentence would look like. If it needs ein or nothing, use kein. If it needs der/die/das, use nicht.',
          'You already know the endings — they are ein\'s. The only new form is the plural keine.',
          'Learn kein Problem and keine Ahnung as whole phrases; they come up constantly.',
        ],
        comparisons: [
          { concept: 'kein vs. nicht', explanation: 'kein negates a noun with ein or no article; nicht negates everything else, including nouns with a definite article.' },
          { concept: 'kein vs. ein', explanation: 'Identical endings, opposite meaning — with one addition: kein has a plural form and ein does not.' },
          { concept: 'keine Zeit vs. nicht Zeit', explanation: 'Only the first exists. Zeit has no article in the positive sentence, so it must take kein.' },
        ],
        summary: [
          'kein negates nouns with ein or no article.',
          'Endings copy ein, plus a plural keine.',
          'Nouns with der/die/das take nicht instead.',
          'kein stays glued to its noun; it never drifts to the end.',
        ],
        mistakes: [
          { wrong: 'Ich habe nicht Zeit.', why: 'Zeit has no article, so it must take kein.', right: 'Ich habe keine Zeit.' },
          { wrong: 'Ich habe kein Bruder.', why: 'Masculine accusative after haben: kein becomes keinen.', right: 'Ich habe keinen Bruder.' },
          { wrong: 'Ich kenne keinen den Mann.', why: 'A definite article rules kein out entirely.', right: 'Ich kenne den Mann nicht.' },
          { wrong: 'Ich habe kein Geschwister.', why: 'The plural form is keine.', right: 'Ich habe keine Geschwister.' },
        ],
        checks: [
          { question: 'When do you use kein rather than nicht?', answer: 'When the noun would have ein or no article.', explanation: 'With der/die/das use nicht.' },
          { question: 'What is the masculine accusative form?', answer: 'keinen', explanation: 'Ich habe keinen Hund.' },
          { question: 'What does kein have that ein does not?', answer: 'A plural form: keine.', explanation: 'Ich habe keine Geschwister.' },
          { question: 'How do you say "no problem"?', answer: 'Kein Problem.', explanation: 'das Problem is neuter and stays nominative after sein.' },
        ],
        recap: [
          { front: 'kein + masculine', back: 'kein Mann → Ich habe keinen Mann' },
          { front: 'kein + feminine', back: 'keine Frau / keine Zeit' },
          { front: 'kein + neuter', back: 'kein Kind / kein Geld' },
          { front: 'kein + plural', back: 'keine Geschwister' },
          { front: 'Noun with der/die/das', back: 'Use nicht, not kein' },
          { front: 'kein Problem', back: 'no problem — fixed phrase' },
        ],
        choices: [
          { question: 'Ich habe ___ Zeit.', options: ['keine', 'kein', 'nicht'], correctIndex: 0, explanation: 'Feminine, no article in the positive.' },
          { question: 'Ich habe ___ Bruder.', options: ['keinen', 'kein', 'keine'], correctIndex: 0, explanation: 'Masculine accusative.' },
          { question: 'Which is correct?', options: ['Ich kenne den Mann nicht.', 'Ich kenne keinen den Mann.', 'Ich kenne den Mann kein.'], correctIndex: 0, explanation: 'Definite article means nicht.' },
        ],
        blanks: [
          { sentence: 'Ich trinke ___ Alkohol.', answer: 'keinen', explanation: 'Masculine accusative.' },
          { sentence: 'Wir haben ___ Milch mehr.', answer: 'keine', explanation: 'Feminine, unchanged.' },
          { sentence: 'Sie hat ___ Geld dabei.', answer: 'kein', explanation: 'Neuter, unchanged.' },
        ],
        builds: [
          { prompt: 'Build: I / have / no time', correctAnswer: 'Ich habe keine Zeit.', explanation: 'Feminine kein takes -e.' },
          { prompt: 'Build: that / is / no problem', correctAnswer: 'Das ist kein Problem.', explanation: 'Neuter, nominative after sein.' },
          { prompt: 'Build: I / have / no siblings', correctAnswer: 'Ich habe keine Geschwister.', explanation: 'Plural takes keine.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-personal-pronouns',
      level: 'A1',
      category: 'Pronouns',
      title: 'Personal Pronouns',
      summary: 'Learn the subject pronouns ich, du, er, sie, es, wir, ihr, sie, Sie.',
      explanation:
        'German has three third-person singular pronouns — er, sie, es — that match the grammatical gender of the noun they replace, not biological sex. Wir covers first-person plural, ihr is the informal second-person plural, and the formal Sie is always capitalised.',
      whyItMatters: 'Pronouns appear in every sentence and determine verb conjugation — knowing them and their genders is non-negotiable from day one.',
      quickTip: 'Replace every noun you know with its pronoun in practice sentences to build the habit automatically.',
      commonMistakes: [
        'Using er for all people regardless of grammatical gender.',
        'Forgetting es for neuter nouns like das Kind or das Buch.',
        'Writing sie (she or they) without enough context, causing ambiguity.',
      ],
      examples: [
        { german: 'Ich lerne Deutsch.', english: 'I am learning German.' },
        { german: 'Er kommt aus Berlin.', english: 'He comes from Berlin.' },
        { german: 'Das Buch ist neu — es ist interessant.', english: 'The book is new — it is interesting.' },
        { german: 'Wir fahren morgen nach München.', english: 'We are going to Munich tomorrow.' },
        { german: 'Sie arbeiten zusammen.', english: 'They work together.' },
      ],
      quiz: [
        {
          id: 'a1-personal-pronouns-q1',
          type: 'multiple_choice',
          prompt: '"Das Mädchen ist nett." Which pronoun replaces "das Mädchen"?',
          options: ['er', 'sie', 'es'],
          correctAnswer: 'es',
          explanation: 'Mädchen is grammatically neuter (das), so the pronoun is es, even though biologically female.',
        },
        {
          id: 'a1-personal-pronouns-q2',
          type: 'fill_blank',
          prompt: 'Meine Eltern kommen spät. ___ essen nicht zu Hause.',
          correctAnswer: 'Sie',
          explanation: 'Eltern (parents) is plural, so the plural pronoun sie (they) is used.',
        },
        { id: 'a1-pers-q3', type: 'multiple_choice', prompt: 'Der Tisch ist neu. Wie geht der Satz weiter: "___ ist sehr schön."', options: ['Er', 'Es', 'Sie'], correctAnswer: 'Er', explanation: 'The pronoun follows the noun’s GENDER, not whether it is a person or a thing. der Tisch → er.' },
        { id: 'a1-pers-q4', type: 'multiple_choice', prompt: 'Die Lampe ist kaputt. "___ ist alt."', options: ['Sie', 'Es', 'Er'], correctAnswer: 'Sie', explanation: 'die Lampe is feminine, so it becomes sie — even though it is an object.' },
        { id: 'a1-pers-q5', type: 'multiple_choice', prompt: 'Why is "Das Mädchen? Es ist nett." correct?', options: ['das Mädchen is neuter', 'It is a mistake', 'Children are always es'], correctAnswer: 'das Mädchen is neuter', explanation: 'Grammatical gender wins over natural gender, so the pronoun is es.' },
        { id: 'a1-pers-q6', type: 'multiple_choice', prompt: 'How many meanings does "sie" have?', options: ['Three: she, they, and formal you (Sie)', 'One', 'Two'], correctAnswer: 'Three: she, they, and formal you (Sie)', explanation: 'The verb ending and the capital letter separate them: sie ist (she), sie sind (they), Sie sind (formal you).' },
        { id: 'a1-pers-q7', type: 'multiple_choice', prompt: 'What tells you that "sie kommt" means "she" and not "they"?', options: ['The verb ending -t', 'The context only', 'Nothing'], correctAnswer: 'The verb ending -t', explanation: 'sie kommt is singular; sie kommen is plural. The verb resolves the ambiguity.' },
        { id: 'a1-pers-q8', type: 'multiple_choice', prompt: 'Which pronoun means "one / people in general"?', options: ['man', 'Mann', 'es'], correctAnswer: 'man', explanation: 'man spricht Deutsch. Note the single n — der Mann with two n is a man.' },
        { id: 'a1-pers-q9', type: 'multiple_choice', prompt: 'Which pronoun is used for weather and time?', options: ['es', 'er', 'sie'], correctAnswer: 'es', explanation: 'Es regnet. Es ist drei Uhr. es carries no meaning here — it just fills the subject slot.' },
        { id: 'a1-pers-q10', type: 'fill_blank', prompt: 'Complete: Das Auto ist neu. ___ ist rot.', correctAnswer: 'Es', explanation: 'das Auto is neuter → es.' },
        { id: 'a1-pers-q11', type: 'fill_blank', prompt: 'Complete: Wo ist der Schlüssel? ___ liegt auf dem Tisch.', correctAnswer: 'Er', explanation: 'der Schlüssel is masculine → er.' },
        { id: 'a1-pers-q12', type: 'fill_blank', prompt: 'Complete: ___ regnet seit heute Morgen.', correctAnswer: 'Es', explanation: 'Weather always takes es.' },
        { id: 'a1-pers-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['sehr nett', 'Sie', 'ist'], correctAnswer: ['Sie', 'ist', 'sehr nett'], explanation: 'The -t ending shows this is she, not they.' },
        { id: 'a1-pers-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['aus Berlin', 'Wir', 'kommen'], correctAnswer: ['Wir', 'kommen', 'aus Berlin'], explanation: 'wir takes -en.' },
      ],
      lesson: {
        overview:
          'Personal pronouns replace a noun once it is known. German has the same set as English with one crucial difference: the pronoun follows the noun’s grammatical GENDER, not whether it is a person or a thing. A table is er, a lamp is sie, and a girl is es.',
        coreRule:
          'ich · du · er / sie / es · wir · ihr · sie / Sie. Objects take er, sie or es according to their article, not their nature.',
        detail: [
          'der → er, die → sie, das → es. Der Tisch ist neu — er ist schön. Die Lampe ist alt — sie ist kaputt.',
          'English uses "it" for every object; German never does. Using es for der Tisch is a real error, not a stylistic slip.',
          'Grammatical gender beats natural gender: das Mädchen → es, das Kind → es.',
          'sie carries three jobs: she, they, and — capitalised — the formal you. The verb ending separates the first two: sie kommt (she) vs sie kommen (they).',
          'Sie with a capital S is always the formal you, in the middle of a sentence as well as at the start.',
          'es is also the empty subject for weather, time and some fixed expressions: Es regnet. Es ist drei Uhr. Es gibt … Here it means nothing at all; it simply fills the slot German requires.',
          'man means one or people in general: Hier spricht man Deutsch. It takes the er/sie/es verb form and is spelled with one n — der Mann with two n is a person.',
          'Plural nouns all take sie regardless of their singular gender: die Bücher → sie.',
        ],
        patterns: [
          'Subject: ich · du · er · sie · es · wir · ihr · sie/Sie',
          'Objects by gender: der Tisch → er · die Lampe → sie · das Auto → es',
          'Three sies: sie ist (she) · sie sind (they) · Sie sind (formal you)',
          'Empty es: Es regnet. · Es ist spät. · Es gibt ein Problem.',
          'General: Man spricht hier Deutsch.',
        ],
        tips: [
          'When you learn a noun with its article, you have already learned its pronoun. der → er, die → sie, das → es.',
          'If you are about to say "it" about a German object, stop and recall the article first.',
          'For the three sies, listen to the verb: -t means she, -en means they or formal you.',
        ],
        comparisons: [
          { concept: 'German er/sie/es vs. English "it"', explanation: 'English has one word for objects; German has three, chosen by article. Der Tisch is er, never es.' },
          { concept: 'sie vs. Sie', explanation: 'Lower case is she or they; capitalised is the formal you — always, not only at the start of a sentence.' },
          { concept: 'man vs. Mann', explanation: 'man (one n) is the impersonal pronoun; der Mann (two n) is a man. They sound identical.' },
        ],
        summary: [
          'der → er · die → sie · das → es.',
          'Gender decides, not whether it is a person.',
          'sie = she / they / (capitalised) formal you.',
          'es fills the subject slot for weather and time.',
        ],
        mistakes: [
          { wrong: 'Der Tisch ist neu. Es ist schön.', why: 'der Tisch is masculine, so the pronoun is er.', right: 'Der Tisch ist neu. Er ist schön.' },
          { wrong: 'Die Lampe? Es ist kaputt.', why: 'die Lampe is feminine → sie.', right: 'Die Lampe? Sie ist kaputt.' },
          { wrong: 'Das Mädchen? Sie ist nett.', why: 'das Mädchen is neuter, so the pronoun is es.', right: 'Das Mädchen? Es ist nett.' },
          { wrong: 'Regnet heute.', why: 'German needs a subject; weather takes es.', right: 'Es regnet heute.' },
        ],
        checks: [
          { question: 'Which pronoun replaces der Tisch?', answer: 'er', explanation: 'der → er.' },
          { question: 'Why is das Mädchen replaced by es?', answer: 'Grammatical gender beats natural gender.', explanation: '-chen is neuter.' },
          { question: 'What are the three meanings of sie?', answer: 'she, they, and formal you (Sie).', explanation: 'The verb ending and the capital separate them.' },
          { question: 'Which pronoun is used for the weather?', answer: 'es', explanation: 'Es regnet.' },
        ],
        recap: [
          { front: 'der →', back: 'er' },
          { front: 'die →', back: 'sie' },
          { front: 'das →', back: 'es' },
          { front: 'plural →', back: 'sie' },
          { front: 'sie kommt / sie kommen', back: 'she / they' },
          { front: 'Sie (capital)', back: 'formal you' },
          { front: 'Es regnet', back: 'weather always takes es' },
        ],
        choices: [
          { question: 'Der Tisch ist neu. "___ ist schön."', options: ['Er', 'Es', 'Sie'], correctIndex: 0, explanation: 'der → er.' },
          { question: 'Die Lampe ist kaputt. "___ ist alt."', options: ['Sie', 'Es', 'Er'], correctIndex: 0, explanation: 'die → sie.' },
          { question: 'Which pronoun is used for weather?', options: ['es', 'er', 'sie'], correctIndex: 0, explanation: 'Empty subject.' },
        ],
        blanks: [
          { sentence: 'Das Auto ist neu. ___ ist rot.', answer: 'Es', explanation: 'das → es.' },
          { sentence: 'Wo ist der Schlüssel? ___ liegt auf dem Tisch.', answer: 'Er', explanation: 'der → er.' },
          { sentence: '___ regnet seit heute Morgen.', answer: 'Es', explanation: 'Weather takes es.' },
        ],
        builds: [
          { prompt: 'Build: she / is / very nice', correctAnswer: 'Sie ist sehr nett.', explanation: 'The -t ending marks the singular.' },
          { prompt: 'Build: we / come / from Berlin', correctAnswer: 'Wir kommen aus Berlin.', explanation: 'wir takes -en.' },
          { prompt: 'Build: it / is / three o’clock', correctAnswer: 'Es ist drei Uhr.', explanation: 'Time takes es.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-du-sie-formality',
      level: 'A1',
      category: 'Pronouns',
      title: 'Du vs. Sie — Formal and Informal Address',
      summary: 'Use du for friends, family, and peers; use Sie (capitalised) for strangers and professional contexts.',
      explanation:
        'German has a strict two-tier address system. Du is the informal second-person singular and implies closeness or equal social standing. Sie (always capitalised when formal) is used with strangers, customers, supervisors, and anyone you have not been invited to address informally. Using du with a stranger can feel presumptuous or rude.',
      whyItMatters: 'Addressing someone incorrectly can create an awkward or offensive situation in professional settings — it signals social awareness.',
      quickTip: 'Default to Sie with any adult you have just met; wait for them to offer the du.',
      commonMistakes: [
        'Using du with a shop assistant, teacher, or colleague you just met.',
        'Writing sie (lowercase) when you mean the formal Sie (uppercase).',
        'Switching between du and Sie for the same person within one conversation.',
      ],
      examples: [
        { german: 'Wie heißt du?', english: 'What is your name? (informal)' },
        { german: 'Wie heißen Sie?', english: 'What is your name? (formal)' },
        { german: 'Kannst du mir helfen?', english: 'Can you help me? (informal)' },
        { german: 'Können Sie mir helfen?', english: 'Can you help me? (formal)' },
      ],
      quiz: [
        {
          id: 'a1-du-sie-formality-q1',
          type: 'multiple_choice',
          prompt: 'You are meeting your new boss for the first time. Which greeting is correct?',
          options: ['Wie heißt du?', 'Wie heißen Sie?', 'Wie ist dein Name?'],
          correctAnswer: 'Wie heißen Sie?',
          explanation: 'With a new boss you use the formal Sie form.',
        },
        {
          id: 'a1-du-sie-formality-q2',
          type: 'multiple_choice',
          prompt: 'Which pronoun addresses a group of close friends?',
          options: ['Sie', 'du', 'ihr'],
          correctAnswer: 'ihr',
          explanation: 'ihr is the informal plural "you" for addressing multiple friends or family members.',
        },
        { id: 'a1-dusie-q3', type: 'multiple_choice', prompt: 'You are speaking to a shop assistant you do not know. Which do you use?', options: ['Sie', 'du', 'ihr'], correctAnswer: 'Sie', explanation: 'Sie is the default with any adult stranger. Starting with du can come across as presumptuous.' },
        { id: 'a1-dusie-q4', type: 'multiple_choice', prompt: 'Which verb form goes with Sie?', options: ['the -en form, like wir', 'the -t form, like er', 'the -st form, like du'], correctAnswer: 'the -en form, like wir', explanation: 'Sie kommen, Sie haben, Sie sind — identical to the sie (they) forms.' },
        { id: 'a1-dusie-q5', type: 'multiple_choice', prompt: 'How do you address two colleagues you are on du terms with?', options: ['ihr', 'Sie', 'du'], correctAnswer: 'ihr', explanation: 'ihr is the plural of du. Sie would be the formal plural.' },
        { id: 'a1-dusie-q6', type: 'multiple_choice', prompt: 'Which greeting goes with Sie?', options: ['Guten Tag', 'Hallo, wie geht’s?', 'Tschüss'], correctAnswer: 'Guten Tag', explanation: 'Register runs through the whole conversation: Guten Tag / Auf Wiedersehen with Sie, Hallo / Tschüss with du.' },
        { id: 'a1-dusie-q7', type: 'multiple_choice', prompt: 'Who normally offers the switch to du?', options: ['The older person or the one in authority', 'Whoever speaks first', 'Anyone, at any time'], correctAnswer: 'The older person or the one in authority', explanation: 'The offer comes from above: Wir können uns duzen. Accepting is easy; offering upwards is not done.' },
        { id: 'a1-dusie-q8', type: 'multiple_choice', prompt: 'Which is correct with Sie?', options: ['Können Sie mir helfen?', 'Kannst Sie mir helfen?', 'Können du mir helfen?'], correctAnswer: 'Können Sie mir helfen?', explanation: 'Sie always takes the -en form.' },
        { id: 'a1-dusie-q9', type: 'multiple_choice', prompt: 'What is the possessive that goes with Sie?', options: ['Ihr, capitalised', 'dein', 'euer'], correctAnswer: 'Ihr, capitalised', explanation: 'Wie ist Ihr Name? The capital marks it as formal, not as "her".' },
        { id: 'a1-dusie-q10', type: 'fill_blank', prompt: 'Complete formally: ___ Sie bitte hier. (warten)', correctAnswer: 'Warten', explanation: 'The formal imperative is the infinitive plus Sie.' },
        { id: 'a1-dusie-q11', type: 'fill_blank', prompt: 'Complete informally: Wie geht es ___? (du)', correctAnswer: 'dir', explanation: 'The du form of the fixed phrase; formally it is Ihnen.' },
        { id: 'a1-dusie-q12', type: 'fill_blank', prompt: 'Complete: Wie geht es ___? (formal)', correctAnswer: 'Ihnen', explanation: 'The dative of Sie, always capitalised.' },
        { id: 'a1-dusie-q13', type: 'sentence_order', prompt: 'Put the formal question in the correct order.', tokens: ['Sie', 'Woher', 'kommen'], correctAnswer: ['Woher', 'kommen', 'Sie'], explanation: 'Question word, verb, then Sie.' },
        { id: 'a1-dusie-q14', type: 'sentence_order', prompt: 'Put the informal question in the correct order.', tokens: ['du', 'Wie', 'heißt'], correctAnswer: ['Wie', 'heißt', 'du'], explanation: 'du takes the -st ending.' },
      ],
      lesson: {
        overview:
          'German has three words for "you" and choosing between them is a social decision before it is a grammatical one. Getting it wrong is rarely misunderstood, but it is always noticed — which makes it worth settling early. The safe default with adults you do not know is Sie.',
        coreRule:
          'du = one person you know · ihr = several people you know · Sie = anyone formal, singular or plural, always capitalised.',
        detail: [
          'Sie takes the same verb form as wir and sie (they): the -en form. Sie kommen, Sie sind, Sie haben.',
          'Sie is capitalised everywhere in the sentence, not only at the start. That capital is what distinguishes it from sie (she/they) in writing.',
          'ihr is simply the plural of du. If you would say du to each person separately, say ihr to them together.',
          'Use Sie with strangers, older people, officials, shop and restaurant staff, colleagues you do not know, and anyone in a professional setting.',
          'Use du with friends, family, children, fellow students, and — in many companies — colleagues, though that varies.',
          'The switch to du is offered, not assumed, and it is offered by the older person or the one with more authority: Wir können uns duzen. Sagen Sie einfach du.',
          'Register runs through everything, not just the pronoun: Guten Tag and Auf Wiedersehen belong with Sie; Hallo and Tschüss with du.',
          'The related forms follow: possessive Ihr (Wie ist Ihr Name?), dative Ihnen (Wie geht es Ihnen?), and the formal imperative infinitive + Sie (Warten Sie bitte).',
        ],
        patterns: [
          'Formal: Wie heißen Sie? · Woher kommen Sie? · Können Sie mir helfen?',
          'Informal singular: Wie heißt du? · Woher kommst du?',
          'Informal plural: Wie heißt ihr? · Woher kommt ihr?',
          'Fixed phrases: Wie geht es Ihnen? / Wie geht es dir?',
          'Offering du: Wir können uns duzen.',
        ],
        tips: [
          'Default to Sie with any adult you have not been introduced to. Nobody is offended by Sie; du can land badly.',
          'Wait to be offered du rather than offering it yourself, unless you are clearly the senior person.',
          'Match the greeting to the pronoun. Hallo with Sie sounds mismatched even when the grammar is right.',
        ],
        comparisons: [
          { concept: 'du vs. Sie', explanation: 'Familiarity, not politeness in the abstract. Sie is the default with strangers; du signals an existing relationship.' },
          { concept: 'ihr vs. Sie (plural)', explanation: 'Both address several people. ihr if you know them, Sie if you do not.' },
          { concept: 'Sie vs. sie', explanation: 'Identical verb forms; only the capital letter separates formal you from they in writing.' },
        ],
        summary: [
          'du = one person you know.',
          'ihr = several people you know.',
          'Sie = formal, singular or plural, always capitalised.',
          'Sie takes the -en verb form, like wir.',
        ],
        mistakes: [
          { wrong: 'Kannst Sie mir helfen?', why: 'Sie takes the -en form.', right: 'Können Sie mir helfen?' },
          { wrong: 'Wie geht es dir? (to a stranger)', why: 'Grammatical, but the wrong register for someone you have just met.', right: 'Wie geht es Ihnen?' },
          { wrong: 'Wie heißt ihr? (to one person)', why: 'ihr addresses several people.', right: 'Wie heißt du?' },
          { wrong: 'Wie ist ihr Name? (formal)', why: 'The formal possessive is capitalised.', right: 'Wie ist Ihr Name?' },
        ],
        checks: [
          { question: 'Which do you use with a shop assistant?', answer: 'Sie', explanation: 'The default with strangers.' },
          { question: 'Which verb form goes with Sie?', answer: 'The -en form, like wir.', explanation: 'Sie kommen.' },
          { question: 'What is the plural of du?', answer: 'ihr', explanation: 'For several people you know.' },
          { question: 'Who offers the switch to du?', answer: 'The older person or the one in authority.', explanation: 'It is offered downwards, not upwards.' },
        ],
        recap: [
          { front: 'du', back: 'one person you know' },
          { front: 'ihr', back: 'several people you know' },
          { front: 'Sie', back: 'formal — singular AND plural' },
          { front: 'Sie verb form', back: '-en, same as wir' },
          { front: 'Formal possessive', back: 'Ihr — Wie ist Ihr Name?' },
          { front: 'Formal dative', back: 'Ihnen — Wie geht es Ihnen?' },
          { front: 'Greetings', back: 'Guten Tag / Sie · Hallo / du' },
        ],
        choices: [
          { question: 'Speaking to a shop assistant you do not know:', options: ['Sie', 'du', 'ihr'], correctIndex: 0, explanation: 'Default with strangers.' },
          { question: 'Which verb form goes with Sie?', options: ['the -en form', 'the -t form', 'the -st form'], correctIndex: 0, explanation: 'Like wir.' },
          { question: 'Which is correct with Sie?', options: ['Können Sie mir helfen?', 'Kannst Sie mir helfen?', 'Können du mir helfen?'], correctIndex: 0, explanation: '-en form.' },
        ],
        blanks: [
          { sentence: '___ Sie bitte hier. (warten, formal)', answer: 'Warten', explanation: 'Infinitive + Sie.' },
          { sentence: 'Wie geht es ___? (du)', answer: 'dir', explanation: 'Informal dative.' },
          { sentence: 'Wie geht es ___? (formal)', answer: 'Ihnen', explanation: 'Formal dative, capitalised.' },
        ],
        builds: [
          { prompt: 'Build: where / do you (formal) / come from', correctAnswer: 'Woher kommen Sie?', explanation: 'Sie takes -en.' },
          { prompt: 'Build: what / are you (du) / called', correctAnswer: 'Wie heißt du?', explanation: 'du takes -st.' },
          { prompt: 'Build: how / are / you (formal)', correctAnswer: 'Wie geht es Ihnen?', explanation: 'Fixed phrase with the formal dative.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-possessive-articles',
      level: 'A1',
      category: 'Nouns & Articles',
      title: 'Possessive Articles',
      summary: 'mein, dein, sein, ihr, unser, euer, ihr/Ihr show ownership and agree with the noun they modify.',
      explanation:
        'Possessive articles work exactly like kein: they match the grammatical gender and case of the noun they precede, not the gender of the owner. So "my teacher" is meine Lehrerin (feminine) whether the speaker is male or female. The stems are: mein- (my), dein- (your inf.), sein- (his/its), ihr- (her/their), unser- (our), eu(e)r- (your pl.), ihr/Ihr (their/Your formal).',
      whyItMatters: 'Possessives appear in almost every conversation about people, places, and belongings — they are essential vocabulary from day one.',
      quickTip: 'Treat possessives exactly like kein for endings: kein Hund → mein Hund, keine Katze → meine Katze.',
      commonMistakes: [
        'Using sein for a female subject — sein refers to er/es, not sie.',
        'Forgetting that euer loses the middle e before an ending: eure (not euere).',
        'Confusing ihr (her/their) with Ihr (formal Your — always capitalised).',
      ],
      examples: [
        { german: 'Mein Vater arbeitet in Hamburg.', english: 'My father works in Hamburg.' },
        { german: 'Das ist seine Tasche.', english: 'That is his bag.' },
        { german: 'Wo ist euer Auto?', english: 'Where is your car? (pl. informal)' },
        { german: 'Ihr Koffer ist sehr schwer.', english: 'Your suitcase is very heavy. (formal)' },
      ],
      quiz: [
        {
          id: 'a1-possessive-articles-q1',
          type: 'multiple_choice',
          prompt: '"My sister" — which is correct?',
          options: ['mein Schwester', 'meine Schwester', 'meinen Schwester'],
          correctAnswer: 'meine Schwester',
          explanation: 'Schwester is feminine, so the nominative possessive is meine.',
        },
        {
          id: 'a1-possessive-articles-q2',
          type: 'fill_blank',
          prompt: 'Ist das ___ Buch? (your — informal singular, neuter)',
          correctAnswer: 'dein',
          explanation: 'dein is the informal singular possessive for neuter nouns in nominative.',
        },
        { id: 'a1-poss-q3', type: 'multiple_choice', prompt: 'Choose: Das ist ___ Schwester.', options: ['meine', 'mein', 'meinen'], correctAnswer: 'meine', explanation: 'die Schwester is feminine, so the possessive takes -e — exactly like eine.' },
        { id: 'a1-poss-q4', type: 'multiple_choice', prompt: 'Which article do possessives copy?', options: ['ein / eine', 'der / die / das', 'dieser / diese'], correctAnswer: 'ein / eine', explanation: 'mein takes ein’s endings everywhere — plus a plural form, which ein lacks.' },
        { id: 'a1-poss-q5', type: 'multiple_choice', prompt: 'Choose: Ich sehe ___ Bruder.', options: ['meinen', 'mein', 'meine'], correctAnswer: 'meinen', explanation: 'Masculine accusative: mein becomes meinen, just as ein becomes einen.' },
        { id: 'a1-poss-q6', type: 'multiple_choice', prompt: 'Choose: Das sind ___ Eltern.', options: ['meine', 'mein', 'meinen'], correctAnswer: 'meine', explanation: 'All plurals take -e: meine Eltern, deine Kinder, seine Bücher.' },
        { id: 'a1-poss-q7', type: 'multiple_choice', prompt: 'What is the possessive for "her"?', options: ['ihr', 'sein', 'euer'], correctAnswer: 'ihr', explanation: 'sein = his, ihr = her. The ending then follows the noun, not the owner.' },
        { id: 'a1-poss-q8', type: 'multiple_choice', prompt: 'In "ihre Mutter", what does the -e agree with?', options: ['Mutter, the noun owned', 'ihr, the owner', 'Nothing'], correctAnswer: 'Mutter, the noun owned', explanation: 'The stem shows WHO owns it; the ending shows WHAT is owned. This is the core of the topic.' },
        { id: 'a1-poss-q9', type: 'multiple_choice', prompt: 'What is the formal "your"?', options: ['Ihr, capitalised', 'dein', 'euer'], correctAnswer: 'Ihr, capitalised', explanation: 'Ihr Name, bitte? — always with a capital I, like Sie itself.' },
        { id: 'a1-poss-q10', type: 'fill_blank', prompt: 'Complete: Wo ist ___ Handy? (my, das Handy)', correctAnswer: 'mein', explanation: 'Neuter takes no ending in the nominative.' },
        { id: 'a1-poss-q11', type: 'fill_blank', prompt: 'Complete: Ich besuche ___ Oma. (my, die Oma)', correctAnswer: 'meine', explanation: 'Feminine stays -e in the accusative.' },
        { id: 'a1-poss-q12', type: 'fill_blank', prompt: 'Complete: Hast du ___ Schlüssel gesehen? (my, der Schlüssel)', correctAnswer: 'meinen', explanation: 'Masculine accusative.' },
        { id: 'a1-poss-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['Bruder', 'Das', 'mein', 'ist'], correctAnswer: ['Das', 'ist', 'mein', 'Bruder'], explanation: 'After sein the form stays nominative: mein Bruder.' },
        { id: 'a1-poss-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['meinen', 'Ich', 'Bruder', 'besuche'], correctAnswer: ['Ich', 'besuche', 'meinen', 'Bruder'], explanation: 'Accusative masculine: meinen.' },
      ],
      lesson: {
        overview:
          'Possessive articles say whose something is. There are two halves to get right, and separating them makes the whole topic straightforward: the STEM shows who owns it, and the ENDING shows what is owned. Learners who try to make the ending agree with the owner get stuck here for months.',
        coreRule:
          'Stems: mein, dein, sein (his), ihr (her), unser, euer, ihr (their), Ihr (formal). Endings: exactly those of ein, plus -e in the plural.',
        detail: [
          'The stem is chosen by the owner: mein (my), dein (your, informal), sein (his), ihr (her), unser (our), euer (your, plural), ihr (their), Ihr (your, formal, capitalised).',
          'The ending is chosen by the noun that follows: mein Bruder (m), meine Schwester (f), mein Kind (n), meine Eltern (pl).',
          'That is why ihre Mutter has an -e — Mutter is feminine. The -e says nothing about the owner being female.',
          'The endings are ein’s endings. If you know ein/eine/einen, you already know mein/meine/meinen.',
          'One addition: possessives have a plural form, which ein does not. meine Eltern, deine Kinder.',
          'In the accusative only the masculine changes: Ich sehe meinen Bruder, but Ich sehe meine Schwester.',
          'sein means his and ihr means her — a pair worth drilling, because they are easy to swap under pressure.',
          'euer loses its second e when an ending is added: euer Haus, but eure Wohnung.',
        ],
        patterns: [
          'Nominative: mein Bruder · meine Schwester · mein Kind · meine Eltern',
          'Accusative: meinen Bruder · meine Schwester · mein Kind · meine Eltern',
          'Owners: mein · dein · sein · ihr · unser · euer · ihr · Ihr',
          'Formal: Wie ist Ihr Name? · Ist das Ihre Tasche?',
          'euer: euer Haus → eure Wohnung',
        ],
        tips: [
          'Say it in two steps: who owns it (stem), then what is owned (ending). Never in one.',
          'If you can already say einen Bruder, then meinen Bruder needs no new learning.',
          'Drill sein and ihr as a pair with real people until his/her stops being a decision.',
        ],
        comparisons: [
          { concept: 'sein vs. ihr', explanation: 'sein = his, ihr = her. The ending afterwards depends on the noun, not on the person.' },
          { concept: 'Possessive vs. ein', explanation: 'Identical endings, with one extra: possessives have a plural form (meine Eltern) and ein does not.' },
          { concept: 'ihr vs. Ihr', explanation: 'Lower case = her or their; capitalised = your (formal). Only the capital letter separates them in writing.' },
        ],
        summary: [
          'Stem = the owner. Ending = the thing owned.',
          'Endings copy ein, plus -e in the plural.',
          'Only masculine changes in the accusative: meinen.',
          'sein = his, ihr = her, Ihr = your (formal).',
        ],
        mistakes: [
          { wrong: 'Das ist meine Bruder.', why: 'The ending follows the noun: der Bruder is masculine.', right: 'Das ist mein Bruder.' },
          { wrong: 'Ich sehe mein Bruder.', why: 'Masculine accusative takes meinen.', right: 'Ich sehe meinen Bruder.' },
          { wrong: 'Er besucht ihre Vater. (meaning: his father)', why: 'his is sein; and der Vater is masculine.', right: 'Er besucht seinen Vater.' },
          { wrong: 'Das ist euere Wohnung.', why: 'euer drops its second e before an ending.', right: 'Das ist eure Wohnung.' },
        ],
        checks: [
          { question: 'What decides the ending?', answer: 'The noun that follows.', explanation: 'Not the owner.' },
          { question: 'Which article do the endings copy?', answer: 'ein/eine.', explanation: 'Plus a plural form.' },
          { question: 'How do you say "his father"?', answer: 'sein Vater', explanation: 'sein = his; ihr = her.' },
          { question: 'What is the accusative of mein Bruder?', answer: 'meinen Bruder', explanation: 'Only masculine changes.' },
        ],
        recap: [
          { front: 'mein / dein', back: 'my / your (informal)' },
          { front: 'sein / ihr', back: 'his / her' },
          { front: 'unser / euer', back: 'our / your (plural)' },
          { front: 'Ihr (capital)', back: 'your (formal)' },
          { front: 'Endings', back: 'copy ein — plus -e in the plural' },
          { front: 'Accusative masculine', back: 'meinen Bruder' },
          { front: 'Rule', back: 'stem = owner, ending = thing owned' },
        ],
        choices: [
          { question: 'Das ist ___ Schwester.', options: ['meine', 'mein', 'meinen'], correctIndex: 0, explanation: 'Feminine takes -e.' },
          { question: 'Ich sehe ___ Bruder.', options: ['meinen', 'mein', 'meine'], correctIndex: 0, explanation: 'Masculine accusative.' },
          { question: 'In "ihre Mutter", the -e agrees with…', options: ['Mutter', 'ihr', 'nothing'], correctIndex: 0, explanation: 'The noun owned.' },
        ],
        blanks: [
          { sentence: 'Wo ist ___ Handy? (my)', answer: 'mein', explanation: 'Neuter, no ending.' },
          { sentence: 'Ich besuche ___ Oma. (my)', answer: 'meine', explanation: 'Feminine accusative stays -e.' },
          { sentence: 'Hast du ___ Schlüssel gesehen? (my)', answer: 'meinen', explanation: 'Masculine accusative.' },
        ],
        builds: [
          { prompt: 'Build: that / is / my brother', correctAnswer: 'Das ist mein Bruder.', explanation: 'Nominative after sein.' },
          { prompt: 'Build: I / visit / my brother', correctAnswer: 'Ich besuche meinen Bruder.', explanation: 'Accusative masculine.' },
          { prompt: 'Build: what / is / your name (formal)', correctAnswer: 'Wie ist Ihr Name?', explanation: 'Formal Ihr, capitalised.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-noun-gender',
      level: 'A1',
      category: 'Nouns & Articles',
      title: 'Noun Gender — Rules and Tips',
      summary: 'Every German noun is masculine (der), feminine (die), or neuter (das), with reliable ending clues.',
      explanation:
        'Noun gender cannot always be guessed from meaning, but endings provide reliable patterns: nouns ending in -ung, -heit, -keit, -schaft, -tion are always feminine; nouns ending in -chen or -lein are always neuter; many agent nouns ending in -er are masculine. Without a matching pattern the article must simply be memorised with the noun.',
      whyItMatters: 'Gender is fundamental — articles, adjective endings, and case forms all depend on it, so knowing gender from day one saves endless corrections later.',
      quickTip: 'When you learn a new noun, say it three times with its article out loud: der Tisch, der Tisch, der Tisch.',
      commonMistakes: [
        'Guessing gender from natural sex — das Baby and das Mädchen are neuter despite being people.',
        'Ignoring the article when adding a noun to your vocabulary list.',
        'Assuming all -er ending nouns are masculine — das Messer (knife) is neuter.',
      ],
      examples: [
        { german: 'die Wohnung — feminine (-ung ending)', english: 'the apartment' },
        { german: 'das Mädchen — neuter (-chen ending)', english: 'the girl' },
        { german: 'der Lehrer — masculine (agent noun, -er)', english: 'the (male) teacher' },
        { german: 'die Freiheit — feminine (-heit ending)', english: 'freedom' },
      ],
      quiz: [
        {
          id: 'a1-noun-gender-q1',
          type: 'multiple_choice',
          prompt: 'Which noun ending guarantees a feminine gender?',
          options: ['-chen', '-ung', '-er'],
          correctAnswer: '-ung',
          explanation: 'Nouns ending in -ung are always feminine: die Zeitung, die Wohnung, die Meinung.',
        },
        {
          id: 'a1-noun-gender-q2',
          type: 'multiple_choice',
          prompt: 'What is the grammatical gender of "Mädchen"?',
          options: ['masculine', 'feminine', 'neuter'],
          correctAnswer: 'neuter',
          explanation: 'The suffix -chen makes any noun neuter, overriding natural sex.',
        },
        { id: 'a1-gender-q3', type: 'multiple_choice', prompt: 'Which gender do nouns ending in -heit and -keit take?', options: ['feminine', 'masculine', 'neuter'], correctAnswer: 'feminine', explanation: 'die Freiheit, die Möglichkeit — the -heit/-keit family is reliably feminine.' },
        { id: 'a1-gender-q4', type: 'multiple_choice', prompt: 'Choose the article: ___ Zeitung liegt auf dem Tisch.', options: ['Die', 'Der', 'Das'], correctAnswer: 'Die', explanation: '-ung is always feminine: die Zeitung.' },
        { id: 'a1-gender-q5', type: 'multiple_choice', prompt: 'Choose the article: ___ Lehrer kommt zu spät.', options: ['Der', 'Die', 'Das'], correctAnswer: 'Der', explanation: 'A male person ending in -er is masculine. The female form adds -in and is feminine: die Lehrerin.' },
        { id: 'a1-gender-q6', type: 'multiple_choice', prompt: 'Which gender are days, months and seasons?', options: ['masculine', 'feminine', 'neuter'], correctAnswer: 'masculine', explanation: 'der Montag, der Mai, der Sommer — one rule covers all three groups.' },
        { id: 'a1-gender-q7', type: 'multiple_choice', prompt: 'Choose the article: ___ Information war sehr hilfreich.', options: ['Die', 'Der', 'Das'], correctAnswer: 'Die', explanation: 'Nouns ending in -ion are feminine: die Information, die Situation, die Nation.' },
        { id: 'a1-gender-q8', type: 'multiple_choice', prompt: 'Why is it "das Mädchen" and not "die Mädchen"?', options: ['Grammatical gender beats natural gender', 'It is an exception with no reason', 'Because it is plural'], correctAnswer: 'Grammatical gender beats natural gender', explanation: 'The suffix -chen makes the word neuter no matter who it describes.' },
        { id: 'a1-gender-q9', type: 'fill_blank', prompt: 'Complete: ___ Wasser ist kalt.', correctAnswer: 'Das', explanation: 'das Wasser is neuter. Most nouns ending in -er are masculine, but this one is not — it has to be learned.' },
        { id: 'a1-gender-q10', type: 'fill_blank', prompt: 'Complete: ___ Wohnung ist zu teuer.', correctAnswer: 'Die', explanation: '-ung is feminine.' },
        { id: 'a1-gender-q11', type: 'fill_blank', prompt: 'Complete: ___ Sommer ist meine Lieblingsjahreszeit.', correctAnswer: 'Der', explanation: 'Seasons are masculine.' },
        { id: 'a1-gender-q12', type: 'fill_blank', prompt: 'Complete: ___ Brötchen kostet 50 Cent.', correctAnswer: 'Das', explanation: '-chen is always neuter, even though das Brot is neuter too by coincidence.' },
        { id: 'a1-gender-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['ist', 'Die', 'schön', 'Wohnung'], correctAnswer: ['Die', 'Wohnung', 'ist', 'schön'], explanation: 'Subject with its article, then the verb.' },
        { id: 'a1-gender-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['sehr', 'Das', 'nett', 'Mädchen', 'ist'], correctAnswer: ['Das', 'Mädchen', 'ist', 'sehr', 'nett'], explanation: 'das Mädchen — grammatical gender wins.' },
      ],
      lesson: {
        overview:
          'Every German noun is masculine, feminine or neuter, and nothing about the object itself tells you which. Gender is a property of the word. There is no shortcut that covers everything, but a set of reliable endings covers a surprising amount of the language, and knowing them turns guessing into deciding.',
        coreRule:
          'Learn every noun with its article. Where an ending gives the gender away, use it: -ung/-heit/-keit/-schaft/-ion are feminine, -chen/-lein are neuter, days/months/seasons are masculine.',
        detail: [
          'Grammatical gender is not natural gender. das Mädchen is neuter because -chen is neuter, not because of the person it names.',
          'Reliable feminine endings: -ung (die Zeitung), -heit (die Freiheit), -keit (die Möglichkeit), -schaft (die Freundschaft), -ion (die Information), -ei (die Bäckerei). These are worth memorising as a block.',
          'Reliable neuter endings: -chen and -lein, both diminutives (das Brötchen, das Mädchen), and most nouns beginning with Ge- (das Gespräch).',
          'Usually masculine: male people and jobs (der Lehrer), days, months and seasons (der Montag, der Mai, der Sommer), weather words (der Regen, der Schnee), and most nouns ending in -er that refer to a person.',
          'Add -in to a male job title to make it feminine, and the article follows: der Lehrer → die Lehrerin.',
          'Compound nouns take the gender of the LAST part: die Tür + das Schloss = das Türschloss. This one rule settles thousands of words.',
          'In the plural all three genders take die, so gender only matters in the singular.',
        ],
        patterns: [
          'Feminine endings: die Zeitung · die Freiheit · die Möglichkeit · die Information · die Bäckerei',
          'Neuter endings: das Brötchen · das Mädchen · das Gespräch',
          'Masculine groups: der Montag · der Januar · der Sommer · der Regen · der Lehrer',
          'Job pairs: der Arzt / die Ärztin · der Lehrer / die Lehrerin',
          'Compound: das Haus + die Tür = die Haustür (last part wins)',
        ],
        tips: [
          'Write new nouns as der/die/das + noun, never bare. The article is part of the word.',
          'Learn the feminine ending list once — it is short and it pays back constantly.',
          'For any compound, only the final noun matters. Ignore everything before it.',
        ],
        comparisons: [
          { concept: 'Grammatical vs. natural gender', explanation: 'das Mädchen and das Kind are neuter regardless of the person. The word decides, not the world.' },
          { concept: '-er as a person vs. -er otherwise', explanation: 'der Lehrer (person) is masculine, but das Wasser and das Fenster are neuter. The -er rule only holds for people.' },
          { concept: 'Singular vs. plural', explanation: 'Gender is visible only in the singular. All plurals take die, so a plural noun tells you nothing about its gender.' },
        ],
        summary: [
          '-ung, -heit, -keit, -schaft, -ion, -ei → feminine.',
          '-chen, -lein, and most Ge- words → neuter.',
          'Days, months, seasons, weather, male people → masculine.',
          'Compounds take the gender of the last part.',
        ],
        mistakes: [
          { wrong: 'die Mädchen ist nett', why: 'The -chen suffix makes the noun neuter.', right: 'das Mädchen ist nett' },
          { wrong: 'der Zeitung', why: '-ung is always feminine.', right: 'die Zeitung' },
          { wrong: 'das Montag', why: 'Days of the week are masculine.', right: 'der Montag' },
          { wrong: 'der Haustür', why: 'A compound takes the gender of its last part — die Tür.', right: 'die Haustür' },
        ],
        checks: [
          { question: 'What gender is a noun ending in -keit?', answer: 'Feminine', explanation: 'die Möglichkeit, die Schwierigkeit.' },
          { question: 'Which part of a compound noun decides the gender?', answer: 'The last part.', explanation: 'die Tür → die Haustür.' },
          { question: 'Why is das Mädchen neuter?', answer: 'Because -chen is always neuter.', explanation: 'Grammatical gender overrides the natural one.' },
          { question: 'What article do all plural nouns take?', answer: 'die', explanation: 'Gender is only visible in the singular.' },
        ],
        recap: [
          { front: '-ung, -heit, -keit, -schaft, -ion', back: 'die (feminine)' },
          { front: '-chen, -lein', back: 'das (neuter)' },
          { front: 'Montag, Mai, Sommer, Regen', back: 'der (masculine)' },
          { front: 'der Lehrer → female form?', back: 'die Lehrerin' },
          { front: 'Compound nouns', back: 'Gender comes from the LAST part' },
          { front: 'All plurals', back: 'die' },
        ],
        choices: [
          { question: '___ Zeitung liegt auf dem Tisch.', options: ['Die', 'Der', 'Das'], correctIndex: 0, explanation: '-ung is feminine.' },
          { question: '___ Sommer ist warm.', options: ['Der', 'Die', 'Das'], correctIndex: 0, explanation: 'Seasons are masculine.' },
          { question: '___ Mädchen spielt draußen.', options: ['Das', 'Die', 'Der'], correctIndex: 0, explanation: '-chen is neuter.' },
        ],
        blanks: [
          { sentence: '___ Wohnung ist zu teuer.', answer: 'Die', explanation: '-ung is feminine.' },
          { sentence: '___ Brötchen kostet 50 Cent.', answer: 'Das', explanation: '-chen is neuter.' },
          { sentence: '___ Montag ist mein freier Tag.', answer: 'Der', explanation: 'Days are masculine.' },
        ],
        builds: [
          { prompt: 'Build: the flat / is / expensive', correctAnswer: 'Die Wohnung ist teuer.', explanation: '-ung takes die.' },
          { prompt: 'Build: the girl / is / very nice', correctAnswer: 'Das Mädchen ist sehr nett.', explanation: '-chen takes das.' },
          { prompt: 'Build: the summer / is / long', correctAnswer: 'Der Sommer ist lang.', explanation: 'Seasons take der.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-noun-plural',
      level: 'A1',
      category: 'Nouns & Articles',
      title: 'Forming Plural Nouns',
      summary: 'German plurals follow five patterns — the safest approach is to learn the plural with each noun.',
      explanation:
        'Unlike English which adds -s to almost everything, German uses at least five plural strategies: adding -e (Tisch → Tische), -er often with umlaut (Kind → Kinder), -(e)n (Frau → Frauen), -s for loanwords (Auto → Autos), or no change (Lehrer → Lehrer). Many patterns also add an umlaut on the stem vowel. The definite plural article is always die.',
      whyItMatters: 'Plural forms affect verb agreement and adjective endings and appear in nearly every sentence about more than one thing.',
      quickTip: 'Write the plural in parentheses every time you note a new noun: der Tisch (Tische), die Frau (Frauen).',
      commonMistakes: [
        'Adding -s to German nouns as if they were English.',
        'Forgetting umlaut changes in plural — Mutter → Mütter, not Mutters.',
        'Seeing plural die and thinking the noun is feminine.',
      ],
      examples: [
        { german: 'die Bücher (from das Buch)', english: 'the books — adds -er + umlaut' },
        { german: 'die Frauen (from die Frau)', english: 'the women — adds -en' },
        { german: 'die Autos (from das Auto)', english: 'the cars — adds -s' },
        { german: 'die Häuser (from das Haus)', english: 'the houses — adds -er + umlaut' },
      ],
      quiz: [
        {
          id: 'a1-noun-plural-q1',
          type: 'multiple_choice',
          prompt: 'What is the plural of das Kind?',
          options: ['Kinds', 'Kinder', 'Kinde'],
          correctAnswer: 'Kinder',
          explanation: 'Kind belongs to the -er plural group, giving Kinder.',
        },
        {
          id: 'a1-noun-plural-q2',
          type: 'fill_blank',
          prompt: 'Das ist ein Buch. Ich habe drei ___.',
          correctAnswer: 'Bücher',
          explanation: 'The plural of Buch is Bücher (adding -er with umlaut on the u).',
        },
        { id: 'a1-plural-q3', type: 'multiple_choice', prompt: 'Which article do ALL plural nouns take?', options: ['die', 'der', 'das'], correctAnswer: 'die', explanation: 'Gender disappears in the plural — every noun takes die.' },
        { id: 'a1-plural-q4', type: 'multiple_choice', prompt: 'What is the plural of die Frau?', options: ['die Frauen', 'die Fraue', 'die Fräuen'], correctAnswer: 'die Frauen', explanation: 'Most feminine nouns add -n or -en.' },
        { id: 'a1-plural-q5', type: 'multiple_choice', prompt: 'What is the plural of das Zimmer?', options: ['die Zimmer', 'die Zimmern', 'die Zimmere'], correctAnswer: 'die Zimmer', explanation: 'Nouns ending in -er, -en or -el usually stay the same. Only the article shows the plural.' },
        { id: 'a1-plural-q6', type: 'multiple_choice', prompt: 'What is the plural of das Auto?', options: ['die Autos', 'die Auten', 'die Autoe'], correctAnswer: 'die Autos', explanation: 'Foreign words and words ending in a vowel usually take -s: Autos, Hotels, Kinos.' },
        { id: 'a1-plural-q7', type: 'multiple_choice', prompt: 'Which ending is typical for masculine nouns?', options: ['-e, often with an umlaut', '-en always', '-s always'], correctAnswer: '-e, often with an umlaut', explanation: 'der Stuhl → die Stühle, der Tag → die Tage.' },
        { id: 'a1-plural-q8', type: 'multiple_choice', prompt: 'What extra letter do plural nouns take in the DATIVE?', options: ['-n', '-s', '-e'], correctAnswer: '-n', explanation: 'mit den Kindern, mit den Freunden. Only if the plural does not already end in -n or -s.' },
        { id: 'a1-plural-q9', type: 'multiple_choice', prompt: 'Which nouns almost always add -nen in the plural?', options: ['Female job titles in -in', 'Nouns in -chen', 'Nouns in -er'], correctAnswer: 'Female job titles in -in', explanation: 'die Lehrerin → die Lehrerinnen, die Ärztin → die Ärztinnen.' },
        { id: 'a1-plural-q10', type: 'fill_blank', prompt: 'Complete: Ich habe zwei ___ (der Bruder).', correctAnswer: 'Brüder', explanation: 'Umlaut only, no ending added.' },
        { id: 'a1-plural-q11', type: 'fill_blank', prompt: 'Complete: In der Klasse sind zwanzig ___ (das Kind).', correctAnswer: 'Kinder', explanation: 'Many neuter nouns add -er.' },
        { id: 'a1-plural-q12', type: 'fill_blank', prompt: 'Complete: Ich spiele mit den ___ (das Kind, dative plural).', correctAnswer: 'Kindern', explanation: 'The dative plural adds an extra -n: Kinder → Kindern.' },
        { id: 'a1-plural-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['Bücher', 'Ich', 'drei', 'habe'], correctAnswer: ['Ich', 'habe', 'drei', 'Bücher'], explanation: 'Number then plural noun; no article needed.' },
        { id: 'a1-plural-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['Kindern', 'Ich', 'den', 'helfe'], correctAnswer: ['Ich', 'helfe', 'den', 'Kindern'], explanation: 'helfen takes the dative, and the dative plural adds -n.' },
      ],
      lesson: {
        overview:
          'German plurals cannot be predicted with certainty, which is why they must be learned with the noun. But they are not random either: five patterns cover almost everything, and knowing which pattern a noun’s gender tends towards turns a guess into a good bet.',
        coreRule:
          'Every plural takes die. The five patterns: -e (often + umlaut) · -er (+ umlaut) · -n/-en · -s · no change (sometimes + umlaut).',
        detail: [
          'The article is the one certainty: all plurals take die, whatever the singular gender was.',
          'Pattern 1, -e with or without an umlaut, is typical of masculine nouns: der Tag → die Tage, der Stuhl → die Stühle.',
          'Pattern 2, -er with an umlaut where possible, is typical of short neuter nouns: das Kind → die Kinder, das Buch → die Bücher.',
          'Pattern 3, -n or -en, covers most feminine nouns: die Frau → die Frauen, die Blume → die Blumen. Female job titles in -in double the n: die Lehrerin → die Lehrerinnen.',
          'Pattern 4, -s, covers foreign words and words ending in a vowel: das Auto → die Autos, das Hotel → die Hotels.',
          'Pattern 5, no change, covers nouns ending in -er, -en or -el: das Zimmer → die Zimmer. Sometimes an umlaut appears: der Bruder → die Brüder.',
          'One extra rule catches everyone: in the DATIVE plural an -n is added unless the plural already ends in -n or -s. mit den Kindern, mit den Freunden — but mit den Autos.',
          'Because gender only points to a tendency rather than a rule, the safest habit is to learn every noun in three parts: das Buch, die Bücher.',
        ],
        patterns: [
          '-e / ⸚e: der Tag → die Tage · der Stuhl → die Stühle',
          '-er / ⸚er: das Kind → die Kinder · das Buch → die Bücher',
          '-n / -en: die Frau → die Frauen · die Lehrerin → die Lehrerinnen',
          '-s: das Auto → die Autos · das Hotel → die Hotels',
          'no change: das Zimmer → die Zimmer · der Bruder → die Brüder',
          'Dative plural: mit den Kindern · mit den Freunden',
        ],
        tips: [
          'Learn nouns in three parts from the start: der Stuhl, die Stühle. Adding the plural later means learning the word twice.',
          'Use gender as a hint, not a rule: masculine tends to -e, neuter to -er, feminine to -en.',
          'Remember the dative -n. It is a small ending that appears in very common phrases.',
        ],
        comparisons: [
          { concept: 'die (feminine) vs. die (plural)', explanation: 'The same word for two things. die Frau is one woman, die Frauen is several.' },
          { concept: 'Zimmer vs. Zimmern', explanation: 'Same plural noun, different case. Nominative die Zimmer, dative den Zimmern.' },
          { concept: 'German vs. English plurals', explanation: 'English has essentially one plural ending. German has five patterns, so the plural is part of the word, not a rule applied to it.' },
        ],
        summary: [
          'All plurals take die.',
          'Five patterns: -e, -er, -n/-en, -s, no change.',
          'Masculine → -e, neuter → -er, feminine → -en, as tendencies.',
          'Dative plural adds -n unless it already ends in -n or -s.',
        ],
        mistakes: [
          { wrong: 'die Fraue', why: 'Feminine nouns take -n or -en.', right: 'die Frauen' },
          { wrong: 'die Zimmern (nominative)', why: 'The -n belongs only to the dative plural.', right: 'die Zimmer' },
          { wrong: 'Ich spiele mit den Kinder.', why: 'The dative plural adds -n.', right: 'Ich spiele mit den Kindern.' },
          { wrong: 'der Bücher', why: 'Every plural takes die.', right: 'die Bücher' },
        ],
        checks: [
          { question: 'Which article do all plurals take?', answer: 'die', explanation: 'Gender vanishes in the plural.' },
          { question: 'What is the plural of das Buch?', answer: 'die Bücher', explanation: '-er with an umlaut.' },
          { question: 'What happens in the dative plural?', answer: 'An -n is added.', explanation: 'Unless it already ends in -n or -s.' },
          { question: 'What is the plural of die Lehrerin?', answer: 'die Lehrerinnen', explanation: '-in becomes -innen.' },
        ],
        recap: [
          { front: 'All plurals', back: 'die' },
          { front: 'der Tag', back: 'die Tage (-e)' },
          { front: 'das Buch', back: 'die Bücher (-er + umlaut)' },
          { front: 'die Frau', back: 'die Frauen (-en)' },
          { front: 'das Auto', back: 'die Autos (-s)' },
          { front: 'das Zimmer', back: 'die Zimmer (no change)' },
          { front: 'Dative plural', back: 'add -n — mit den Kindern' },
        ],
        choices: [
          { question: 'Which article do ALL plurals take?', options: ['die', 'der', 'das'], correctIndex: 0, explanation: 'Gender disappears.' },
          { question: 'What is the plural of das Auto?', options: ['die Autos', 'die Auten', 'die Autoe'], correctIndex: 0, explanation: 'Foreign words take -s.' },
          { question: 'What extra letter appears in the dative plural?', options: ['-n', '-s', '-e'], correctIndex: 0, explanation: 'mit den Kindern.' },
        ],
        blanks: [
          { sentence: 'Ich habe zwei ___ (der Bruder).', answer: 'Brüder', explanation: 'Umlaut only.' },
          { sentence: 'In der Klasse sind zwanzig ___ (das Kind).', answer: 'Kinder', explanation: 'Neuter -er.' },
          { sentence: 'Ich spiele mit den ___ (das Kind, dative).', answer: 'Kindern', explanation: 'Dative plural -n.' },
        ],
        builds: [
          { prompt: 'Build: I / have / three books', correctAnswer: 'Ich habe drei Bücher.', explanation: 'No article after a number.' },
          { prompt: 'Build: I / help / the children (dative)', correctAnswer: 'Ich helfe den Kindern.', explanation: 'helfen + dative plural with -n.' },
          { prompt: 'Build: the rooms / are / big', correctAnswer: 'Die Zimmer sind groß.', explanation: 'No change in the plural.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-nominative-case',
      level: 'A1',
      category: 'Cases',
      title: 'Nominative Case — The Subject',
      summary: 'The nominative case marks the subject — who or what performs the action.',
      explanation:
        'In German the article signals grammatical role. The nominative is the "base" form you find in dictionaries. Definite articles in nominative: der (masculine), die (feminine), das (neuter), die (plural). Indefinite: ein (masculine/neuter), eine (feminine).',
      whyItMatters: 'You use nominative every time you say who is doing something, which is every sentence with an active verb.',
      quickTip: 'Ask "who or what is performing the action?" — that noun is in nominative.',
      commonMistakes: [
        'Using accusative den forms for the subject of the sentence.',
        'Not recognising that plural die looks the same as feminine singular die.',
        'Using object pronouns (mich) as subjects — use ich, du, er, sie, etc.',
      ],
      examples: [
        { german: 'Der Hund bellt laut.', english: 'The dog barks loudly. (masculine nominative)' },
        { german: 'Eine Frau wartet draußen.', english: 'A woman is waiting outside. (feminine nominative)' },
        { german: 'Das Kind schläft.', english: 'The child is sleeping. (neuter nominative)' },
        { german: 'Die Kinder spielen.', english: 'The children are playing. (plural nominative)' },
      ],
      quiz: [
        {
          id: 'a1-nominative-case-q1',
          type: 'multiple_choice',
          prompt: '"___ Mann liest." Which article is correct for the subject?',
          options: ['Den', 'Dem', 'Der'],
          correctAnswer: 'Der',
          explanation: 'As the subject, the masculine noun takes the nominative article der.',
        },
        {
          id: 'a1-nominative-case-q2',
          type: 'fill_blank',
          prompt: '___ Buch ist interessant. (the book — neuter)',
          correctAnswer: 'Das',
          explanation: 'Buch is neuter and as the subject takes the nominative article das.',
        },
        { id: 'a1-nom-q3', type: 'multiple_choice', prompt: 'Which question finds the nominative?', options: ['Wer? or Was?', 'Wen? or Was?', 'Wem?'], correctAnswer: 'Wer? or Was?', explanation: 'Wer macht das? — the answer is the subject, in the nominative.' },
        { id: 'a1-nom-q4', type: 'multiple_choice', prompt: 'In "Der Hund beißt den Mann", who is doing the biting?', options: ['der Hund', 'den Mann', 'It is ambiguous'], correctAnswer: 'der Hund', explanation: 'The nominative marks the doer. Word order does not decide it — the article does.' },
        { id: 'a1-nom-q5', type: 'multiple_choice', prompt: 'What happens after sein, werden and bleiben?', options: ['The following noun is also nominative', 'It becomes accusative', 'It becomes dative'], correctAnswer: 'The following noun is also nominative', explanation: 'Er ist ein guter Lehrer — both sides of sein are nominative. These verbs link rather than act.' },
        { id: 'a1-nom-q6', type: 'multiple_choice', prompt: 'Choose: ___ Mann arbeitet hier.', options: ['Der', 'Den', 'Dem'], correctAnswer: 'Der', explanation: 'He is the subject, so nominative der.' },
        { id: 'a1-nom-q7', type: 'multiple_choice', prompt: 'Which forms are IDENTICAL in nominative and accusative?', options: ['feminine, neuter and plural', 'all four', 'only masculine'], correctAnswer: 'feminine, neuter and plural', explanation: 'Only masculine changes (der → den). That is why the nominative is the easiest case.' },
        { id: 'a1-nom-q8', type: 'multiple_choice', prompt: 'Which case is a noun in when you look it up in a dictionary?', options: ['Nominative', 'Accusative', 'Dative'], correctAnswer: 'Nominative', explanation: 'It is the base form — the one you learn with the noun.' },
        { id: 'a1-nom-q9', type: 'fill_blank', prompt: 'Complete: ___ Frau kommt aus Spanien.', correctAnswer: 'Die', explanation: 'Subject, feminine nominative.' },
        { id: 'a1-nom-q10', type: 'fill_blank', prompt: 'Complete: Das ist ___ Lehrer. (indefinite, masculine)', correctAnswer: 'ein', explanation: 'After sein the noun stays nominative: ein Lehrer, not einen.' },
        { id: 'a1-nom-q11', type: 'fill_blank', prompt: 'Complete: ___ Kinder spielen draußen.', correctAnswer: 'Die', explanation: 'All plurals take die.' },
        { id: 'a1-nom-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['ist', 'Der', 'mein Bruder', 'Mann'], correctAnswer: ['Der', 'Mann', 'ist', 'mein Bruder'], explanation: 'Both sides of sein are nominative.' },
        { id: 'a1-nom-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['Die', 'kommt', 'aus Berlin', 'Frau'], correctAnswer: ['Die', 'Frau', 'kommt', 'aus Berlin'], explanation: 'Subject first, verb second.' },
        { id: 'a1-nom-q14', type: 'multiple_choice', prompt: 'Why is the nominative worth learning first?', options: ['It is the base form every other case is built from', 'It is the rarest', 'It only applies to people'], correctAnswer: 'It is the base form every other case is built from', explanation: 'Learn der Tisch, and den/dem are small changes to something you already know.' },
      ],
      lesson: {
        overview:
          'The nominative is the case of the subject — whoever or whatever performs the action. It is also the form you learn a noun in and the form a dictionary gives, so it is the baseline every other case is measured against.',
        coreRule:
          'der (m) · die (f) · das (n) · die (pl). Find it by asking Wer? or Was? before the verb.',
        detail: [
          'The subject does the action: Der Mann arbeitet. Die Frau kommt. Das Kind spielt.',
          'Test it with Wer? for people and Was? for things: Wer arbeitet? — der Mann.',
          'German marks the subject with the article rather than with word order, which is why Den Mann beißt der Hund still means the dog does the biting.',
          'After sein, werden and bleiben the noun that follows is ALSO nominative, because these verbs link rather than act: Er ist ein guter Lehrer. Sie wird Ärztin.',
          'That is why it is Das ist ein Mann and not einen Mann — a very common early error.',
          'Only the masculine differs between nominative and accusative (der/den). Feminine, neuter and plural look identical, which makes the nominative the least demanding case.',
          'Every noun should be learned in the nominative with its article: der Tisch, die Lampe, das Buch. The other cases are then small adjustments to something already known.',
        ],
        patterns: [
          'Subject: Der Mann arbeitet. · Die Frau kommt. · Das Kind spielt.',
          'Plural: Die Kinder spielen draußen.',
          'After sein: Das ist ein Lehrer. · Er ist mein Bruder.',
          'After werden: Sie wird Ärztin.',
          'Question: Wer kommt heute? · Was steht auf dem Tisch?',
        ],
        tips: [
          'Ask Wer or Was before the verb. Whatever answers is the nominative.',
          'Remember that sein keeps both sides nominative — it is the single most useful exception at A1.',
          'Learn every noun with its nominative article and the rest of the case system becomes cheap.',
        ],
        comparisons: [
          { concept: 'Nominative vs. accusative', explanation: 'Subject vs object, and only the masculine looks different: der Mann sieht den Hund.' },
          { concept: 'Wer? vs. Wen?', explanation: 'Wer finds the subject, Wen finds the accusative object.' },
          { concept: 'sein vs. an ordinary verb', explanation: 'Ich sehe einen Lehrer (accusative object) vs Ich bin ein Lehrer (nominative after sein).' },
        ],
        summary: [
          'der · die · das · die — the subject case.',
          'Found by asking Wer? or Was?',
          'sein, werden and bleiben keep the nominative on both sides.',
          'The dictionary form of every noun.',
        ],
        mistakes: [
          { wrong: 'Das ist einen Mann.', why: 'After sein the noun stays nominative.', right: 'Das ist ein Mann.' },
          { wrong: 'Den Mann arbeitet hier.', why: 'The subject must be nominative.', right: 'Der Mann arbeitet hier.' },
          { wrong: 'Er wird einen Arzt.', why: 'werden also takes the nominative.', right: 'Er wird Arzt.' },
          { wrong: 'Dem Kind spielt draußen.', why: 'The subject is nominative, not dative.', right: 'Das Kind spielt draußen.' },
        ],
        checks: [
          { question: 'Which question finds the nominative?', answer: 'Wer? or Was?', explanation: 'Asked before the verb.' },
          { question: 'What case follows sein?', answer: 'Nominative.', explanation: 'Das ist ein Mann.' },
          { question: 'Which gender differs between nominative and accusative?', answer: 'Only masculine.', explanation: 'der → den.' },
          { question: 'Which case does a dictionary give?', answer: 'Nominative.', explanation: 'The base form.' },
        ],
        recap: [
          { front: 'Nominative articles', back: 'der · die · das · die' },
          { front: 'Test question', back: 'Wer? / Was?' },
          { front: 'Job', back: 'the subject — the doer' },
          { front: 'After sein / werden / bleiben', back: 'stays nominative' },
          { front: 'Das ist ___ Mann', back: 'ein — not einen' },
          { front: 'vs accusative', back: 'only masculine changes' },
        ],
        choices: [
          { question: 'Which question finds the nominative?', options: ['Wer? or Was?', 'Wen?', 'Wem?'], correctIndex: 0, explanation: 'Subject question.' },
          { question: 'What happens after sein?', options: ['The noun stays nominative', 'It becomes accusative', 'It becomes dative'], correctIndex: 0, explanation: 'Linking verb.' },
          { question: '___ Mann arbeitet hier.', options: ['Der', 'Den', 'Dem'], correctIndex: 0, explanation: 'Subject.' },
        ],
        blanks: [
          { sentence: '___ Frau kommt aus Spanien.', answer: 'Die', explanation: 'Feminine subject.' },
          { sentence: 'Das ist ___ Lehrer. (indefinite, masculine)', answer: 'ein', explanation: 'Nominative after sein.' },
          { sentence: '___ Kinder spielen draußen.', answer: 'Die', explanation: 'Plural.' },
        ],
        builds: [
          { prompt: 'Build: the man / works / here', correctAnswer: 'Der Mann arbeitet hier.', explanation: 'Subject in the nominative.' },
          { prompt: 'Build: that / is / a teacher', correctAnswer: 'Das ist ein Lehrer.', explanation: 'Nominative after sein.' },
          { prompt: 'Build: the children / are playing / outside', correctAnswer: 'Die Kinder spielen draußen.', explanation: 'Plural subject.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-accusative-case',
      level: 'A1',
      category: 'Cases',
      title: 'Accusative Case — The Direct Object',
      summary: 'The accusative marks the direct object — what the action directly affects.',
      explanation:
        'The accusative is mostly identical to the nominative except for masculine singular: der → den, ein → einen. Feminine, neuter, and plural forms stay unchanged from nominative. Accusative also applies after a set of prepositions: durch, für, gegen, ohne, um.',
      whyItMatters: 'Without accusative you cannot correctly say "I see the man" vs "the man sees me" — getting the forms right changes the entire meaning.',
      quickTip: 'Only masculine changes in accusative. Remember den as the signal word.',
      commonMistakes: [
        'Changing feminine or neuter articles in accusative when they do not change.',
        'Forgetting ein → einen for masculine direct objects.',
        'Confusing nominative and accusative when both subject and object are nouns.',
      ],
      examples: [
        { german: 'Ich kaufe den Apfel.', english: 'I am buying the apple. (masculine → den)' },
        { german: 'Ich sehe eine Katze.', english: 'I see a cat. (feminine eine — unchanged)' },
        { german: 'Er liest das Buch.', english: 'He is reading the book. (neuter das — unchanged)' },
        { german: 'Wir brauchen einen Computer.', english: 'We need a computer. (ein → einen)' },
      ],
      quiz: [
        {
          id: 'a1-accusative-case-q1',
          type: 'multiple_choice',
          prompt: '"Ich kaufe ___ Kaffee." (der Kaffee)',
          options: ['der', 'den', 'dem'],
          correctAnswer: 'den',
          explanation: 'Kaffee is masculine. As direct object in accusative, der changes to den.',
        },
        {
          id: 'a1-accusative-case-q2',
          type: 'fill_blank',
          prompt: 'Wir kaufen ___ Wohnung. (eine Wohnung — feminine)',
          correctAnswer: 'eine',
          explanation: 'Wohnung is feminine. Feminine accusative article is eine — unchanged from nominative.',
        },
        { id: 'a1-akk-q3', type: 'multiple_choice', prompt: 'Choose: Ich sehe ___ Hund.', options: ['den', 'der', 'dem'], correctAnswer: 'den', explanation: 'der Hund is masculine, and the object of sehen is accusative: den Hund.' },
        { id: 'a1-akk-q4', type: 'multiple_choice', prompt: 'Choose: Sie liest ___ Buch.', options: ['das', 'den', 'dem'], correctAnswer: 'das', explanation: 'Neuter das does not change in the accusative.' },
        { id: 'a1-akk-q5', type: 'multiple_choice', prompt: 'Which article changes in the accusative?', options: ['masculine only', 'feminine only', 'all three'], correctAnswer: 'masculine only', explanation: 'der → den, ein → einen. Feminine, neuter and plural stay the same.' },
        { id: 'a1-akk-q6', type: 'multiple_choice', prompt: 'Choose: Ich möchte ___ Kaffee, bitte.', options: ['einen', 'ein', 'eine'], correctAnswer: 'einen', explanation: 'der Kaffee is masculine and möchten takes an accusative object.' },
        { id: 'a1-akk-q7', type: 'multiple_choice', prompt: 'Choose: Der Film dauert ___ Stunde.', options: ['eine', 'einen', 'ein'], correctAnswer: 'eine', explanation: 'Durations stand in the accusative, but die Stunde is feminine so eine is unchanged.' },
        { id: 'a1-akk-q8', type: 'multiple_choice', prompt: 'Which preposition always takes the accusative?', options: ['für', 'mit', 'bei'], correctAnswer: 'für', explanation: 'für, ohne, gegen, um and durch always take the accusative. mit and bei take the dative.' },
        { id: 'a1-akk-q9', type: 'multiple_choice', prompt: 'Choose: Das Geschenk ist für ___ Bruder.', options: ['meinen', 'mein', 'meinem'], correctAnswer: 'meinen', explanation: 'für takes the accusative, and possessives follow the ein pattern: mein → meinen.' },
        { id: 'a1-akk-q10', type: 'fill_blank', prompt: 'Complete: Ich trinke ___ Tee. (definite, masculine)', correctAnswer: 'den', explanation: 'der Tee becomes den Tee as the object.' },
        { id: 'a1-akk-q11', type: 'fill_blank', prompt: 'Complete: Wir brauchen ___ Tisch. (indefinite, masculine)', correctAnswer: 'einen', explanation: 'brauchen takes the accusative: einen Tisch.' },
        { id: 'a1-akk-q12', type: 'fill_blank', prompt: 'Complete: Ich habe ___ Zeit. (negation, feminine)', correctAnswer: 'keine', explanation: 'die Zeit is feminine, so kein takes -e and stays unchanged in the accusative.' },
        { id: 'a1-akk-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['den', 'Ich', 'Film', 'sehe'], correctAnswer: ['Ich', 'sehe', 'den', 'Film'], explanation: 'Subject, verb, then the accusative object.' },
        { id: 'a1-akk-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['für', 'ist', 'dich', 'Das'], correctAnswer: ['Das', 'ist', 'für', 'dich'], explanation: 'für takes the accusative, so du becomes dich.' },
      ],
      lesson: {
        overview:
          'The accusative marks the thing a verb acts on — what you see, buy, need or have. In German it is visible in the article, and only in one place: masculine. Learn that single change and the accusative is largely done.',
        coreRule:
          'Masculine der → den, ein → einen, mein → meinen, kein → keinen. Feminine, neuter and plural do not change.',
        detail: [
          'Find the accusative by asking wen? or was? after the verb: Ich sehe wen? — den Mann.',
          'The subject stays nominative; only the object shifts. Der Mann sieht den Hund and Der Hund sieht den Mann are different sentences with the same words.',
          'All ein-words follow the same pattern: ein/einen, mein/meinen, dein/deinen, kein/keinen. Learn one and you have them all.',
          'Some prepositions force the accusative regardless of meaning: für, ohne, gegen, um, durch. A common memory hook is FOGUD.',
          'Time spans and dates take the accusative too: Ich bleibe einen Monat. Der Kurs dauert eine Stunde.',
          'Pronouns change as well: ich → mich, du → dich, er → ihn, wir → uns, ihr → euch. sie and es stay the same.',
          'A handful of common verbs take the dative instead — helfen, danken, gehören, gefallen. Those are the exception and are worth learning as a list.',
        ],
        patterns: [
          'Verb + object: Ich sehe den Mann / die Frau / das Kind.',
          'Indefinite: Ich habe einen Bruder / eine Schwester / ein Kind.',
          'Negated: Ich habe keinen Hund / keine Zeit / kein Geld.',
          'Preposition: für den Vater · ohne die Tasche · gegen das Auto.',
          'Pronoun: Ich sehe ihn. · Das ist für dich.',
        ],
        tips: [
          'When you say a masculine noun as an object, hear the -n coming: den, einen, meinen, keinen.',
          'Test any sentence with wen oder was? If the answer is the noun, it is accusative.',
          'Memorise the five accusative prepositions as a chant — für, ohne, gegen, um, durch — and never think about them again.',
        ],
        comparisons: [
          { concept: 'Nominative vs. accusative', explanation: 'The nominative does the action, the accusative receives it. Der Hund beißt den Mann has a very different meaning from Den Hund beißt der Mann.' },
          { concept: 'Accusative vs. dative prepositions', explanation: 'für, ohne, gegen, um, durch always take the accusative; mit, bei, von, zu, aus, nach, seit always take the dative.' },
          { concept: 'kein vs. nicht', explanation: 'kein negates a noun and takes accusative endings: Ich habe keinen Hund. nicht negates a verb or adjective.' },
        ],
        summary: [
          'Only masculine changes: den, einen, meinen, keinen.',
          'Ask wen? or was? to find the accusative.',
          'für, ohne, gegen, um, durch always take it.',
          'Pronouns: mich, dich, ihn, uns, euch.',
        ],
        mistakes: [
          { wrong: 'Ich sehe der Mann.', why: 'The object of sehen must be accusative.', right: 'Ich sehe den Mann.' },
          { wrong: 'Ich habe ein Bruder.', why: 'Masculine ein becomes einen as an object.', right: 'Ich habe einen Bruder.' },
          { wrong: 'Das Geschenk ist für mein Vater.', why: 'für forces the accusative: mein becomes meinen.', right: 'Das Geschenk ist für meinen Vater.' },
          { wrong: 'Ich helfe den Mann.', why: 'helfen is one of the dative verbs.', right: 'Ich helfe dem Mann.' },
        ],
        checks: [
          { question: 'Which question finds the accusative?', answer: 'wen? or was?', explanation: 'Ich sehe wen? — den Mann.' },
          { question: 'What happens to mein in the masculine accusative?', answer: 'It becomes meinen.', explanation: 'All ein-words share this pattern.' },
          { question: 'Name the five accusative prepositions.', answer: 'für, ohne, gegen, um, durch', explanation: 'They take the accusative every time, whatever the meaning.' },
          { question: 'Does die Frau change in the accusative?', answer: 'No — it stays die Frau.', explanation: 'Only masculine is visibly marked.' },
        ],
        recap: [
          { front: 'der → ?', back: 'den — Ich sehe den Mann' },
          { front: 'ein → ?', back: 'einen — Ich habe einen Hund' },
          { front: 'die (feminine) → ?', back: 'die — unchanged' },
          { front: 'das → ?', back: 'das — unchanged' },
          { front: 'für, ohne, gegen, um, durch', back: 'always accusative' },
          { front: 'ich, du, er → ?', back: 'mich, dich, ihn' },
        ],
        choices: [
          { question: 'Ich sehe ___ Hund.', options: ['den', 'der', 'dem'], correctIndex: 0, explanation: 'Masculine accusative.' },
          { question: 'Ich möchte ___ Kaffee, bitte.', options: ['einen', 'ein', 'eine'], correctIndex: 0, explanation: 'der Kaffee as an object.' },
          { question: 'Das Geschenk ist für ___ Bruder.', options: ['meinen', 'mein', 'meinem'], correctIndex: 0, explanation: 'für + accusative.' },
        ],
        blanks: [
          { sentence: 'Ich trinke ___ Tee. (definite, masculine)', answer: 'den', explanation: 'der → den.' },
          { sentence: 'Wir brauchen ___ Tisch. (indefinite, masculine)', answer: 'einen', explanation: 'ein → einen.' },
          { sentence: 'Ich habe ___ Zeit. (negation, feminine)', answer: 'keine', explanation: 'Feminine kein takes -e and does not change.' },
        ],
        builds: [
          { prompt: 'Build: I / see / the film', correctAnswer: 'Ich sehe den Film.', explanation: 'Masculine object: den.' },
          { prompt: 'Build: that / is / for you (du)', correctAnswer: 'Das ist für dich.', explanation: 'für takes the accusative pronoun dich.' },
          { prompt: 'Build: we / need / a table', correctAnswer: 'Wir brauchen einen Tisch.', explanation: 'Masculine indefinite object: einen.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-sein',
      level: 'A1',
      category: 'Verbs: Present Tense',
      title: 'The Verb sein — To Be',
      summary: 'sein is the most important irregular verb in German and must be memorised in all forms.',
      explanation:
        'sein is used for identity, origin, profession, states, and as a Perfekt and passive auxiliary. Its forms are completely irregular: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. There is no pattern to derive these from the infinitive — memorisation is the only route.',
      whyItMatters: 'sein appears in virtually every conversation — you cannot say who you are, where you are from, how you feel, or describe anything without it.',
      quickTip: 'Chant the full paradigm daily: bin — bist — ist — sind — seid — sind.',
      commonMistakes: [
        'Saying "ich ist" instead of "ich bin."',
        'Using sein where haben is needed — German says Ich habe Hunger, not Ich bin hungrig for hunger.',
        'Forgetting that ihr (you all) takes seid, not sind.',
      ],
      examples: [
        { german: 'Ich bin Lehrerin.', english: 'I am a teacher.' },
        { german: 'Du bist sehr müde.', english: 'You are very tired.' },
        { german: 'Er ist aus Österreich.', english: 'He is from Austria.' },
        { german: 'Wir sind gute Freunde.', english: 'We are good friends.' },
        { german: 'Seid ihr fertig?', english: 'Are you all done?' },
      ],
      quiz: [
        {
          id: 'a1-sein-q1',
          type: 'multiple_choice',
          prompt: '"Sie (she) ___ Studentin."',
          options: ['bin', 'bist', 'ist'],
          correctAnswer: 'ist',
          explanation: 'Third-person singular of sein is ist.',
        },
        {
          id: 'a1-sein-q2',
          type: 'fill_blank',
          prompt: 'Wir ___ sehr glücklich.',
          correctAnswer: 'sind',
          explanation: 'First-person plural of sein is sind.',
        },
        { id: 'a1-sein-q3', type: 'multiple_choice', prompt: 'Choose: Ich ___ Lehrerin von Beruf.', options: ['bin', 'bist', 'ist'], correctAnswer: 'bin', explanation: 'ich bin. Jobs take no article in German: Ich bin Lehrerin, not eine Lehrerin.' },
        { id: 'a1-sein-q4', type: 'multiple_choice', prompt: 'Choose: ___ du müde?', options: ['Bist', 'Bin', 'Seid'], correctAnswer: 'Bist', explanation: 'du bist, and in a yes/no question the verb comes first.' },
        { id: 'a1-sein-q5', type: 'multiple_choice', prompt: 'Choose: ___ ihr schon fertig?', options: ['Seid', 'Sind', 'Bist'], correctAnswer: 'Seid', explanation: 'ihr seid — the one form that looks least like the others.' },
        { id: 'a1-sein-q6', type: 'multiple_choice', prompt: 'Choose: Meine Eltern ___ heute nicht zu Hause.', options: ['sind', 'seid', 'ist'], correctAnswer: 'sind', explanation: 'A plural subject takes sind. seid belongs only to ihr.' },
        { id: 'a1-sein-q7', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich bin ein Arzt.', 'Ich bin Arzt.', 'Ich bin der Arzt von Beruf.'], correctAnswer: 'Ich bin Arzt.', explanation: 'Professions and nationalities drop the article after sein.' },
        { id: 'a1-sein-q8', type: 'multiple_choice', prompt: 'Choose: ___ Sie Herr Weber?', options: ['Sind', 'Seid', 'Bist'], correctAnswer: 'Sind', explanation: 'Formal Sie always takes sind, capitalised.' },
        { id: 'a1-sein-q9', type: 'fill_blank', prompt: 'Complete: Das Wetter ___ heute sehr schön.', correctAnswer: 'ist', explanation: 'das Wetter is third person singular: ist.' },
        { id: 'a1-sein-q10', type: 'fill_blank', prompt: 'Complete: ___ ihr aus Deutschland?', correctAnswer: 'Seid', explanation: 'ihr seid, verb first in a yes/no question.' },
        { id: 'a1-sein-q11', type: 'fill_blank', prompt: 'Complete: Ich ___ zwanzig Jahre alt.', correctAnswer: 'bin', explanation: 'Age uses sein, not haben: Ich bin 20 Jahre alt.' },
        { id: 'a1-sein-q12', type: 'fill_blank', prompt: 'Complete: Wo ___ du gerade?', correctAnswer: 'bist', explanation: 'du bist. The question word wo comes first, the verb second.' },
        { id: 'a1-sein-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['aus Indien', 'Ich', 'bin'], correctAnswer: ['Ich', 'bin', 'aus Indien'], explanation: 'Subject, verb, then the rest.' },
        { id: 'a1-sein-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['Sie', 'Wie alt', 'sind'], correctAnswer: ['Wie alt', 'sind', 'Sie'], explanation: 'Wie alt is one question phrase in first position, then the verb.' },
      ],
      lesson: {
        overview:
          'sein is the most common verb in German and the most irregular. Its six forms share almost no letters with each other or with the infinitive, so they cannot be worked out — they have to be known cold. Everything else in A1 leans on them.',
        coreRule:
          'ich bin · du bist · er/sie/es ist · wir sind · ihr seid · sie/Sie sind.',
        detail: [
          'sein links a subject to a description: a job, an origin, an age, a state, a place. Ich bin Lehrer. Ich bin aus Indien. Ich bin müde.',
          'After sein, professions and nationalities take no article: Ich bin Arzt, not Ich bin ein Arzt. English needs the article here and German does not, which makes this a persistent error.',
          'Age uses sein, not haben: Ich bin 25 Jahre alt. Many languages use "have" for age, and that habit transfers.',
          'ihr seid is the form learners forget most, because it resembles nothing else in the set. It is worth saying aloud on its own.',
          'wir sind, sie sind and Sie sind are identical. Only the pronoun and the capital S of formal Sie distinguish them.',
          'sein is also the auxiliary for the Perfekt of movement verbs: Ich bin gefahren. So learning it now pays off twice.',
          'Its past form is war (see the separate topic) — and in speech Germans use war rather than the Perfekt of sein.',
        ],
        patterns: [
          'Statement: Ich bin müde. · Du bist nett. · Er ist zu Hause.',
          'Yes/no question: Bist du müde? · Seid ihr fertig? · Sind Sie Herr Weber?',
          'W-question: Wie alt bist du? · Wo ist der Bahnhof? · Woher sind Sie?',
          'Negation: Ich bin nicht müde. · Das ist kein Problem.',
        ],
        tips: [
          'Say the six forms in order every day for a week. sein is used too often to look up.',
          'If you catch yourself saying "Ich bin ein Student", drop the ein — that one edit fixes a whole class of sentences.',
          'Pair it with haben from the start: the two together cover most simple statements.',
        ],
        comparisons: [
          { concept: 'sein vs. haben', explanation: 'sein says what or how someone is; haben says what they possess. Ich bin müde (a state) vs. Ich habe Zeit (a possession).' },
          { concept: 'ihr seid vs. sie sind', explanation: 'Both are plural "you/they", but seid belongs only to ihr. Using sind for ihr is the most frequent slip.' },
          { concept: 'Age: sein vs. haben', explanation: 'German uses sein — Ich bin 25. Many other languages use "have", and that is where Ich habe 25 Jahre comes from.' },
        ],
        summary: [
          'bin · bist · ist · sind · seid · sind.',
          'No article after sein for jobs and nationalities.',
          'Age takes sein, not haben.',
          'ihr seid is the form to drill separately.',
        ],
        mistakes: [
          { wrong: 'Ich bin ein Lehrer.', why: 'Professions take no article after sein.', right: 'Ich bin Lehrer.' },
          { wrong: 'Ich habe 25 Jahre.', why: 'German states age with sein.', right: 'Ich bin 25 Jahre alt.' },
          { wrong: 'Ihr sind fertig.', why: 'ihr takes seid, not sind.', right: 'Ihr seid fertig.' },
          { wrong: 'Du bin müde.', why: 'The form must match the subject du.', right: 'Du bist müde.' },
        ],
        checks: [
          { question: 'What is the ihr form of sein?', answer: 'seid', explanation: 'The one form that resembles no other.' },
          { question: 'How do you say "I am a doctor"?', answer: 'Ich bin Arzt.', explanation: 'No article before the profession.' },
          { question: 'Which three pronouns take sind?', answer: 'wir, sie (they) and Sie (formal you)', explanation: 'Identical forms; only the pronoun tells them apart.' },
          { question: 'How do you give your age?', answer: 'Ich bin … Jahre alt.', explanation: 'With sein, never with haben.' },
        ],
        recap: [
          { front: 'ich', back: 'bin' },
          { front: 'du', back: 'bist' },
          { front: 'er / sie / es', back: 'ist' },
          { front: 'wir', back: 'sind' },
          { front: 'ihr', back: 'seid' },
          { front: 'sie / Sie', back: 'sind' },
          { front: 'Ich bin ___ Arzt.', back: 'Nothing — no article after sein for a job' },
        ],
        choices: [
          { question: 'Ich ___ Lehrerin von Beruf.', options: ['bin', 'bist', 'ist'], correctIndex: 0, explanation: 'ich bin.' },
          { question: '___ ihr schon fertig?', options: ['Seid', 'Sind', 'Bist'], correctIndex: 0, explanation: 'ihr seid.' },
          { question: 'Meine Eltern ___ nicht zu Hause.', options: ['sind', 'seid', 'ist'], correctIndex: 0, explanation: 'Plural takes sind.' },
        ],
        blanks: [
          { sentence: 'Das Wetter ___ heute sehr schön.', answer: 'ist', explanation: 'Third person singular.' },
          { sentence: 'Ich ___ zwanzig Jahre alt.', answer: 'bin', explanation: 'Age takes sein.' },
          { sentence: 'Wo ___ du gerade?', answer: 'bist', explanation: 'du bist, verb in second position.' },
        ],
        builds: [
          { prompt: 'Build: I / am / from India', correctAnswer: 'Ich bin aus Indien.', explanation: 'Origin uses aus.' },
          { prompt: 'Build: how old / are / you (formal)', correctAnswer: 'Wie alt sind Sie?', explanation: 'Wie alt is one phrase in first position.' },
          { prompt: 'Build: are / you all / ready', correctAnswer: 'Seid ihr fertig?', explanation: 'ihr seid, verb first in a yes/no question.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-haben',
      level: 'A1',
      category: 'Verbs: Present Tense',
      title: 'The Verb haben — To Have',
      summary: 'haben expresses possession and doubles as the Perfekt auxiliary for most verbs.',
      explanation:
        'haben expresses possession, relationships ("I have a sister"), and physical states (hunger, thirst, pain). Its forms: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben. The stem vowel changes in du and er forms — the b of haben disappears: hast and hat.',
      whyItMatters: 'haben is in constant use — you need it for possession, physical states, and as the most common Perfekt auxiliary.',
      quickTip: 'Note the irregularity: habe → hast → hat (the b drops in du and er/sie/es).',
      commonMistakes: [
        'Saying "ich hat" instead of "ich habe."',
        'Forgetting haben as an auxiliary in Perfekt.',
        'Confusing haben and sein as auxiliaries — most verbs take haben.',
      ],
      examples: [
        { german: 'Ich habe zwei Geschwister.', english: 'I have two siblings.' },
        { german: 'Hast du einen Stift?', english: 'Do you have a pen?' },
        { german: 'Er hat Fieber.', english: 'He has a fever.' },
        { german: 'Wir haben heute keine Zeit.', english: 'We have no time today.' },
      ],
      quiz: [
        {
          id: 'a1-haben-q1',
          type: 'multiple_choice',
          prompt: '"Er ___ einen Bruder."',
          options: ['habe', 'hast', 'hat'],
          correctAnswer: 'hat',
          explanation: 'Third-person singular of haben is hat.',
        },
        {
          id: 'a1-haben-q2',
          type: 'fill_blank',
          prompt: 'Ich ___ Hunger.',
          correctAnswer: 'habe',
          explanation: 'First-person singular of haben is habe. Hunger is expressed with haben in German.',
        },
        { id: 'a1-haben-q3', type: 'multiple_choice', prompt: 'Choose: ___ du morgen Zeit?', options: ['Hast', 'Habt', 'Habe'], correctAnswer: 'Hast', explanation: 'du hast, and the verb comes first in a yes/no question.' },
        { id: 'a1-haben-q4', type: 'multiple_choice', prompt: 'Choose: ___ ihr Kinder?', options: ['Habt', 'Haben', 'Hast'], correctAnswer: 'Habt', explanation: 'ihr habt. Note it drops the -e of the stem: not habet.' },
        { id: 'a1-haben-q5', type: 'multiple_choice', prompt: 'Choose: Wir ___ leider keine Zeit.', options: ['haben', 'habt', 'hat'], correctAnswer: 'haben', explanation: 'wir haben, identical to the infinitive.' },
        { id: 'a1-haben-q6', type: 'multiple_choice', prompt: 'Which is correct?', options: ['Ich bin Hunger.', 'Ich habe Hunger.', 'Ich habe hungrig.'], correctAnswer: 'Ich habe Hunger.', explanation: 'Hunger, Durst, Angst and Zeit all take haben plus a bare noun — no article.' },
        { id: 'a1-haben-q7', type: 'multiple_choice', prompt: 'Choose: Sie ___ einen Hund und eine Katze.', options: ['hat', 'habt', 'habe'], correctAnswer: 'hat', explanation: 'Sie (she) is third person singular: hat.' },
        { id: 'a1-haben-q8', type: 'multiple_choice', prompt: 'Which sentence uses haben correctly for age?', options: ['Ich habe 30 Jahre.', 'Ich bin 30 Jahre alt.', 'Ich habe 30 Jahre alt.'], correctAnswer: 'Ich bin 30 Jahre alt.', explanation: 'A trap: age is the one place German uses sein, not haben.' },
        { id: 'a1-haben-q9', type: 'fill_blank', prompt: 'Complete: ___ Sie einen Moment Zeit?', correctAnswer: 'Haben', explanation: 'Formal Sie takes haben, capitalised, verb first.' },
        { id: 'a1-haben-q10', type: 'fill_blank', prompt: 'Complete: Mein Bruder ___ heute Geburtstag.', correctAnswer: 'hat', explanation: 'Third person singular: hat. Geburtstag haben is the fixed phrase.' },
        { id: 'a1-haben-q11', type: 'fill_blank', prompt: 'Complete: Wir ___ gestern viel gearbeitet.', correctAnswer: 'haben', explanation: 'haben is also the Perfekt auxiliary: wir haben gearbeitet.' },
        { id: 'a1-haben-q12', type: 'fill_blank', prompt: 'Complete: ___ du Angst?', correctAnswer: 'Hast', explanation: 'Angst haben — a state expressed with haben and no article.' },
        { id: 'a1-haben-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['einen Bruder', 'Ich', 'habe'], correctAnswer: ['Ich', 'habe', 'einen Bruder'], explanation: 'der Bruder becomes einen Bruder as the accusative object.' },
        { id: 'a1-haben-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['Zeit', 'du', 'Hast', 'morgen'], correctAnswer: ['Hast', 'du', 'morgen', 'Zeit'], explanation: 'Verb first, subject second, then time, then the object.' },
      ],
      lesson: {
        overview:
          'haben means "to have", but it does far more work than that in German. It carries possession, a whole family of states like hunger and fear, and it is the auxiliary that builds most past-tense sentences. Together with sein it covers most of what an A1 learner needs to say.',
        coreRule:
          'ich habe · du hast · er/sie/es hat · wir haben · ihr habt · sie/Sie haben.',
        detail: [
          'The du and er forms drop the -b of the stem: du hast, er hat — not du habst. Everything else keeps it.',
          'What you have stands in the accusative, so masculine articles change: Ich habe einen Bruder, not ein Bruder.',
          'A group of everyday states uses haben plus a bare noun, with no article: Hunger, Durst, Angst, Zeit, Glück, Recht. Ich habe Hunger, never Ich bin Hunger.',
          'Age is the exception that catches everyone: German says Ich bin 25 Jahre alt with sein, even though many languages use "have".',
          'haben is the Perfekt auxiliary for most verbs: Ich habe gearbeitet, gelernt, gegessen. Only movement and change-of-state verbs take sein.',
          'Its past form is hatte, and like war it is used instead of the Perfekt in speech: Ich hatte keine Zeit.',
          'Negating a noun after haben uses kein, not nicht: Ich habe keine Zeit.',
        ],
        patterns: [
          'Possession: Ich habe einen Hund. · Wir haben eine Wohnung.',
          'States: Ich habe Hunger / Durst / Angst / Zeit.',
          'Question: Hast du Zeit? · Habt ihr Kinder? · Haben Sie einen Moment?',
          'Negation: Ich habe kein Geld. · Wir haben keine Zeit.',
          'Perfekt: Ich habe gestern gearbeitet.',
        ],
        tips: [
          'Drill du hast and er hat separately — they are the only two that lose the -b.',
          'Learn the bare-noun states as a block: Hunger, Durst, Angst, Zeit, Glück, Recht. They all behave the same.',
          'When you want to negate something after haben, reach for kein before nicht.',
        ],
        comparisons: [
          { concept: 'haben vs. sein', explanation: 'haben says what you possess or feel; sein says what or how you are. Ich habe Hunger (a state you have) vs. Ich bin müde (a state you are).' },
          { concept: 'Age: Ich bin 25 vs. Ich habe 25', explanation: 'Only sein is correct. This is the single most transferred error from other languages.' },
          { concept: 'kein vs. nicht after haben', explanation: 'A noun object is negated with kein: Ich habe kein Auto. nicht would negate the verb instead and sounds wrong here.' },
        ],
        summary: [
          'habe · hast · hat · haben · habt · haben.',
          'du and er drop the -b.',
          'The object goes in the accusative: einen Bruder.',
          'Hunger, Durst, Angst, Zeit take haben with no article — but age takes sein.',
        ],
        mistakes: [
          { wrong: 'Du habst einen Hund.', why: 'The du form loses the -b.', right: 'Du hast einen Hund.' },
          { wrong: 'Ich habe ein Bruder.', why: 'The object is accusative, so ein becomes einen.', right: 'Ich habe einen Bruder.' },
          { wrong: 'Ich bin Hunger.', why: 'Hunger is something you have in German.', right: 'Ich habe Hunger.' },
          { wrong: 'Ich habe nicht Zeit.', why: 'A noun after haben is negated with kein.', right: 'Ich habe keine Zeit.' },
        ],
        checks: [
          { question: 'What is the du form of haben?', answer: 'hast', explanation: 'The -b disappears.' },
          { question: 'How do you say "I am hungry"?', answer: 'Ich habe Hunger.', explanation: 'haben plus a bare noun.' },
          { question: 'Why is it einen Bruder and not ein Bruder?', answer: 'The object of haben is accusative.', explanation: 'Masculine ein becomes einen in the accusative.' },
          { question: 'Which verb states age in German?', answer: 'sein — Ich bin 25 Jahre alt.', explanation: 'The one place haben does not apply.' },
        ],
        recap: [
          { front: 'ich', back: 'habe' },
          { front: 'du', back: 'hast (no -b)' },
          { front: 'er / sie / es', back: 'hat (no -b)' },
          { front: 'wir', back: 'haben' },
          { front: 'ihr', back: 'habt' },
          { front: 'sie / Sie', back: 'haben' },
          { front: 'Hunger, Durst, Angst, Zeit', back: 'haben + bare noun — Ich habe Hunger' },
        ],
        choices: [
          { question: '___ du morgen Zeit?', options: ['Hast', 'Habt', 'Habe'], correctIndex: 0, explanation: 'du hast, verb first.' },
          { question: '___ ihr Kinder?', options: ['Habt', 'Haben', 'Hast'], correctIndex: 0, explanation: 'ihr habt.' },
          { question: 'Ich habe ___ Zeit.', options: ['keine', 'nicht', 'kein'], correctIndex: 0, explanation: 'die Zeit is feminine, so keine.' },
        ],
        blanks: [
          { sentence: 'Mein Bruder ___ heute Geburtstag.', answer: 'hat', explanation: 'Third person singular.' },
          { sentence: '___ Sie einen Moment Zeit?', answer: 'Haben', explanation: 'Formal Sie, verb first.' },
          { sentence: 'Wir ___ gestern viel gearbeitet.', answer: 'haben', explanation: 'haben as the Perfekt auxiliary.' },
        ],
        builds: [
          { prompt: 'Build: I / have / a brother', correctAnswer: 'Ich habe einen Bruder.', explanation: 'Accusative: einen.' },
          { prompt: 'Build: do you (du) / have / time / tomorrow', correctAnswer: 'Hast du morgen Zeit?', explanation: 'Verb first, then subject, time, object.' },
          { prompt: 'Build: we / have / no money', correctAnswer: 'Wir haben kein Geld.', explanation: 'A noun object is negated with kein.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-irregular-present',
      level: 'A1',
      category: 'Verbs: Present Tense',
      title: 'Irregular Present Tense — Stem-Vowel Changes',
      summary: 'Many common German verbs change their stem vowel in the du and er/sie/es forms only.',
      explanation:
        'Three patterns cover most irregular present-tense verbs: a → ä (fahren → du fährst), e → ie (sehen → du siehst), e → i (sprechen → du sprichst). Only du and er/sie/es are affected — all other forms follow the regular pattern. These verbs must be learned individually when first encountered.',
      whyItMatters: 'Most of the most useful German verbs are irregular in this way — learning the pattern early prevents consistent errors with verbs you use every day.',
      quickTip: 'When you learn a new -en verb, always check the du and er forms in a dictionary or app.',
      commonMistakes: [
        'Applying the vowel change to all forms instead of just du and er/sie/es.',
        'Using a regular ending where the vowel should change: "du fahrst" → should be "du fährst."',
        'Not learning the irregular du/er forms when you first meet the verb.',
      ],
      examples: [
        { german: 'du fährst, er fährt (fahren)', english: 'you drive, he drives' },
        { german: 'du siehst, er sieht (sehen)', english: 'you see, he sees' },
        { german: 'du sprichst, er spricht (sprechen)', english: 'you speak, he speaks' },
        { german: 'du läufst, er läuft (laufen)', english: 'you run, he runs' },
      ],
      quiz: [
        {
          id: 'a1-irregular-present-q1',
          type: 'multiple_choice',
          prompt: '"du ___ heute in die Stadt." (fahren)',
          options: ['fahrst', 'fahrenst', 'fahrest'],
          correctAnswer: 'fahrst',
          explanation: 'fahren has an a → ä change in du form: du fährst.',
        },
        {
          id: 'a1-irregular-present-q2',
          type: 'fill_blank',
          prompt: 'Er ___ sehr gut Englisch. (sprechen)',
          correctAnswer: 'spricht',
          explanation: 'sprechen has an e → i change in er/sie/es form: er spricht.',
        },
      ],
    }),
    createTopic({
      id: 'a1-separable-verbs',
      level: 'A1',
      category: 'Verbs: Present Tense',
      title: 'Separable Verbs',
      summary: 'Separable verbs split: the conjugated verb stays in position 2, the prefix goes to the end of the clause.',
      explanation:
        'Prefixes like auf-, an-, aus-, ein-, mit-, vor-, zurück- attach to verbs to change their meaning. In a main clause the conjugated verb stays in position 2 as usual, but the prefix detaches and moves to the very end of the clause. With modal verbs or in subordinate clauses the verb stays whole in its infinitive form.',
      whyItMatters: 'Separable verbs are everywhere in everyday German — not knowing the rule makes sentences end abruptly or sound incomplete.',
      quickTip: 'Think of the prefix as a heavy package the verb drops off at the end of the sentence.',
      commonMistakes: [
        'Keeping the prefix attached: "Ich aufstehe" instead of "Ich stehe auf."',
        'Moving the prefix to the middle of the sentence instead of the very end.',
        'Forgetting to keep the prefix attached in infinitive structures: "Ich muss aufstehen" is correct.',
      ],
      examples: [
        { german: 'Ich stehe um 7 Uhr auf.', english: 'I get up at 7 o\'clock. (aufstehen)' },
        { german: 'Sie räumen ihr Zimmer auf.', english: 'They are tidying their room. (aufräumen)' },
        { german: 'Wir kommen heute spät an.', english: 'We are arriving late today. (ankommen)' },
        { german: 'Er macht das Licht aus.', english: 'He is turning off the light. (ausmachen)' },
      ],
      quiz: [
        {
          id: 'a1-separable-verbs-q1',
          type: 'sentence_order',
          prompt: 'Put in the correct order. (aufstehen)',
          tokens: ['auf', 'Ich', 'stehe', 'um 7 Uhr'],
          correctAnswer: ['Ich', 'stehe', 'um 7 Uhr', 'auf'],
          explanation: 'The conjugated verb stehe is in position 2; the prefix auf goes to the end.',
        },
        {
          id: 'a1-separable-verbs-q2',
          type: 'multiple_choice',
          prompt: 'Which sentence is correct for "ausmachen"?',
          options: ['Er macht aus das Licht.', 'Er macht das Licht aus.', 'Er ausmacht das Licht.'],
          correctAnswer: 'Er macht das Licht aus.',
          explanation: 'The prefix aus moves to the END of the clause — not into the middle or left attached.',
        },
        { id: 'a1-sep-q3', type: 'multiple_choice', prompt: 'Choose: Ich ___ jeden Tag um sechs Uhr ___.', options: ['stehe … auf', 'aufstehe … —', 'stehe auf … —'], correctAnswer: 'stehe … auf', explanation: 'The verb splits: stem in position 2, prefix at the very end.' },
        { id: 'a1-sep-q4', type: 'multiple_choice', prompt: 'Where does the prefix go in a dass-clause?', options: ['Rejoined to the verb at the end', 'Still at the end, separated', 'Directly after dass'], correctAnswer: 'Rejoined to the verb at the end', explanation: '…, dass ich um sechs aufstehe. In subordinate clauses the verb comes back together.' },
        { id: 'a1-sep-q5', type: 'multiple_choice', prompt: 'What is the Perfekt participle of einkaufen?', options: ['eingekauft', 'geeinkauft', 'einkauft'], correctAnswer: 'eingekauft', explanation: 'The ge- goes in the MIDDLE, between prefix and stem.' },
        { id: 'a1-sep-q6', type: 'multiple_choice', prompt: 'Which of these is NOT separable?', options: ['verstehen', 'aufstehen', 'anrufen'], correctAnswer: 'verstehen', explanation: 'ver-, be-, er-, ent-, ge- are inseparable prefixes and never move. Ich verstehe dich.' },
        { id: 'a1-sep-q7', type: 'multiple_choice', prompt: 'Choose: ___ du mich heute Abend ___?', options: ['Rufst … an', 'Anrufst … —', 'Rufst an … —'], correctAnswer: 'Rufst … an', explanation: 'Verb first in a yes/no question, prefix still last.' },
        { id: 'a1-sep-q8', type: 'multiple_choice', prompt: 'Where does the prefix go with a modal verb?', options: ['The verb stays whole as an infinitive at the end', 'The prefix goes last on its own', 'The prefix comes after the modal'], correctAnswer: 'The verb stays whole as an infinitive at the end', explanation: 'Ich muss früh aufstehen — no splitting, because it is an infinitive.' },
        { id: 'a1-sep-q9', type: 'multiple_choice', prompt: 'How can you tell a separable prefix when you hear one?', options: ['It is stressed', 'It is always short', 'It always starts with a'], correctAnswer: 'It is stressed', explanation: 'AUFstehen is separable; verSTEHEN is not. The stress falls on the prefix only when it separates.' },
        { id: 'a1-sep-q10', type: 'fill_blank', prompt: 'Complete: Der Zug ___ um acht Uhr ab. (abfahren)', correctAnswer: 'fährt', explanation: 'Stem in position 2, prefix at the end.' },
        { id: 'a1-sep-q11', type: 'fill_blank', prompt: 'Complete: Ich habe gestern im Supermarkt ___ (einkaufen).', correctAnswer: 'eingekauft', explanation: 'ge- in the middle.' },
        { id: 'a1-sep-q12', type: 'fill_blank', prompt: 'Complete: Wann ___ der Film an? (anfangen)', correctAnswer: 'fängt', explanation: 'Irregular stem change plus separation: fängt … an.' },
        { id: 'a1-sep-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['auf', 'Ich', 'um sechs Uhr', 'stehe'], correctAnswer: ['Ich', 'stehe', 'um sechs Uhr', 'auf'], explanation: 'Prefix closes the sentence.' },
        { id: 'a1-sep-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['aufstehen', 'muss', 'Ich', 'früh'], correctAnswer: ['Ich', 'muss', 'früh', 'aufstehen'], explanation: 'With a modal the verb stays whole at the end.' },
      ],
      lesson: {
        overview:
          'A large group of German verbs carries a prefix that detaches when the verb is used. aufstehen becomes ich stehe … auf, with the two halves at opposite ends of the sentence. The prefix is not decoration — it usually changes the meaning completely, so hearing it matters as much as placing it.',
        coreRule:
          'In a main clause the stem takes position 2 and the prefix goes to the very end: Ich stehe um sechs Uhr auf.',
        detail: [
          'Common separable prefixes: auf-, an-, aus-, ein-, mit-, ab-, zu-, vor-, nach-, zurück-, weg-, los-.',
          'The prefix carries the stress, which is how you recognise one by ear: AUFstehen separates, verSTEHEN does not.',
          'Inseparable prefixes never move: be-, ge-, er-, ver-, ent-, emp-, miss-. Ich verstehe dich, not Ich stehe dich ver.',
          'In a subordinate clause the verb comes back together at the end: …, dass ich um sechs aufstehe.',
          'After a modal the verb is an infinitive, so it stays whole: Ich muss früh aufstehen.',
          'In the Perfekt the ge- slots into the middle: einkaufen → eingekauft, aufstehen → aufgestanden, anrufen → angerufen.',
          'The prefix changes meaning, sometimes drastically: stehen (stand) → aufstehen (get up) → verstehen (understand). Ignoring it loses the sentence.',
        ],
        patterns: [
          'Statement: Ich stehe um sechs Uhr auf.',
          'Question: Rufst du mich heute Abend an?',
          'Modal: Ich muss früh aufstehen.',
          'Perfekt: Ich habe im Supermarkt eingekauft.',
          'Subordinate: …, dass der Kurs um acht anfängt.',
        ],
        tips: [
          'Listen to the end of the sentence. In German the last word often changes the meaning of the first.',
          'Learn each separable verb inside a full sentence, so the split is stored with the word.',
          'If the prefix is stressed, it separates. If the stress is on the stem, it does not.',
        ],
        comparisons: [
          { concept: 'aufstehen vs. verstehen', explanation: 'auf- is separable and stressed; ver- is inseparable and unstressed. Ich stehe auf vs Ich verstehe.' },
          { concept: 'Main clause vs. subordinate clause', explanation: 'Split in a main clause (ich stehe auf), rejoined in a subordinate one (…, dass ich aufstehe).' },
          { concept: 'With and without a modal', explanation: 'Ich stehe früh auf (split) vs Ich muss früh aufstehen (whole infinitive).' },
        ],
        summary: [
          'Stem in position 2, prefix at the very end.',
          'Rejoined in subordinate clauses and after modals.',
          'Perfekt puts ge- in the middle: eingekauft.',
          'be-, ge-, er-, ver-, ent- never separate.',
        ],
        mistakes: [
          { wrong: 'Ich aufstehe um sechs Uhr.', why: 'The prefix must go to the end.', right: 'Ich stehe um sechs Uhr auf.' },
          { wrong: 'Er macht aus das Licht.', why: 'The prefix closes the sentence, it does not sit in the middle.', right: 'Er macht das Licht aus.' },
          { wrong: 'Ich habe geeinkauft.', why: 'The ge- goes between prefix and stem.', right: 'Ich habe eingekauft.' },
          { wrong: 'Ich muss früh auf stehen.', why: 'After a modal the verb stays whole.', right: 'Ich muss früh aufstehen.' },
        ],
        checks: [
          { question: 'Where does the prefix go in a main clause?', answer: 'At the very end.', explanation: 'Ich stehe um sechs auf.' },
          { question: 'What happens in a dass-clause?', answer: 'The verb rejoins at the end.', explanation: '…, dass ich aufstehe.' },
          { question: 'Where does ge- go in the Perfekt?', answer: 'In the middle: eingekauft.', explanation: 'Between prefix and stem.' },
          { question: 'How do you recognise a separable prefix by ear?', answer: 'It is stressed.', explanation: 'AUFstehen vs verSTEHEN.' },
        ],
        recap: [
          { front: 'Main clause', back: 'stem 2nd, prefix LAST' },
          { front: 'Subordinate clause', back: 'rejoined at the end' },
          { front: 'After a modal', back: 'whole infinitive at the end' },
          { front: 'Perfekt', back: 'ge- in the middle — eingekauft' },
          { front: 'Separable prefixes', back: 'auf-, an-, aus-, ein-, mit-, ab-, zu-, vor-' },
          { front: 'Inseparable', back: 'be-, ge-, er-, ver-, ent- — never move' },
          { front: 'Sound test', back: 'stressed prefix = separable' },
        ],
        choices: [
          { question: 'Which sentence is correct?', options: ['Er macht das Licht aus.', 'Er macht aus das Licht.', 'Er ausmacht das Licht.'], correctIndex: 0, explanation: 'Prefix last.' },
          { question: 'Which is NOT separable?', options: ['verstehen', 'aufstehen', 'anrufen'], correctIndex: 0, explanation: 'ver- is inseparable.' },
          { question: 'What is the participle of einkaufen?', options: ['eingekauft', 'geeinkauft', 'einkauft'], correctIndex: 0, explanation: 'ge- in the middle.' },
        ],
        blanks: [
          { sentence: 'Der Zug ___ um acht Uhr ab. (abfahren)', answer: 'fährt', explanation: 'Stem in position 2.' },
          { sentence: 'Ich habe gestern im Supermarkt ___ (einkaufen).', answer: 'eingekauft', explanation: 'ge- in the middle.' },
          { sentence: 'Wann ___ der Film an? (anfangen)', answer: 'fängt', explanation: 'Stem change plus separation.' },
        ],
        builds: [
          { prompt: 'Build: I / get up / at six', correctAnswer: 'Ich stehe um sechs Uhr auf.', explanation: 'Prefix closes the sentence.' },
          { prompt: 'Build: I / have to / get up / early', correctAnswer: 'Ich muss früh aufstehen.', explanation: 'Whole infinitive after a modal.' },
          { prompt: 'Build: are you (du) / calling / me / tonight', correctAnswer: 'Rufst du mich heute Abend an?', explanation: 'Verb first, prefix last.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-modal-koennen',
      level: 'A1',
      category: 'Modal Verbs',
      title: 'Modal Verb: können (can / to be able to)',
      summary: 'können expresses ability or possibility; the main verb goes to the end as an infinitive.',
      explanation:
        'können has irregular singular forms: kann (ich), kannst (du), kann (er/sie/es). The plural forms are regular: können (wir), könnt (ihr), können (sie/Sie). The main verb always goes to the very end of the clause as an infinitive.',
      whyItMatters: 'können is one of the first modals you need to offer help, ask for permission, or say what you are able to do.',
      quickTip: 'Modal (position 2) … infinitive (end). Always.',
      commonMistakes: [
        'Conjugating the main verb instead of leaving it as an infinitive.',
        'Placing the infinitive in position 2 instead of the end.',
        'Using können where dürfen (permission) or müssen (necessity) would be more appropriate.',
      ],
      examples: [
        { german: 'Ich kann gut schwimmen.', english: 'I can swim well.' },
        { german: 'Kannst du mir helfen?', english: 'Can you help me?' },
        { german: 'Er kann nicht kommen.', english: 'He cannot come.' },
        { german: 'Wir können heute das Museum besuchen.', english: 'We can visit the museum today.' },
      ],
      quiz: [
        {
          id: 'a1-modal-koennen-q1',
          type: 'multiple_choice',
          prompt: '"Sie (she) ___ Deutsch sprechen."',
          options: ['kann', 'kannst', 'könnt'],
          correctAnswer: 'kann',
          explanation: 'She takes the third-person singular form kann.',
        },
        {
          id: 'a1-modal-koennen-q2',
          type: 'fill_blank',
          prompt: 'Ich kann leider nicht ___. (kommen)',
          correctAnswer: 'kommen',
          explanation: 'After a modal verb, the main verb stays in the infinitive at the end of the clause.',
        },
        { id: 'a1-kann-q3', type: 'multiple_choice', prompt: 'Choose: Ich ___ gut schwimmen.', options: ['kann', 'kanne', 'könne'], correctAnswer: 'kann', explanation: 'The ich form of a modal takes NO ending — ich kann, not ich kanne. This is true of every modal verb.' },
        { id: 'a1-kann-q4', type: 'multiple_choice', prompt: 'Which form is wrong?', options: ['er kann', 'ich kann', 'er kannt'], correctAnswer: 'er kannt', explanation: 'ich and er/sie/es share the identical form: kann. Neither takes an ending.' },
        { id: 'a1-kann-q5', type: 'multiple_choice', prompt: 'Choose: ___ du mir bitte helfen?', options: ['Kannst', 'Kann', 'Könnt'], correctAnswer: 'Kannst', explanation: 'du kannst. The plural forms bring back the vowel: wir können, ihr könnt.' },
        { id: 'a1-kann-q6', type: 'multiple_choice', prompt: 'What does "Ich kann Deutsch" mean?', options: ['I know German', 'I want German', 'I must learn German'], correctAnswer: 'I know German', explanation: 'können can stand alone with a language or a skill, with no infinitive at all.' },
        { id: 'a1-kann-q7', type: 'multiple_choice', prompt: 'Which sentence asks permission most politely?', options: ['Kann ich hier sitzen?', 'Könnte ich hier sitzen?', 'Ich sitze hier.'], correctAnswer: 'Könnte ich hier sitzen?', explanation: 'könnte is the polite subjunctive form. kann is fine but more direct.' },
        { id: 'a1-kann-q8', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich kann heute nicht kommen.', 'Ich kann nicht kommen heute.', 'Ich kann kommen heute nicht.'], correctAnswer: 'Ich kann heute nicht kommen.', explanation: 'The infinitive closes the sentence; nicht sits directly before it.' },
        { id: 'a1-kann-q9', type: 'multiple_choice', prompt: 'können expresses…', options: ['ability and possibility', 'obligation', 'permission only'], correctAnswer: 'ability and possibility', explanation: 'Ich kann schwimmen (ability), Das kann sein (possibility). Permission is dürfen — though können is often used for it informally.' },
        { id: 'a1-kann-q10', type: 'fill_blank', prompt: 'Complete: Wir ___ am Samstag nicht kommen.', correctAnswer: 'können', explanation: 'wir können — the plural restores the ö.' },
        { id: 'a1-kann-q11', type: 'fill_blank', prompt: 'Complete: ___ ihr Deutsch sprechen?', correctAnswer: 'Könnt', explanation: 'ihr könnt, verb first in a yes/no question.' },
        { id: 'a1-kann-q12', type: 'fill_blank', prompt: 'Complete: Er ___ sehr gut kochen.', correctAnswer: 'kann', explanation: 'er kann — no ending, same as ich.' },
        { id: 'a1-kann-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['schwimmen', 'Ich', 'gut', 'kann'], correctAnswer: ['Ich', 'kann', 'gut', 'schwimmen'], explanation: 'Modal second, infinitive last.' },
        { id: 'a1-kann-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['helfen', 'du', 'Kannst', 'mir'], correctAnswer: ['Kannst', 'du', 'mir', 'helfen'], explanation: 'Modal first in a yes/no question, infinitive last.' },
      ],
      lesson: {
        overview:
          'können is the first modal verb most learners meet, and it sets the pattern for all six. Two things have to be learned: a conjugation that breaks the normal rules, and a sentence frame where the modal takes position 2 and the real verb waits at the end in the infinitive.',
        coreRule:
          'ich kann · du kannst · er/sie/es kann · wir können · ihr könnt · sie/Sie können. Modal in position 2, infinitive at the very end.',
        detail: [
          'The ich and er/sie/es forms take NO ending and are identical: ich kann, er kann. Every modal verb behaves this way, so learning it once covers all seven.',
          'The singular loses the umlaut and the plural brings it back: kann, kannst, kann — but können, könnt, können.',
          'The main verb stays an infinitive and moves to the end: Ich kann heute nicht kommen. Everything else sits between the two.',
          'können covers ability (Ich kann schwimmen) and possibility (Das kann sein). Both senses use the same forms.',
          'It can stand alone with a language or a skill, with no infinitive at all: Ich kann Deutsch. Kannst du Klavier?',
          'For permission, dürfen is the precise verb, but können is very common informally: Kann ich hier sitzen? Nobody will misunderstand it.',
          'The polite form is könnte: Könnten Sie mir helfen? It is worth learning as a fixed request phrase long before the Konjunktiv is studied properly.',
        ],
        patterns: [
          'Ability: Ich kann gut schwimmen.',
          'Possibility: Das kann sein.',
          'Request: Kannst du mir helfen? · Könnten Sie mir helfen?',
          'Negation: Ich kann heute nicht kommen.',
          'Standalone: Ich kann Deutsch.',
        ],
        tips: [
          'Never add -e to ich with a modal. ich kann, ich muss, ich will, ich darf — no endings anywhere in the singular.',
          'Say the frame aloud as a shape: kann … kommen, kann … helfen. The gap in the middle is where the rest of the sentence goes.',
          'Learn Könnten Sie …? as a phrase now. It is the politest everyday request in German.',
        ],
        comparisons: [
          { concept: 'können vs. dürfen', explanation: 'können is being able; dürfen is being allowed. Ich kann schwimmen (I am able) vs. Ich darf schwimmen (I am permitted).' },
          { concept: 'kann vs. könnte', explanation: 'kann is direct, könnte is polite. Both are understood; könnte is softer and preferred with strangers.' },
          { concept: 'Modal conjugation vs. regular verbs', explanation: 'Regular verbs take -e for ich; modals take nothing. Ich lerne, but Ich kann.' },
        ],
        summary: [
          'ich and er share one form with no ending: kann.',
          'Singular drops the umlaut, plural restores it.',
          'Modal in position 2, infinitive at the very end.',
          'Ability and possibility; könnte for polite requests.',
        ],
        mistakes: [
          { wrong: 'Ich kanne gut schwimmen.', why: 'Modals take no ending in the ich form.', right: 'Ich kann gut schwimmen.' },
          { wrong: 'Ich kann kommen nicht.', why: 'The infinitive must close the sentence, with nicht before it.', right: 'Ich kann nicht kommen.' },
          { wrong: 'Er kannt gut kochen.', why: 'er takes the same form as ich: kann.', right: 'Er kann gut kochen.' },
          { wrong: 'Wir kann heute nicht.', why: 'The plural form is können.', right: 'Wir können heute nicht.' },
        ],
        checks: [
          { question: 'What ending does ich take with a modal?', answer: 'None.', explanation: 'ich kann, ich muss, ich will.' },
          { question: 'Where does the main verb go?', answer: 'To the end, as an infinitive.', explanation: 'Ich kann heute nicht kommen.' },
          { question: 'Which form do ich and er share?', answer: 'kann', explanation: 'True of every modal verb.' },
          { question: 'How do you make a request politer than "Kannst du…"?', answer: 'Könnten Sie …?', explanation: 'The subjunctive softens it.' },
        ],
        recap: [
          { front: 'ich / er', back: 'kann — no ending' },
          { front: 'du', back: 'kannst' },
          { front: 'wir / sie / Sie', back: 'können' },
          { front: 'ihr', back: 'könnt' },
          { front: 'Sentence frame', back: 'Modal 2nd · infinitive LAST' },
          { front: 'Polite request', back: 'Könnten Sie …?' },
          { front: 'können vs dürfen', back: 'able to vs allowed to' },
        ],
        choices: [
          { question: 'Ich ___ gut schwimmen.', options: ['kann', 'kanne', 'könne'], correctIndex: 0, explanation: 'No ending for ich.' },
          { question: '___ du mir bitte helfen?', options: ['Kannst', 'Kann', 'Könnt'], correctIndex: 0, explanation: 'du kannst.' },
          { question: 'Which is correct?', options: ['Ich kann heute nicht kommen.', 'Ich kann nicht kommen heute.', 'Ich kann kommen heute nicht.'], correctIndex: 0, explanation: 'Infinitive last.' },
        ],
        blanks: [
          { sentence: 'Wir ___ am Samstag nicht kommen.', answer: 'können', explanation: 'Plural restores the umlaut.' },
          { sentence: '___ ihr Deutsch sprechen?', answer: 'Könnt', explanation: 'ihr könnt.' },
          { sentence: 'Er ___ sehr gut kochen.', answer: 'kann', explanation: 'Same as ich.' },
        ],
        builds: [
          { prompt: 'Build: I / can / swim well', correctAnswer: 'Ich kann gut schwimmen.', explanation: 'Modal second, infinitive last.' },
          { prompt: 'Build: can you (du) / help / me', correctAnswer: 'Kannst du mir helfen?', explanation: 'Modal first in a yes/no question.' },
          { prompt: 'Build: I / cannot / come / today', correctAnswer: 'Ich kann heute nicht kommen.', explanation: 'nicht sits before the infinitive.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-modal-muessen',
      level: 'A1',
      category: 'Modal Verbs',
      title: 'Modal Verb: müssen (must / have to)',
      summary: 'müssen expresses strong obligation or necessity.',
      explanation:
        'müssen signals that something is necessary or required. Singular forms: muss (ich), musst (du), muss (er/sie/es). Plural: müssen (wir), müsst (ihr), müssen (sie/Sie). Important: müssen nicht means "do not have to" (not necessary), NOT "must not" — for prohibition you need dürfen nicht.',
      whyItMatters: 'müssen is essential for expressing obligations at work, home, and in daily life.',
      quickTip: 'müssen nicht = do not have to. dürfen nicht = must not. They are very different!',
      commonMistakes: [
        'Translating "must not" as müssen nicht — use dürfen nicht for prohibition.',
        'Conjugating the main verb instead of leaving it as an infinitive.',
        'Confusing muss and musst: ich/er muss, du musst.',
      ],
      examples: [
        { german: 'Ich muss morgen früh aufstehen.', english: 'I have to get up early tomorrow.' },
        { german: 'Du musst das nicht machen.', english: 'You do not have to do that.' },
        { german: 'Wir müssen jetzt gehen.', english: 'We have to go now.' },
        { german: 'Muss er wirklich arbeiten?', english: 'Does he really have to work?' },
      ],
      quiz: [
        {
          id: 'a1-modal-muessen-q1',
          type: 'multiple_choice',
          prompt: '"Du ___ dein Zimmer aufräumen."',
          options: ['muss', 'musst', 'müssen'],
          correctAnswer: 'musst',
          explanation: 'du takes the form musst.',
        },
        {
          id: 'a1-modal-muessen-q2',
          type: 'multiple_choice',
          prompt: '"Sie müssen nicht zahlen" means:',
          options: ['They must not pay.', 'They do not have to pay.', 'They want to pay.'],
          correctAnswer: 'They do not have to pay.',
          explanation: 'müssen nicht means it is not necessary, not that it is forbidden.',
        },
        { id: 'a1-muss-q3', type: 'multiple_choice', prompt: 'Choose: Ich ___ heute lange arbeiten.', options: ['muss', 'musse', 'müsse'], correctAnswer: 'muss', explanation: 'ich muss — no ending, and the singular has no umlaut.' },
        { id: 'a1-muss-q4', type: 'multiple_choice', prompt: 'Choose: Wir ___ um sieben Uhr aufstehen.', options: ['müssen', 'mussen', 'müsst'], correctAnswer: 'müssen', explanation: 'The plural restores the umlaut: müssen.' },
        { id: 'a1-muss-q5', type: 'multiple_choice', prompt: 'How do you say "you must not smoke" (it is forbidden)?', options: ['Du darfst nicht rauchen.', 'Du musst nicht rauchen.', 'Du kannst nicht rauchen.'], correctAnswer: 'Du darfst nicht rauchen.', explanation: 'English "must not" is German dürfen nicht. musst nicht would mean smoking is optional.' },
        { id: 'a1-muss-q6', type: 'multiple_choice', prompt: 'Choose: ___ du morgen früh aufstehen?', options: ['Musst', 'Muss', 'Müsst'], correctAnswer: 'Musst', explanation: 'du musst, verb first in a yes/no question.' },
        { id: 'a1-muss-q7', type: 'multiple_choice', prompt: 'What is the difference between müssen and sollen?', options: ['Real necessity vs someone else’s instruction', 'They are identical', 'Ability vs permission'], correctAnswer: 'Real necessity vs someone else’s instruction', explanation: 'Ich muss zum Arzt (I need to). Ich soll zum Arzt (someone told me to).' },
        { id: 'a1-muss-q8', type: 'multiple_choice', prompt: 'Choose: Es ist spät, ich ___ jetzt gehen.', options: ['muss', 'darf', 'will'], correctAnswer: 'muss', explanation: 'Necessity created by circumstances.' },
        { id: 'a1-muss-q9', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich muss heute nicht arbeiten.', 'Ich muss nicht arbeiten heute.', 'Ich nicht muss heute arbeiten.'], correctAnswer: 'Ich muss heute nicht arbeiten.', explanation: 'Infinitive last, nicht directly before it.' },
        { id: 'a1-muss-q10', type: 'fill_blank', prompt: 'Complete: Er ___ jeden Tag um sechs aufstehen.', correctAnswer: 'muss', explanation: 'er muss — same form as ich.' },
        { id: 'a1-muss-q11', type: 'fill_blank', prompt: 'Complete: ___ ihr wirklich schon gehen?', correctAnswer: 'Müsst', explanation: 'ihr müsst, with the umlaut.' },
        { id: 'a1-muss-q12', type: 'fill_blank', prompt: 'Complete: Du ___ dich nicht entschuldigen.', correctAnswer: 'musst', explanation: 'musst nicht = it is not necessary — here, no apology needed.' },
        { id: 'a1-muss-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['arbeiten', 'Ich', 'heute', 'muss'], correctAnswer: ['Ich', 'muss', 'heute', 'arbeiten'], explanation: 'Modal second, infinitive last.' },
        { id: 'a1-muss-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['aufstehen', 'müssen', 'Wir', 'früh'], correctAnswer: ['Wir', 'müssen', 'früh', 'aufstehen'], explanation: 'The separable infinitive aufstehen stays whole at the end.' },
      ],
      lesson: {
        overview:
          'müssen expresses necessity — something has to happen, whether because of circumstances, a deadline or a rule. Its forms follow the modal pattern exactly. The one thing that genuinely has to be learned is what müssen nicht means, because it is not what an English speaker expects.',
        coreRule:
          'ich muss · du musst · er/sie/es muss · wir müssen · ihr müsst · sie/Sie müssen. Modal in position 2, infinitive at the end.',
        detail: [
          'ich and er/sie/es share one endingless form: muss. The singular has no umlaut; the plural does.',
          'müssen nicht means NOT NECESSARY, not forbidden. Du musst nicht kommen = you do not have to come, and you are perfectly welcome to.',
          'To forbid something you need dürfen nicht: Du darfst nicht rauchen. Translating English "must not" with müssen produces the opposite instruction.',
          'müssen is about real necessity — circumstances, deadlines, laws: Ich muss um sechs aufstehen. Der Zug fährt gleich, wir müssen los.',
          'sollen is different: it reports someone else’s instruction or expectation. Ich soll mehr Sport machen (the doctor said so) vs Ich muss zum Arzt (I need to go).',
          'A separable infinitive stays whole at the end: Wir müssen früh aufstehen — not auf … stehen.',
          'In speech müssen often appears without any infinitive when the direction is obvious: Ich muss nach Hause. Ich muss zur Arbeit.',
        ],
        patterns: [
          'Necessity: Ich muss heute lange arbeiten.',
          'Question: Musst du morgen früh aufstehen?',
          'Not necessary: Du musst nicht kommen.',
          'Forbidden (different verb): Du darfst nicht rauchen.',
          'Without an infinitive: Ich muss nach Hause.',
        ],
        tips: [
          'Rehearse the pair together: muss nicht = optional, darf nicht = forbidden. Learning either alone invites the mix-up.',
          'When you want to say English "must not", stop and reach for darf nicht instead.',
          'If the necessity came from another person, consider sollen rather than müssen — it is more precise.',
        ],
        comparisons: [
          { concept: 'müssen nicht vs. dürfen nicht', explanation: 'muss nicht = not necessary. darf nicht = forbidden. The two are near opposites and English "must not" maps to the second.' },
          { concept: 'müssen vs. sollen', explanation: 'müssen is genuine necessity; sollen is someone else’s instruction. Ich muss zum Arzt vs Ich soll zum Arzt.' },
          { concept: 'Singular vs. plural forms', explanation: 'muss/musst/muss have no umlaut; müssen/müsst/müssen do. The same split as können and dürfen.' },
        ],
        summary: [
          'muss · musst · muss · müssen · müsst · müssen.',
          'müssen nicht = not necessary.',
          'For "must not", use dürfen nicht.',
          'sollen reports someone else’s instruction.',
        ],
        mistakes: [
          { wrong: 'Du musst nicht rauchen. (meaning: it is forbidden)', why: 'That says smoking is optional.', right: 'Du darfst nicht rauchen.' },
          { wrong: 'Ich musse heute arbeiten.', why: 'Modals take no ending for ich.', right: 'Ich muss heute arbeiten.' },
          { wrong: 'Wir mussen früh aufstehen.', why: 'The plural takes the umlaut.', right: 'Wir müssen früh aufstehen.' },
          { wrong: 'Ich muss arbeiten heute.', why: 'The infinitive closes the sentence.', right: 'Ich muss heute arbeiten.' },
        ],
        checks: [
          { question: 'What does "Du musst nicht kommen" mean?', answer: 'You do not have to come.', explanation: 'Not a prohibition.' },
          { question: 'How do you say "you must not come"?', answer: 'Du darfst nicht kommen.', explanation: 'Prohibition needs dürfen.' },
          { question: 'What is the plural of muss?', answer: 'müssen', explanation: 'The umlaut returns.' },
          { question: 'When would sollen be better than müssen?', answer: 'When someone else has instructed it.', explanation: 'Ich soll mehr Sport machen.' },
        ],
        recap: [
          { front: 'ich / er', back: 'muss — no ending, no umlaut' },
          { front: 'du', back: 'musst' },
          { front: 'wir / sie / Sie', back: 'müssen' },
          { front: 'ihr', back: 'müsst' },
          { front: 'muss nicht', back: 'NOT NECESSARY' },
          { front: 'darf nicht', back: 'FORBIDDEN — use this for "must not"' },
          { front: 'müssen vs sollen', back: 'real necessity vs someone else’s instruction' },
        ],
        choices: [
          { question: 'Ich ___ heute lange arbeiten.', options: ['muss', 'musse', 'müsse'], correctIndex: 0, explanation: 'No ending, no umlaut.' },
          { question: 'How do you say "you must not smoke"?', options: ['Du darfst nicht rauchen.', 'Du musst nicht rauchen.', 'Du kannst nicht rauchen.'], correctIndex: 0, explanation: 'Prohibition takes dürfen.' },
          { question: 'Wir ___ um sieben aufstehen.', options: ['müssen', 'mussen', 'müsst'], correctIndex: 0, explanation: 'Plural with umlaut.' },
        ],
        blanks: [
          { sentence: 'Er ___ jeden Tag um sechs aufstehen.', answer: 'muss', explanation: 'Same as ich.' },
          { sentence: '___ ihr wirklich schon gehen?', answer: 'Müsst', explanation: 'ihr müsst.' },
          { sentence: 'Du ___ dich nicht entschuldigen.', answer: 'musst', explanation: 'Not necessary.' },
        ],
        builds: [
          { prompt: 'Build: I / have to / work / today', correctAnswer: 'Ich muss heute arbeiten.', explanation: 'Infinitive last.' },
          { prompt: 'Build: we / have to / get up / early', correctAnswer: 'Wir müssen früh aufstehen.', explanation: 'Separable infinitive stays whole.' },
          { prompt: 'Build: you (du) / do not have to / come', correctAnswer: 'Du musst nicht kommen.', explanation: 'muss nicht = optional.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-modal-wollen',
      level: 'A1',
      category: 'Modal Verbs',
      title: 'Modal Verb: wollen (to want to)',
      summary: 'wollen expresses personal intention or strong desire.',
      explanation:
        'wollen has irregular singular forms: will (ich), willst (du), will (er/sie/es). Plural: wollen (wir), wollt (ihr), wollen (sie/Sie). It conveys personal intention — using it in a formal context can sound blunt; prefer möchten in those situations.',
      whyItMatters: 'wollen is one of the most frequently used modals for expressing personal goals and plans.',
      quickTip: 'In formal situations prefer möchten over wollen — it sounds much more polite.',
      commonMistakes: [
        'Confusing will (wollen) with English will for future tense.',
        'Using wollen in formal requests where möchten is more appropriate.',
        'Forgetting that the main verb infinitive goes to the end of the clause.',
      ],
      examples: [
        { german: 'Ich will Arzt werden.', english: 'I want to become a doctor.' },
        { german: 'Was willst du essen?', english: 'What do you want to eat?' },
        { german: 'Wir wollen ein Haus kaufen.', english: 'We want to buy a house.' },
        { german: 'Will er wirklich schon gehen?', english: 'Does he really want to leave already?' },
      ],
      quiz: [
        {
          id: 'a1-modal-wollen-q1',
          type: 'multiple_choice',
          prompt: '"Er ___ nach Berlin fahren."',
          options: ['wollen', 'will', 'willst'],
          correctAnswer: 'will',
          explanation: 'Third-person singular of wollen is will.',
        },
        {
          id: 'a1-modal-wollen-q2',
          type: 'fill_blank',
          prompt: 'Ich ___ heute ins Kino gehen.',
          correctAnswer: 'will',
          explanation: 'First-person singular of wollen is will.',
        },
        { id: 'a1-will-q3', type: 'multiple_choice', prompt: '"Ich will nach Berlin fahren" means:', options: ['I want to go to Berlin', 'I will go to Berlin', 'I should go to Berlin'], correctAnswer: 'I want to go to Berlin', explanation: 'wollen is intention, not the future tense. The resemblance to English "will" is a false friend.' },
        { id: 'a1-will-q4', type: 'multiple_choice', prompt: 'Which is more polite in a restaurant?', options: ['Ich möchte einen Kaffee.', 'Ich will einen Kaffee.', 'Ich muss einen Kaffee.'], correctAnswer: 'Ich möchte einen Kaffee.', explanation: 'wollen is blunt and can sound demanding. möchten is the register for ordering and asking.' },
        { id: 'a1-will-q5', type: 'multiple_choice', prompt: 'Choose: ___ du mitkommen?', options: ['Willst', 'Will', 'Wollt'], correctAnswer: 'Willst', explanation: 'du willst, verb first in a yes/no question.' },
        { id: 'a1-will-q6', type: 'multiple_choice', prompt: 'Choose: Wir ___ am Wochenende wandern.', options: ['wollen', 'willen', 'wollt'], correctAnswer: 'wollen', explanation: 'The plural keeps the o; only the singular changes it to i.' },
        { id: 'a1-will-q7', type: 'multiple_choice', prompt: 'Which form is wrong?', options: ['ich will', 'er will', 'er willt'], correctAnswer: 'er willt', explanation: 'ich and er share one endingless form: will.' },
        { id: 'a1-will-q8', type: 'multiple_choice', prompt: 'How do you express the real future in German?', options: ['with werden', 'with wollen', 'with sollen'], correctAnswer: 'with werden', explanation: 'Ich werde fahren. At A1 the present plus a time word usually does the job: Ich fahre morgen.' },
        { id: 'a1-will-q9', type: 'fill_blank', prompt: 'Complete: Was ___ du später machen?', correctAnswer: 'willst', explanation: 'du willst.' },
        { id: 'a1-will-q10', type: 'fill_blank', prompt: 'Complete: Die Kinder ___ nicht ins Bett gehen.', correctAnswer: 'wollen', explanation: 'Plural form.' },
        { id: 'a1-will-q11', type: 'fill_blank', prompt: 'Complete: ___ ihr heute Abend kochen?', correctAnswer: 'Wollt', explanation: 'ihr wollt.' },
        { id: 'a1-will-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['fahren', 'Ich', 'nach Berlin', 'will'], correctAnswer: ['Ich', 'will', 'nach Berlin', 'fahren'], explanation: 'Modal second, infinitive last.' },
        { id: 'a1-will-q13', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['du', 'Willst', 'mitkommen', 'heute'], correctAnswer: ['Willst', 'du', 'heute', 'mitkommen'], explanation: 'Modal first, separable infinitive last.' },
      ],
      lesson: {
        overview:
          'wollen means to want. The forms hold no surprises once können has been learned, but it carries two traps: it looks like English "will" and is not the future tense, and it is blunter than English "want", which makes it the wrong choice when ordering or asking a stranger for something.',
        coreRule:
          'ich will · du willst · er/sie/es will · wir wollen · ihr wollt · sie/Sie wollen. Modal second, infinitive last.',
        detail: [
          'wollen expresses intention or desire, never futurity. Ich will nach Berlin fahren means I want to go, not I shall go.',
          'The German future is werden: Ich werde fahren. At A1 the present tense with a time word normally replaces it: Ich fahre morgen.',
          'The singular changes the vowel to i (will, willst, will); the plural keeps o (wollen, wollt, wollen).',
          'ich and er/sie/es share one endingless form, as with every modal.',
          'wollen is direct. Ich will einen Kaffee is understood but sounds demanding; Ich möchte einen Kaffee is what people say.',
          'It is the natural choice for plans among people you know: Wir wollen am Wochenende wandern.',
          'It can stand without an infinitive when the direction is obvious: Ich will nach Hause.',
        ],
        patterns: [
          'Intention: Ich will nach Berlin fahren.',
          'Question: Willst du mitkommen?',
          'Plan: Wir wollen am Wochenende wandern.',
          'Polite alternative: Ich möchte einen Kaffee.',
          'Without an infinitive: Ich will nach Hause.',
        ],
        tips: [
          'Whenever you would say "I want" to a waiter, a shop assistant or an official, switch to möchte.',
          'Read German will as want. It is the most persistent false friend at A1.',
          'Use wollen freely for plans with friends — that is where it belongs.',
        ],
        comparisons: [
          { concept: 'wollen vs. English "will"', explanation: 'A false friend. wollen = to want; the English future is werden in German.' },
          { concept: 'wollen vs. möchten', explanation: 'Same idea, different register. wollen is blunt, möchten is polite and is the default in shops and restaurants.' },
          { concept: 'wollen vs. sollen', explanation: 'wollen is what I want; sollen is what someone else says I should do.' },
        ],
        summary: [
          'will · willst · will · wollen · wollt · wollen.',
          'Means want, never the future.',
          'Blunt — use möchten to be polite.',
          'Modal second, infinitive last.',
        ],
        mistakes: [
          { wrong: 'Ich will morgen nach Berlin fahren. (meaning: I shall go)', why: 'wollen states intention, not futurity.', right: 'Ich fahre morgen nach Berlin.' },
          { wrong: 'Ich wille einen Kaffee.', why: 'Modals take no ending for ich.', right: 'Ich möchte einen Kaffee.' },
          { wrong: 'Er willt mitkommen.', why: 'er takes the same form as ich: will.', right: 'Er will mitkommen.' },
          { wrong: 'Ich will einen Kaffee, bitte. (to a waiter)', why: 'Grammatical, but blunt in a service situation.', right: 'Ich möchte einen Kaffee, bitte.' },
        ],
        checks: [
          { question: 'Does wollen express the future?', answer: 'No — it expresses wanting.', explanation: 'The future is werden.' },
          { question: 'Which form do ich and er share?', answer: 'will', explanation: 'Endingless, like every modal.' },
          { question: 'What should you say instead of "Ich will" in a café?', answer: 'Ich möchte.', explanation: 'Polite register.' },
          { question: 'What is the plural of will?', answer: 'wollen', explanation: 'The o returns.' },
        ],
        recap: [
          { front: 'ich / er', back: 'will — no ending' },
          { front: 'du', back: 'willst' },
          { front: 'wir / sie / Sie', back: 'wollen' },
          { front: 'ihr', back: 'wollt' },
          { front: 'wollen means', back: 'to WANT — not the future' },
          { front: 'Polite version', back: 'möchten' },
        ],
        choices: [
          { question: '"Ich will nach Berlin fahren" means:', options: ['I want to go to Berlin', 'I will go to Berlin', 'I should go to Berlin'], correctIndex: 0, explanation: 'Intention, not future.' },
          { question: 'Which is more polite in a restaurant?', options: ['Ich möchte einen Kaffee.', 'Ich will einen Kaffee.', 'Ich muss einen Kaffee.'], correctIndex: 0, explanation: 'möchten is the service register.' },
          { question: 'Wir ___ am Wochenende wandern.', options: ['wollen', 'willen', 'wollt'], correctIndex: 0, explanation: 'Plural keeps o.' },
        ],
        blanks: [
          { sentence: 'Was ___ du später machen?', answer: 'willst', explanation: 'du willst.' },
          { sentence: 'Die Kinder ___ nicht ins Bett gehen.', answer: 'wollen', explanation: 'Plural.' },
          { sentence: '___ ihr heute Abend kochen?', answer: 'Wollt', explanation: 'ihr wollt.' },
        ],
        builds: [
          { prompt: 'Build: I / want / to go / to Berlin', correctAnswer: 'Ich will nach Berlin fahren.', explanation: 'Infinitive last.' },
          { prompt: 'Build: do you (du) / want / to come along', correctAnswer: 'Willst du mitkommen?', explanation: 'Modal first.' },
          { prompt: 'Build: I would like / a coffee (polite)', correctAnswer: 'Ich möchte einen Kaffee.', explanation: 'möchten for politeness.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-modal-sollen',
      level: 'A1',
      category: 'Modal Verbs',
      title: 'Modal Verb: sollen (should / supposed to)',
      summary: 'sollen expresses an external obligation — something someone else expects you to do.',
      explanation:
        'sollen indicates that a third party has asked, instructed, or assigned something. "Du sollst das machen" means someone told you to do it — the expectation comes from outside. Singular: soll (ich), sollst (du), soll (er/sie/es). Plural: sollen (wir), sollt (ihr), sollen (sie/Sie).',
      whyItMatters: 'sollen lets you report instructions and talk about what is expected without needing long paraphrases.',
      quickTip: 'Think of sollen as "supposed to" (external expectation) vs. müssen "have to" (factual necessity).',
      commonMistakes: [
        'Mixing sollen and müssen when the source of obligation matters.',
        'Using sollen for personal desires — that is wollen or möchten.',
        'Forgetting the infinitive goes to the end of the clause.',
      ],
      examples: [
        { german: 'Du sollst um 8 Uhr da sein.', english: 'You are supposed to be there at 8.' },
        { german: 'Er soll den Arzt anrufen.', english: 'He is supposed to call the doctor.' },
        { german: 'Was soll ich tun?', english: 'What am I supposed to do?' },
        { german: 'Die Kinder sollen jetzt schlafen.', english: 'The children are supposed to sleep now.' },
      ],
      quiz: [
        {
          id: 'a1-modal-sollen-q1',
          type: 'multiple_choice',
          prompt: '"Ich ___ heute den Chef anrufen." (Your manager asked you to.)',
          options: ['muss', 'soll', 'will'],
          correctAnswer: 'soll',
          explanation: 'sollen is used when the obligation comes from an external source such as your manager.',
        },
        {
          id: 'a1-modal-sollen-q2',
          type: 'fill_blank',
          prompt: 'Was ___ ich hier machen?',
          correctAnswer: 'soll',
          explanation: 'First-person singular of sollen is soll, used to ask what one is supposed to do.',
        },
        { id: 'a1-soll-q3', type: 'multiple_choice', prompt: 'What does "Ich soll mehr Sport machen" imply?', options: ['Someone else told me to', 'I have decided to', 'It is forbidden'], correctAnswer: 'Someone else told me to', explanation: 'sollen reports another person’s instruction or advice — typically a doctor, a boss or a parent.' },
        { id: 'a1-soll-q4', type: 'multiple_choice', prompt: 'What is the difference between müssen and sollen?', options: ['Real necessity vs someone else’s instruction', 'Permission vs ability', 'They are identical'], correctAnswer: 'Real necessity vs someone else’s instruction', explanation: 'Ich muss zum Arzt (I need to) vs Ich soll zum Arzt (I was told to).' },
        { id: 'a1-soll-q5', type: 'multiple_choice', prompt: 'Choose: Was ___ ich mitbringen?', options: ['soll', 'will', 'darf'], correctAnswer: 'soll', explanation: 'Asking for instructions: what am I supposed to bring?' },
        { id: 'a1-soll-q6', type: 'multiple_choice', prompt: 'Choose: ___ ich das Fenster öffnen?', options: ['Soll', 'Will', 'Muss'], correctAnswer: 'Soll', explanation: 'Soll ich …? offers help — shall I open the window?' },
        { id: 'a1-soll-q7', type: 'multiple_choice', prompt: 'Choose: Du ___ nicht so viel arbeiten, sagt der Arzt.', options: ['sollst', 'soll', 'sollt'], correctAnswer: 'sollst', explanation: 'du sollst, reporting the doctor’s advice.' },
        { id: 'a1-soll-q8', type: 'multiple_choice', prompt: 'sollen has one feature the other modals lack. Which?', options: ['No vowel change at all', 'No ich form', 'No plural'], correctAnswer: 'No vowel change at all', explanation: 'soll, sollst, soll, sollen, sollt, sollen — the stem never moves. It is the easiest modal to conjugate.' },
        { id: 'a1-soll-q9', type: 'fill_blank', prompt: 'Complete: ___ ich dir helfen?', correctAnswer: 'Soll', explanation: 'Offering help.' },
        { id: 'a1-soll-q10', type: 'fill_blank', prompt: 'Complete: Wir ___ um acht Uhr da sein.', correctAnswer: 'sollen', explanation: 'Plural. Someone has told us the time.' },
        { id: 'a1-soll-q11', type: 'fill_blank', prompt: 'Complete: Er ___ mehr Wasser trinken.', correctAnswer: 'soll', explanation: 'No ending for er, and no vowel change.' },
        { id: 'a1-soll-q12', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['helfen', 'ich', 'Soll', 'dir'], correctAnswer: ['Soll', 'ich', 'dir', 'helfen'], explanation: 'Modal first, infinitive last.' },
        { id: 'a1-soll-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['machen', 'Ich', 'mehr Sport', 'soll'], correctAnswer: ['Ich', 'soll', 'mehr Sport', 'machen'], explanation: 'Modal second, infinitive last.' },
      ],
      lesson: {
        overview:
          'sollen reports what somebody else says you should do. It is the modal of advice, instructions and expectations — and it is the only one whose stem never changes, which makes it the simplest of the seven to conjugate.',
        coreRule:
          'ich soll · du sollst · er/sie/es soll · wir sollen · ihr sollt · sie/Sie sollen. No vowel change anywhere.',
        detail: [
          'The meaning always points to an outside source. Ich soll mehr Sport machen means somebody — usually a doctor — said so.',
          'Compare with müssen, which is necessity created by circumstances: Ich muss zum Arzt (I need to go) vs Ich soll zum Arzt (I was told to go).',
          'Soll ich …? is the standard way to offer help: Soll ich dir helfen? Soll ich das Fenster öffnen? English uses "shall I" here.',
          'Was soll ich machen? asks for instructions. Asking permission would be Darf ich …?',
          'Unlike every other modal, sollen has no vowel change — singular and plural share the same stem.',
          'ich and er/sie/es still share one endingless form: soll.',
          'It also carries mild advice or an unenforced rule: Man soll nicht mit vollem Mund sprechen.',
        ],
        patterns: [
          'Reported advice: Ich soll mehr Wasser trinken.',
          'Offering help: Soll ich dir helfen?',
          'Asking for instructions: Was soll ich mitbringen?',
          'Expectation: Wir sollen um acht da sein.',
          'General rule: Man soll nicht rauchen.',
        ],
        tips: [
          'Ask yourself who says so. If the answer is another person, sollen is the verb.',
          'Learn Soll ich …? as a fixed phrase — it is one of the most useful offers in German.',
          'This is the one modal you never have to think about conjugating.',
        ],
        comparisons: [
          { concept: 'sollen vs. müssen', explanation: 'sollen = someone told me; müssen = circumstances require it. Ich soll zum Arzt vs Ich muss zum Arzt.' },
          { concept: 'Soll ich …? vs. Darf ich …?', explanation: 'Soll ich offers to do something; Darf ich asks permission to do it.' },
          { concept: 'sollen vs. wollen', explanation: 'sollen is what others expect of me; wollen is what I want myself.' },
        ],
        summary: [
          'soll · sollst · soll · sollen · sollt · sollen — no vowel change.',
          'Reports someone else’s instruction or advice.',
          'Soll ich …? offers help.',
          'müssen is real necessity; sollen comes from elsewhere.',
        ],
        mistakes: [
          { wrong: 'Ich soll jetzt gehen, der Zug fährt gleich.', why: 'The departing train is a real circumstance, not an instruction.', right: 'Ich muss jetzt gehen, der Zug fährt gleich.' },
          { wrong: 'Ich solle mehr Sport machen.', why: 'Modals take no ending for ich.', right: 'Ich soll mehr Sport machen.' },
          { wrong: 'Söllen wir gehen?', why: 'sollen has no umlaut in any form.', right: 'Sollen wir gehen?' },
          { wrong: 'Soll ich hier sitzen? (meaning: may I)', why: 'That asks for instructions, not permission.', right: 'Darf ich hier sitzen?' },
        ],
        checks: [
          { question: 'Who is behind a sollen sentence?', answer: 'Someone else — whoever gave the instruction.', explanation: 'Doctor, boss, parent, rule.' },
          { question: 'How do you offer help?', answer: 'Soll ich …?', explanation: 'Soll ich dir helfen?' },
          { question: 'What is unusual about sollen’s conjugation?', answer: 'The stem never changes.', explanation: 'No vowel shift at all.' },
          { question: 'Ich muss zum Arzt vs Ich soll zum Arzt?', answer: 'Necessity vs someone told me to.', explanation: 'The second implies advice.' },
        ],
        recap: [
          { front: 'ich / er', back: 'soll — no ending' },
          { front: 'du', back: 'sollst' },
          { front: 'wir / sie / Sie', back: 'sollen' },
          { front: 'ihr', back: 'sollt' },
          { front: 'Meaning', back: 'someone else says I should' },
          { front: 'Soll ich …?', back: 'Shall I …? — offering help' },
          { front: 'Conjugation quirk', back: 'no vowel change at all' },
        ],
        choices: [
          { question: 'What does "Ich soll mehr Sport machen" imply?', options: ['Someone else told me to', 'I decided to', 'It is forbidden'], correctIndex: 0, explanation: 'Reported advice.' },
          { question: '___ ich das Fenster öffnen?', options: ['Soll', 'Will', 'Muss'], correctIndex: 0, explanation: 'Offering help.' },
          { question: 'Du ___ nicht so viel arbeiten, sagt der Arzt.', options: ['sollst', 'soll', 'sollt'], correctIndex: 0, explanation: 'du sollst.' },
        ],
        blanks: [
          { sentence: '___ ich dir helfen?', answer: 'Soll', explanation: 'Offering help.' },
          { sentence: 'Wir ___ um acht Uhr da sein.', answer: 'sollen', explanation: 'Plural.' },
          { sentence: 'Er ___ mehr Wasser trinken.', answer: 'soll', explanation: 'No ending, no vowel change.' },
        ],
        builds: [
          { prompt: 'Build: shall / I / help / you (dir)', correctAnswer: 'Soll ich dir helfen?', explanation: 'Offering help.' },
          { prompt: 'Build: I / am supposed to / do more sport', correctAnswer: 'Ich soll mehr Sport machen.', explanation: 'Reported advice.' },
          { prompt: 'Build: what / should / I / bring', correctAnswer: 'Was soll ich mitbringen?', explanation: 'Asking for instructions.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-modal-duerfen',
      level: 'A1',
      category: 'Modal Verbs',
      title: 'Modal Verb: dürfen (may / allowed to)',
      summary: 'dürfen asks or grants permission — and its negative means must not.',
      explanation:
        'dürfen expresses permission. Singular: darf (ich), darfst (du), darf (er/sie/es). Plural: dürfen (wir), dürft (ihr), dürfen (sie/Sie). The negative dürfen nicht means must not / is not allowed — which is much stronger than müssen nicht (do not have to).',
      whyItMatters: 'You need dürfen to ask for permission politely and to explain what is or is not allowed.',
      quickTip: '"Darf ich?" is the polite permission question you will use constantly in shops, restaurants, and classrooms.',
      commonMistakes: [
        'Confusing dürfen nicht (forbidden) with müssen nicht (not necessary).',
        'Using können instead of dürfen in formal permission contexts.',
        'Forgetting that darf has no umlaut in the singular forms.',
      ],
      examples: [
        { german: 'Darf ich hier fotografieren?', english: 'May I take photos here?' },
        { german: 'Du darfst hier nicht rauchen.', english: 'You are not allowed to smoke here.' },
        { german: 'Hier darf man parken.', english: 'Parking is allowed here.' },
        { german: 'Dürfen wir reinkommen?', english: 'Are we allowed to come in?' },
      ],
      quiz: [
        {
          id: 'a1-modal-duerfen-q1',
          type: 'multiple_choice',
          prompt: '"Hier ___ man nicht parken."',
          options: ['muss', 'darf', 'soll'],
          correctAnswer: 'darf',
          explanation: 'darf man nicht = it is not allowed. This is the correct way to express prohibition.',
        },
        {
          id: 'a1-modal-duerfen-q2',
          type: 'fill_blank',
          prompt: 'Ich ___ heute früh gehen. (My boss said I may leave early.)',
          correctAnswer: 'darf',
          explanation: 'First-person singular of dürfen is darf.',
        },
        { id: 'a1-darf-q3', type: 'multiple_choice', prompt: 'What does "Hier darf man nicht rauchen" mean?', options: ['Smoking is forbidden here', 'You do not need to smoke here', 'You cannot smoke here because there are no cigarettes'], correctAnswer: 'Smoking is forbidden here', explanation: 'dürfen nicht = forbidden. This is the sharpest meaning difference in the whole modal set.' },
        { id: 'a1-darf-q4', type: 'multiple_choice', prompt: 'Which is the difference between "Ich darf nicht" and "Ich muss nicht"?', options: ['forbidden vs not necessary', 'not necessary vs forbidden', 'they mean the same'], correctAnswer: 'forbidden vs not necessary', explanation: 'darf nicht = I am not allowed. muss nicht = I do not have to. Confusing them reverses the meaning entirely.' },
        { id: 'a1-darf-q5', type: 'multiple_choice', prompt: 'Choose: ___ ich Sie etwas fragen?', options: ['Darf', 'Muss', 'Will'], correctAnswer: 'Darf', explanation: 'Darf ich …? is the standard polite way to ask permission.' },
        { id: 'a1-darf-q6', type: 'multiple_choice', prompt: 'Choose: Kinder ___ hier nicht allein spielen.', options: ['dürfen', 'darfen', 'dürft'], correctAnswer: 'dürfen', explanation: 'Plural takes dürfen, with the umlaut restored.' },
        { id: 'a1-darf-q7', type: 'multiple_choice', prompt: 'Choose: ___ du schon Auto fahren?', options: ['Darfst', 'Darf', 'Dürft'], correctAnswer: 'Darfst', explanation: 'du darfst — asking whether someone is legally permitted.' },
        { id: 'a1-darf-q8', type: 'multiple_choice', prompt: 'Which verb fits a sign that says parking is prohibited?', options: ['Man darf hier nicht parken.', 'Man muss hier nicht parken.', 'Man kann hier nicht parken.'], correctAnswer: 'Man darf hier nicht parken.', explanation: 'A prohibition is dürfen nicht. muss nicht would mean parking is optional.' },
        { id: 'a1-darf-q9', type: 'multiple_choice', prompt: 'dürfen expresses…', options: ['permission', 'ability', 'necessity'], correctAnswer: 'permission', explanation: 'Ability is können, necessity is müssen.' },
        { id: 'a1-darf-q10', type: 'fill_blank', prompt: 'Complete: ___ ich hier sitzen?', correctAnswer: 'Darf', explanation: 'Asking permission: Darf ich …?' },
        { id: 'a1-darf-q11', type: 'fill_blank', prompt: 'Complete: Wir ___ im Museum nicht fotografieren.', correctAnswer: 'dürfen', explanation: 'A prohibition in the plural.' },
        { id: 'a1-darf-q12', type: 'fill_blank', prompt: 'Complete: Er ___ noch nicht wählen, er ist erst 16.', correctAnswer: 'darf', explanation: 'er darf — no ending, same as ich.' },
        { id: 'a1-darf-q13', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['sitzen', 'ich', 'Darf', 'hier'], correctAnswer: ['Darf', 'ich', 'hier', 'sitzen'], explanation: 'Modal first, infinitive last.' },
        { id: 'a1-darf-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['rauchen', 'darf', 'Hier', 'nicht', 'man'], correctAnswer: ['Hier', 'darf', 'man', 'nicht', 'rauchen'], explanation: 'Hier is position 1, modal second, infinitive last.' },
      ],
      lesson: {
        overview:
          'dürfen is about permission — what a rule, a person or a law allows. Its forms follow the standard modal pattern, so the real content of this topic is meaning: dürfen nicht is the German for "must not", and mixing it up with müssen nicht reverses what you are saying.',
        coreRule:
          'ich darf · du darfst · er/sie/es darf · wir dürfen · ihr dürft · sie/Sie dürfen. Modal in position 2, infinitive at the end.',
        detail: [
          'Like every modal, ich and er/sie/es share one form with no ending: darf.',
          'The singular drops the umlaut (darf, darfst, darf), the plural restores it (dürfen, dürft, dürfen).',
          'dürfen nicht expresses prohibition — the English "must not". Hier darf man nicht rauchen means smoking is forbidden.',
          'müssen nicht is the opposite: not necessary. Du musst nicht kommen means you do not have to come, not that you are banned.',
          'That pair is the highest-stakes confusion at A1, because getting it backwards produces the opposite instruction: "Du darfst nicht gehen" (you may not leave) vs "Du musst nicht gehen" (you need not leave).',
          'Darf ich …? is the standard polite request for permission: Darf ich hier sitzen? Darf ich Sie etwas fragen?',
          'Signs and rules use it constantly, often with man: Hier darf man nicht parken.',
        ],
        patterns: [
          'Permission: Ich darf heute früher gehen.',
          'Asking: Darf ich hier sitzen? · Darf ich Sie etwas fragen?',
          'Prohibition: Hier darf man nicht rauchen.',
          'Age/law: Er darf noch nicht wählen.',
          'Contrast: Du darfst nicht gehen. ≠ Du musst nicht gehen.',
        ],
        tips: [
          'Fix the pair in one sentence: darf nicht = forbidden, muss nicht = optional. Rehearse both together, never separately.',
          'Whenever you see a prohibition sign, say it with dürfen nicht. It builds the association where it matters.',
          'Darf ich …? is worth learning as a set phrase — it is the politest way to ask for anything.',
        ],
        comparisons: [
          { concept: 'dürfen nicht vs. müssen nicht', explanation: 'darf nicht = not allowed (forbidden). muss nicht = not necessary (optional). The most consequential mix-up in A1 modals.' },
          { concept: 'dürfen vs. können', explanation: 'dürfen is permission, können is ability. Ich darf schwimmen (allowed) vs Ich kann schwimmen (able).' },
          { concept: 'Darf ich …? vs. Kann ich …?', explanation: 'Both ask permission. Darf ich is the precise and more formal one; Kann ich is common informally.' },
        ],
        summary: [
          'darf · darfst · darf · dürfen · dürft · dürfen.',
          'dürfen nicht = forbidden.',
          'müssen nicht = not necessary — the opposite.',
          'Darf ich …? asks permission politely.',
        ],
        mistakes: [
          { wrong: 'Du musst nicht rauchen. (meaning: smoking is forbidden)', why: 'muss nicht means it is not necessary.', right: 'Du darfst nicht rauchen.' },
          { wrong: 'Ich darfe hier sitzen.', why: 'Modals take no ending for ich.', right: 'Ich darf hier sitzen.' },
          { wrong: 'Wir darfen nicht parken.', why: 'The plural restores the umlaut.', right: 'Wir dürfen nicht parken.' },
          { wrong: 'Darf ich sitzen hier?', why: 'The infinitive closes the sentence.', right: 'Darf ich hier sitzen?' },
        ],
        checks: [
          { question: 'What does dürfen nicht mean?', answer: 'Forbidden — must not.', explanation: 'Hier darf man nicht rauchen.' },
          { question: 'What does müssen nicht mean?', answer: 'Not necessary — do not have to.', explanation: 'Du musst nicht kommen.' },
          { question: 'How do you politely ask permission?', answer: 'Darf ich …?', explanation: 'Darf ich hier sitzen?' },
          { question: 'What is the plural of darf?', answer: 'dürfen', explanation: 'The umlaut comes back.' },
        ],
        recap: [
          { front: 'ich / er', back: 'darf — no ending' },
          { front: 'du', back: 'darfst' },
          { front: 'wir / sie / Sie', back: 'dürfen' },
          { front: 'ihr', back: 'dürft' },
          { front: 'darf nicht', back: 'FORBIDDEN' },
          { front: 'muss nicht', back: 'NOT NECESSARY — the opposite' },
          { front: 'Darf ich …?', back: 'polite request for permission' },
        ],
        choices: [
          { question: 'What does "Hier darf man nicht rauchen" mean?', options: ['Smoking is forbidden here', 'You need not smoke here', 'There are no cigarettes'], correctIndex: 0, explanation: 'dürfen nicht = prohibition.' },
          { question: '___ ich Sie etwas fragen?', options: ['Darf', 'Muss', 'Will'], correctIndex: 0, explanation: 'Asking permission.' },
          { question: 'Kinder ___ hier nicht allein spielen.', options: ['dürfen', 'darfen', 'dürft'], correctIndex: 0, explanation: 'Plural with umlaut.' },
        ],
        blanks: [
          { sentence: '___ ich hier sitzen?', answer: 'Darf', explanation: 'Polite permission.' },
          { sentence: 'Wir ___ im Museum nicht fotografieren.', answer: 'dürfen', explanation: 'Prohibition, plural.' },
          { sentence: 'Er ___ noch nicht wählen.', answer: 'darf', explanation: 'No ending for er.' },
        ],
        builds: [
          { prompt: 'Build: may / I / sit / here', correctAnswer: 'Darf ich hier sitzen?', explanation: 'Modal first, infinitive last.' },
          { prompt: 'Build: here / one may not / smoke', correctAnswer: 'Hier darf man nicht rauchen.', explanation: 'Prohibition with man.' },
          { prompt: 'Build: we / are not allowed / to park / here', correctAnswer: 'Wir dürfen hier nicht parken.', explanation: 'Plural, nicht before the infinitive.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-modal-moegen',
      level: 'A1',
      category: 'Modal Verbs',
      title: 'Modal Verb: mögen (to like)',
      summary: 'mögen expresses liking something and is used without a following infinitive.',
      explanation:
        'mögen differs from other modals: it usually stands alone with a direct object, not with a second infinitive. Ich mag Kaffee means "I like coffee." Singular forms: mag (ich), magst (du), mag (er/sie/es). Plural: mögen, mögt, mögen. Do not confuse with möchten (would like), which does take an infinitive.',
      whyItMatters: 'mögen is essential for expressing preferences about food, people, music, and activities from your very first conversations.',
      quickTip: 'mögen + noun = "like something." möchten + infinitive = "would like to do something."',
      commonMistakes: [
        'Using mögen with an infinitive — for "would like to do," use möchten.',
        'Confusing mag (ich mag) with kann (ich kann) — they look similar but mean different things.',
        'Forgetting the plural form mögen vs. the infinitive/plural mögen (same spelling, different context).',
      ],
      examples: [
        { german: 'Ich mag Schokolade.', english: 'I like chocolate.' },
        { german: 'Magst du Hunde?', english: 'Do you like dogs?' },
        { german: 'Sie mag keine laute Musik.', english: 'She does not like loud music.' },
        { german: 'Wir mögen diesen Film sehr.', english: 'We like this film very much.' },
      ],
      quiz: [
        {
          id: 'a1-modal-moegen-q1',
          type: 'multiple_choice',
          prompt: '"Er ___ keine Tomaten."',
          options: ['mögen', 'mag', 'magst'],
          correctAnswer: 'mag',
          explanation: 'Third-person singular of mögen is mag.',
        },
        {
          id: 'a1-modal-moegen-q2',
          type: 'multiple_choice',
          prompt: 'Which sentence uses mögen correctly?',
          options: ['Ich mag essen Pizza.', 'Ich mag Pizza.', 'Ich mag Pizza essen wollen.'],
          correctAnswer: 'Ich mag Pizza.',
          explanation: 'mögen takes a direct noun object, not a following infinitive.',
        },
        { id: 'a1-mag-q3', type: 'multiple_choice', prompt: 'Choose: Ich ___ keine Zwiebeln.', options: ['mag', 'mage', 'möge'], correctAnswer: 'mag', explanation: 'ich mag — no ending, and the singular drops the umlaut.' },
        { id: 'a1-mag-q4', type: 'multiple_choice', prompt: 'How is mögen different from the other modals?', options: ['It usually takes a noun, not an infinitive', 'It has no plural', 'It never changes its vowel'], correctAnswer: 'It usually takes a noun, not an infinitive', explanation: 'Ich mag Pizza — no second verb. The other modals normally need an infinitive at the end.' },
        { id: 'a1-mag-q5', type: 'multiple_choice', prompt: 'How do you say "I like swimming"?', options: ['Ich schwimme gern.', 'Ich mag schwimmen.', 'Ich möchte schwimmen.'], correctAnswer: 'Ich schwimme gern.', explanation: 'For liking an ACTIVITY German uses gern with the verb. mögen is for liking a thing or a person.' },
        { id: 'a1-mag-q6', type: 'multiple_choice', prompt: 'Choose: ___ du Kaffee?', options: ['Magst', 'Mag', 'Mögt'], correctAnswer: 'Magst', explanation: 'du magst, verb first in a yes/no question.' },
        { id: 'a1-mag-q7', type: 'multiple_choice', prompt: 'Choose: Meine Kinder ___ keinen Fisch.', options: ['mögen', 'magen', 'mögt'], correctAnswer: 'mögen', explanation: 'The plural restores the umlaut: mögen.' },
        { id: 'a1-mag-q8', type: 'multiple_choice', prompt: 'What is möchten, grammatically?', options: ['The polite form of mögen', 'A separate verb', 'The past of mögen'], correctAnswer: 'The polite form of mögen', explanation: 'möchten is the subjunctive of mögen and has become the everyday polite way to say what you want.' },
        { id: 'a1-mag-q9', type: 'fill_blank', prompt: 'Complete: ___ ihr Schokolade?', correctAnswer: 'Mögt', explanation: 'ihr mögt.' },
        { id: 'a1-mag-q10', type: 'fill_blank', prompt: 'Complete: Er ___ seinen neuen Job sehr.', correctAnswer: 'mag', explanation: 'er mag — same form as ich.' },
        { id: 'a1-mag-q11', type: 'fill_blank', prompt: 'Complete: Wir ___ diese Musik nicht.', correctAnswer: 'mögen', explanation: 'Plural with umlaut.' },
        { id: 'a1-mag-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['keine', 'Ich', 'Zwiebeln', 'mag'], correctAnswer: ['Ich', 'mag', 'keine', 'Zwiebeln'], explanation: 'Verb second, then the negated noun.' },
        { id: 'a1-mag-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gern', 'Ich', 'schwimme'], correctAnswer: ['Ich', 'schwimme', 'gern'], explanation: 'Liking an activity uses gern after the verb, not mögen.' },
      ],
      lesson: {
        overview:
          'mögen means to like. It is the odd one out among the modals, because it usually appears with a plain noun and no second verb at all: Ich mag Pizza. Its subjunctive form, möchten, has drifted away to become the everyday polite way of saying what you want.',
        coreRule:
          'ich mag · du magst · er/sie/es mag · wir mögen · ihr mögt · sie/Sie mögen. Normally followed by a noun, not an infinitive.',
        detail: [
          'ich and er/sie/es share one endingless form: mag. The singular drops the umlaut, the plural restores it.',
          'Unlike the other modals, mögen normally takes a direct object rather than an infinitive: Ich mag Pizza. Ich mag deinen Bruder.',
          'For liking an ACTIVITY, German does not use mögen — it uses gern with the ordinary verb: Ich schwimme gern, not Ich mag schwimmen.',
          'That split is the point of this topic. mögen for things and people, gern for activities.',
          'Negated with kein when a noun follows: Ich mag keine Zwiebeln. Ich mag kein Fleisch.',
          'möchten is historically the subjunctive of mögen, but in practice it is used as its own verb meaning "would like" — see the separate topic.',
          'mögen can occasionally take an infinitive in the sense of "may": Das mag stimmen (that may be true). This is rare at A1 and worth recognising rather than producing.',
        ],
        patterns: [
          'Thing: Ich mag Pizza. · Ich mag diese Musik.',
          'Person: Ich mag deine Schwester.',
          'Negated: Ich mag keine Zwiebeln.',
          'Question: Magst du Kaffee?',
          'Activity (different structure): Ich schwimme gern.',
        ],
        tips: [
          'Ask what you are liking. A thing or a person → mögen. An activity → gern with the verb.',
          'Since a noun follows, remember to negate with kein rather than nicht.',
          'Learn mag and möchte together, but keep their jobs apart: mag = I like, möchte = I would like (to have).',
        ],
        comparisons: [
          { concept: 'mögen vs. gern', explanation: 'Ich mag Fußball (the thing) vs Ich spiele gern Fußball (the activity). Ich mag spielen is not how it is said.' },
          { concept: 'mögen vs. möchten', explanation: 'mag = I like something. möchte = I would like to have something. Ich mag Kaffee is a preference; Ich möchte einen Kaffee is an order.' },
          { concept: 'mögen vs. the other modals', explanation: 'The others need an infinitive at the end; mögen usually does not.' },
        ],
        summary: [
          'mag · magst · mag · mögen · mögt · mögen.',
          'Takes a noun, not an infinitive.',
          'Activities take gern instead.',
          'Negate with kein before the noun.',
        ],
        mistakes: [
          { wrong: 'Ich mag schwimmen.', why: 'Liking an activity uses gern with the verb.', right: 'Ich schwimme gern.' },
          { wrong: 'Ich mage Pizza.', why: 'Modals take no ending for ich.', right: 'Ich mag Pizza.' },
          { wrong: 'Ich mag nicht Zwiebeln.', why: 'A noun without an article is negated with kein.', right: 'Ich mag keine Zwiebeln.' },
          { wrong: 'Wir magen diese Musik.', why: 'The plural takes the umlaut.', right: 'Wir mögen diese Musik.' },
        ],
        checks: [
          { question: 'How do you say "I like swimming"?', answer: 'Ich schwimme gern.', explanation: 'Activities take gern, not mögen.' },
          { question: 'What usually follows mögen?', answer: 'A noun.', explanation: 'Ich mag Pizza — no second verb.' },
          { question: 'How do you negate "Ich mag Zwiebeln"?', answer: 'Ich mag keine Zwiebeln.', explanation: 'kein before the noun.' },
          { question: 'What is möchten?', answer: 'The polite form of mögen, used as its own verb.', explanation: 'It means "would like".' },
        ],
        recap: [
          { front: 'ich / er', back: 'mag — no ending' },
          { front: 'du', back: 'magst' },
          { front: 'wir / sie / Sie', back: 'mögen' },
          { front: 'ihr', back: 'mögt' },
          { front: 'Liking a THING', back: 'Ich mag Pizza' },
          { front: 'Liking an ACTIVITY', back: 'Ich schwimme gern — not mögen' },
          { front: 'Negation', back: 'kein: Ich mag keine Zwiebeln' },
        ],
        choices: [
          { question: 'How do you say "I like swimming"?', options: ['Ich schwimme gern.', 'Ich mag schwimmen.', 'Ich möchte schwimmen.'], correctIndex: 0, explanation: 'Activities take gern.' },
          { question: 'Ich ___ keine Zwiebeln.', options: ['mag', 'mage', 'möge'], correctIndex: 0, explanation: 'No ending for ich.' },
          { question: 'Meine Kinder ___ keinen Fisch.', options: ['mögen', 'magen', 'mögt'], correctIndex: 0, explanation: 'Plural with umlaut.' },
        ],
        blanks: [
          { sentence: '___ ihr Schokolade?', answer: 'Mögt', explanation: 'ihr mögt.' },
          { sentence: 'Er ___ seinen neuen Job sehr.', answer: 'mag', explanation: 'Same as ich.' },
          { sentence: 'Wir ___ diese Musik nicht.', answer: 'mögen', explanation: 'Plural with umlaut.' },
        ],
        builds: [
          { prompt: 'Build: I / like / pizza', correctAnswer: 'Ich mag Pizza.', explanation: 'A noun follows, no infinitive.' },
          { prompt: 'Build: I / like / swimming', correctAnswer: 'Ich schwimme gern.', explanation: 'Activity takes gern.' },
          { prompt: 'Build: do you (du) / like / coffee', correctAnswer: 'Magst du Kaffee?', explanation: 'Verb first in a yes/no question.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-moechten',
      level: 'A1',
      category: 'Modal Verbs',
      title: 'möchten — Would Like',
      summary: 'möchten is the polite way to say "would like to" and is used constantly in everyday situations.',
      explanation:
        'möchten is technically the Konjunktiv II form of mögen, but it functions like an independent modal at A1 level. Forms: möchte (ich), möchtest (du), möchte (er/sie/es), möchten (wir), möchtet (ihr), möchten (sie/Sie). It takes an infinitive at the end of the clause, or can stand alone with a noun.',
      whyItMatters: 'möchten is the most polite and natural way to order, request, or express desire in shops, restaurants, and casual conversation.',
      quickTip: 'Use möchten wherever you would say "I\'d like" in English — it is always the polite choice.',
      commonMistakes: [
        'Using wollen in formal or service situations — möchten is significantly more polite.',
        'Putting the infinitive in position 2 instead of the end.',
        'Forgetting that möchte (not mögen) is used for "would like."',
      ],
      examples: [
        { german: 'Ich möchte einen Kaffee, bitte.', english: 'I would like a coffee, please.' },
        { german: 'Was möchtest du essen?', english: 'What would you like to eat?' },
        { german: 'Wir möchten ein Zimmer reservieren.', english: 'We would like to reserve a room.' },
        { german: 'Möchten Sie noch etwas?', english: 'Would you like anything else?' },
      ],
      quiz: [
        {
          id: 'a1-moechten-q1',
          type: 'fill_blank',
          prompt: 'Ich ___ bitte ein Glas Wasser.',
          correctAnswer: 'möchte',
          explanation: 'First-person singular of möchten is möchte.',
        },
        {
          id: 'a1-moechten-q2',
          type: 'multiple_choice',
          prompt: 'You are ordering in a restaurant. Which is most appropriate?',
          options: ['Ich will eine Pizza.', 'Ich möchte eine Pizza.', 'Ich brauche eine Pizza.'],
          correctAnswer: 'Ich möchte eine Pizza.',
          explanation: 'möchten is the polite, natural choice when ordering. wollen can sound demanding.',
        },
        { id: 'a1-moecht-q3', type: 'multiple_choice', prompt: 'Choose: Ich ___ bitte einen Kaffee.', options: ['möchte', 'möchtee', 'mag'], correctAnswer: 'möchte', explanation: 'ich möchte. Careful — this is the one modal-like form that DOES end in -e for ich, because it is a subjunctive.' },
        { id: 'a1-moecht-q4', type: 'multiple_choice', prompt: 'Which form is correct for du?', options: ['möchtest', 'möchtst', 'möchte'], correctAnswer: 'möchtest', explanation: 'du möchtest — with an -e- inserted, because the stem ends in -t.' },
        { id: 'a1-moecht-q5', type: 'multiple_choice', prompt: 'What is the difference between "Ich mag Kaffee" and "Ich möchte einen Kaffee"?', options: ['A general preference vs an order right now', 'They are identical', 'Past vs present'], correctAnswer: 'A general preference vs an order right now', explanation: 'mag states what you like in general; möchte asks for one, here and now.' },
        { id: 'a1-moecht-q6', type: 'multiple_choice', prompt: 'Choose: ___ Sie noch etwas trinken?', options: ['Möchten', 'Möchtet', 'Möchte'], correctAnswer: 'Möchten', explanation: 'Formal Sie takes möchten — the standard question from any waiter.' },
        { id: 'a1-moecht-q7', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich möchte ins Kino gehen.', 'Ich möchte gehen ins Kino.', 'Ich möchte ins Kino.'], correctAnswer: 'Ich möchte ins Kino gehen.', explanation: 'With an infinitive it closes the sentence. (The third is also said, with gehen simply left out.)' },
        { id: 'a1-moecht-q8', type: 'multiple_choice', prompt: 'Why does möchte take an -e for ich, unlike kann and muss?', options: ['It is a subjunctive form, not a plain modal', 'It is irregular for no reason', 'It is actually a normal verb'], correctAnswer: 'It is a subjunctive form, not a plain modal', explanation: 'möchten is the Konjunktiv II of mögen, so it keeps subjunctive endings: möchte, möchtest, möchte.' },
        { id: 'a1-moecht-q9', type: 'fill_blank', prompt: 'Complete: Was ___ du trinken?', correctAnswer: 'möchtest', explanation: 'du möchtest.' },
        { id: 'a1-moecht-q10', type: 'fill_blank', prompt: 'Complete: Wir ___ gern bezahlen.', correctAnswer: 'möchten', explanation: 'Plural: möchten. This is how you ask for the bill.' },
        { id: 'a1-moecht-q11', type: 'fill_blank', prompt: 'Complete: Er ___ einen Termin machen.', correctAnswer: 'möchte', explanation: 'er möchte — the same form as ich, both ending in -e.' },
        { id: 'a1-moecht-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['bitte', 'Ich', 'einen Kaffee', 'möchte'], correctAnswer: ['Ich', 'möchte', 'bitte', 'einen Kaffee'], explanation: 'Verb second, then bitte, then the object.' },
        { id: 'a1-moecht-q13', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['trinken', 'Sie', 'Möchten', 'etwas'], correctAnswer: ['Möchten', 'Sie', 'etwas', 'trinken'], explanation: 'Verb first, infinitive last.' },
      ],
      lesson: {
        overview:
          'möchten is the single most useful verb in a shop, a café or an office. It means "would like" and is the polite way to say what you want. Grammatically it is the subjunctive of mögen, which is why its endings do not match the other modals — and that catch is worth knowing.',
        coreRule:
          'ich möchte · du möchtest · er/sie/es möchte · wir möchten · ihr möchtet · sie/Sie möchten.',
        detail: [
          'Unlike kann, muss and will, the ich form DOES take an -e: ich möchte. That is because möchten is a subjunctive, not a plain modal, and subjunctives keep their endings.',
          'ich and er/sie/es still share one form, as with the other modals — but here that shared form is möchte.',
          'The stem ends in -t, so du and ihr insert an -e: du möchtest, ihr möchtet.',
          'It can take a noun (Ich möchte einen Kaffee) or an infinitive at the end (Ich möchte ins Kino gehen). Both are common.',
          'Compared with wollen it is far softer. Ich will einen Kaffee sounds demanding; Ich möchte einen Kaffee is what people actually say.',
          'Compared with mögen it is about now rather than in general: Ich mag Kaffee is a preference, Ich möchte einen Kaffee is an order.',
          'Möchten Sie …? is the question every waiter and shop assistant asks. Recognising it instantly is worth as much as producing it.',
        ],
        patterns: [
          'Ordering: Ich möchte bitte einen Kaffee.',
          'With an infinitive: Ich möchte ins Kino gehen.',
          'Being asked: Möchten Sie noch etwas trinken?',
          'Paying: Wir möchten gern bezahlen.',
          'Making an appointment: Ich möchte einen Termin machen.',
        ],
        tips: [
          'Add bitte and you have a complete, polite request: Ich möchte bitte …',
          'Remember the -e on ich möchte. It is the exception to the modal rule, and dropping it is the usual slip.',
          'Learn Möchten Sie …? by ear — you will hear it before you need to say it.',
        ],
        comparisons: [
          { concept: 'möchten vs. wollen', explanation: 'Same meaning, different register. wollen is blunt; möchten is polite and is the default with strangers.' },
          { concept: 'möchten vs. mögen', explanation: 'Ich mag Kaffee = I like coffee generally. Ich möchte einen Kaffee = I would like one now.' },
          { concept: 'möchte vs. kann/muss/will', explanation: 'The others take no ending for ich; möchte does, because it is a subjunctive form.' },
        ],
        summary: [
          'möchte · möchtest · möchte · möchten · möchtet · möchten.',
          'The ich form keeps its -e — unlike other modals.',
          'Polite: use it instead of wollen with strangers.',
          'Takes a noun or an infinitive at the end.',
        ],
        mistakes: [
          { wrong: 'Ich möcht einen Kaffee.', why: 'The ich form keeps its -e.', right: 'Ich möchte einen Kaffee.' },
          { wrong: 'Du möchtst einen Tee?', why: 'The -t stem needs an -e before -st.', right: 'Du möchtest einen Tee?' },
          { wrong: 'Ich will einen Kaffee, bitte. (to a waiter)', why: 'Grammatical but blunt in a service situation.', right: 'Ich möchte einen Kaffee, bitte.' },
          { wrong: 'Ich möchte gehen ins Kino.', why: 'The infinitive closes the sentence.', right: 'Ich möchte ins Kino gehen.' },
        ],
        checks: [
          { question: 'What is the ich form?', answer: 'ich möchte — with an -e.', explanation: 'Unlike kann, muss and will.' },
          { question: 'Why does it keep the -e?', answer: 'It is a subjunctive form of mögen.', explanation: 'Subjunctives keep their endings.' },
          { question: 'Which is politer, wollen or möchten?', answer: 'möchten', explanation: 'Use it with strangers and in shops.' },
          { question: 'Ich mag Kaffee vs Ich möchte einen Kaffee?', answer: 'A general preference vs an order now.', explanation: 'mögen is about liking, möchten about wanting one.' },
        ],
        recap: [
          { front: 'ich / er', back: 'möchte — WITH an -e' },
          { front: 'du', back: 'möchtest' },
          { front: 'ihr', back: 'möchtet' },
          { front: 'wir / sie / Sie', back: 'möchten' },
          { front: 'Why the -e?', back: 'It is the subjunctive of mögen' },
          { front: 'Ordering', back: 'Ich möchte bitte …' },
          { front: 'Möchten Sie …?', back: 'what the waiter asks you' },
        ],
        choices: [
          { question: 'Ich ___ bitte einen Kaffee.', options: ['möchte', 'möcht', 'mag'], correctIndex: 0, explanation: 'The ich form keeps its -e.' },
          { question: 'Which form is correct for du?', options: ['möchtest', 'möchtst', 'möchte'], correctIndex: 0, explanation: '-t stem needs an -e.' },
          { question: '___ Sie noch etwas trinken?', options: ['Möchten', 'Möchtet', 'Möchte'], correctIndex: 0, explanation: 'Formal Sie.' },
        ],
        blanks: [
          { sentence: 'Was ___ du trinken?', answer: 'möchtest', explanation: 'du möchtest.' },
          { sentence: 'Wir ___ gern bezahlen.', answer: 'möchten', explanation: 'Asking for the bill.' },
          { sentence: 'Er ___ einen Termin machen.', answer: 'möchte', explanation: 'Same form as ich.' },
        ],
        builds: [
          { prompt: 'Build: I would like / a coffee / please', correctAnswer: 'Ich möchte bitte einen Kaffee.', explanation: 'Verb second, then bitte, then the object.' },
          { prompt: 'Build: would you (formal) / like / to drink something', correctAnswer: 'Möchten Sie etwas trinken?', explanation: 'Verb first, infinitive last.' },
          { prompt: 'Build: we / would like / to pay', correctAnswer: 'Wir möchten gern bezahlen.', explanation: 'The standard way to ask for the bill.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-gern',
      level: 'A1',
      category: 'Imperative & Preferences',
      title: 'gern — Expressing Likes and Preferences',
      summary: 'Add gern after a verb to say you like doing something; nicht gern means you dislike it.',
      explanation:
        'gern is an adverb, not a verb. It goes after the conjugated verb (or at the end of the clause) to show enjoyment. Ich trinke gern Tee means "I like drinking tea." The comparative is lieber (prefer) and the superlative is am liebsten (like most).',
      whyItMatters: 'gern is the most natural and idiomatic way to express enjoyment of activities — far more common than using mögen with a verb.',
      quickTip: 'Add gern right after the conjugated verb: Ich spiele gern Fußball.',
      commonMistakes: [
        'Placing gern before the conjugated verb instead of after it.',
        'Translating "I like to swim" as Ich mag schwimmen instead of Ich schwimme gern.',
        'Forgetting nicht gern for dislikes and lieber for preferences.',
      ],
      examples: [
        { german: 'Ich spiele gern Gitarre.', english: 'I like playing guitar.' },
        { german: 'Er kocht nicht gern.', english: 'He does not like cooking.' },
        { german: 'Wir fahren lieber mit dem Zug.', english: 'We prefer going by train.' },
        { german: 'Sie liest am liebsten Krimis.', english: 'She likes reading crime novels most.' },
      ],
      quiz: [
        {
          id: 'a1-gern-q1',
          type: 'multiple_choice',
          prompt: 'How do you say "I like swimming"?',
          options: ['Ich mag schwimmen gern.', 'Ich schwimme gern.', 'Gern ich schwimme.'],
          correctAnswer: 'Ich schwimme gern.',
          explanation: 'gern follows the conjugated verb: Ich schwimme (verb) gern (adverb).',
        },
        {
          id: 'a1-gern-q2',
          type: 'fill_blank',
          prompt: 'Ich esse ___ Salat, aber ich esse ___ gern Pommes. (prefer … not gern)',
          correctAnswer: 'lieber',
          explanation: 'lieber means "prefer / rather" and is the comparative of gern.',
        },
      ],
    }),
    createTopic({
      id: 'a1-imperative',
      level: 'A1',
      category: 'Imperative & Preferences',
      title: 'Imperative — Commands',
      summary: 'Form commands differently for du, ihr, and Sie.',
      explanation:
        'The du-imperative drops the -en ending and the pronoun: lern! (learn!). Verbs with stem-vowel e→i/ie changes keep the change: sprich!, sieh! The ihr-imperative is identical to the present tense without the pronoun: lernt! The Sie-imperative adds Sie after the infinitive: Lernen Sie!',
      whyItMatters: 'Commands are needed for instructions, recipes, directions, and invitations from the very first week of learning.',
      quickTip: 'du: drop -en and drop "du." ihr: drop "ihr." Sie: infinitive + "Sie."',
      commonMistakes: [
        'Keeping the -en infinitive ending in the du-imperative: "Lernen!" instead of "Lern!"',
        'Forgetting to keep vowel changes in du-imperative: "Sprechet!" instead of "Sprich!"',
        'Using the wrong form for the audience — du-form to a group or Sie-form to a close friend.',
      ],
      examples: [
        { german: 'Komm her!', english: 'Come here! (du)' },
        { german: 'Kommt bitte rein!', english: 'Come in, please! (ihr)' },
        { german: 'Kommen Sie bitte herein!', english: 'Please come in! (Sie)' },
        { german: 'Sprich langsamer, bitte.', english: 'Speak more slowly, please. (du, irregular)' },
      ],
      quiz: [
        {
          id: 'a1-imperative-q1',
          type: 'multiple_choice',
          prompt: 'What is the du-imperative of "lernen"?',
          options: ['Lernen!', 'Lernst!', 'Lern!'],
          correctAnswer: 'Lern!',
          explanation: 'Drop the -en infinitive ending and the pronoun du: Lern!',
        },
        {
          id: 'a1-imperative-q2',
          type: 'multiple_choice',
          prompt: 'How do you formally tell someone to wait (warten)?',
          options: ['Wart!', 'Wartet!', 'Warten Sie!'],
          correctAnswer: 'Warten Sie!',
          explanation: 'Formal Sie-imperative: infinitive (Warten) + Sie.',
        },
        { id: 'a1-imp-q3', type: 'multiple_choice', prompt: 'What is the du-imperative of kommen?', options: ['Komm!', 'Kommst!', 'Komme du!'], correctAnswer: 'Komm!', explanation: 'Take the du form (kommst), drop the -st and the pronoun: Komm!' },
        { id: 'a1-imp-q4', type: 'multiple_choice', prompt: 'Which imperative keeps its pronoun?', options: ['The Sie form', 'The du form', 'The ihr form'], correctAnswer: 'The Sie form', explanation: 'Warten Sie! keeps Sie. du and ihr drop the pronoun entirely.' },
        { id: 'a1-imp-q5', type: 'multiple_choice', prompt: 'What is the ihr-imperative of kommen?', options: ['Kommt!', 'Kommen!', 'Komm!'], correctAnswer: 'Kommt!', explanation: 'The ihr form without the pronoun — identical to the ordinary ihr form.' },
        { id: 'a1-imp-q6', type: 'multiple_choice', prompt: 'What is the du-imperative of sein?', options: ['Sei!', 'Bist!', 'Sein!'], correctAnswer: 'Sei!', explanation: 'sein is irregular here too: Sei ruhig! and formally Seien Sie ruhig!' },
        { id: 'a1-imp-q7', type: 'multiple_choice', prompt: 'Verbs with an e→i change keep it. What is the du-imperative of sprechen?', options: ['Sprich!', 'Sprech!', 'Sprechst!'], correctAnswer: 'Sprich!', explanation: 'The vowel change stays: du sprichst → Sprich! Verbs with a→ä lose it: du fährst → Fahr!' },
        { id: 'a1-imp-q8', type: 'multiple_choice', prompt: 'Where does a separable prefix go in an imperative?', options: ['At the end', 'Attached to the verb', 'Before the verb'], correctAnswer: 'At the end', explanation: 'Steh bitte auf! Ruf mich an!' },
        { id: 'a1-imp-q9', type: 'multiple_choice', prompt: 'What makes an imperative sound friendlier?', options: ['Adding bitte or mal', 'Adding the pronoun', 'Using the infinitive'], correctAnswer: 'Adding bitte or mal', explanation: 'Komm mal her! and Warten Sie bitte! soften an order considerably.' },
        { id: 'a1-imp-q10', type: 'fill_blank', prompt: 'Complete the du-imperative: ___ mir bitte! (helfen)', correctAnswer: 'Hilf', explanation: 'helfen has an e→i change, which the imperative keeps: du hilfst → Hilf!' },
        { id: 'a1-imp-q11', type: 'fill_blank', prompt: 'Complete the Sie-imperative: ___ Sie bitte hier! (unterschreiben)', correctAnswer: 'Unterschreiben', explanation: 'Infinitive plus Sie.' },
        { id: 'a1-imp-q12', type: 'fill_blank', prompt: 'Complete the ihr-imperative: ___ leise, bitte! (sein)', correctAnswer: 'Seid', explanation: 'The ihr form of sein is seid.' },
        { id: 'a1-imp-q13', type: 'sentence_order', prompt: 'Put the imperative in the correct order.', tokens: ['bitte', 'auf', 'Steh'], correctAnswer: ['Steh', 'bitte', 'auf'], explanation: 'Verb first, prefix last, bitte in between.' },
        { id: 'a1-imp-q14', type: 'sentence_order', prompt: 'Put the imperative in the correct order.', tokens: ['Sie', 'bitte', 'Warten', 'hier'], correctAnswer: ['Warten', 'Sie', 'bitte', 'hier'], explanation: 'Formal imperative keeps Sie right after the verb.' },
      ],
      lesson: {
        overview:
          'The imperative tells someone to do something. German has three of them, because it has three words for "you" — and each is built differently. The formal one is the easiest and the one a beginner hears most, so it is worth learning first.',
        coreRule:
          'du: du-form minus -st and minus the pronoun (Komm!) · ihr: the ihr-form without the pronoun (Kommt!) · Sie: infinitive + Sie (Kommen Sie!).',
        detail: [
          'The Sie form keeps its pronoun and looks like the infinitive: Warten Sie bitte! This is the form used with strangers, officials and in shops.',
          'The du form drops both the -st and the pronoun: du kommst → Komm! du gehst → Geh!',
          'The ihr form is simply the ordinary ihr form with the pronoun removed: ihr kommt → Kommt!',
          'Verbs with an e→i or e→ie change KEEP it in the du-imperative: du sprichst → Sprich! du hilfst → Hilf! du liest → Lies!',
          'Verbs with an a→ä change LOSE it: du fährst → Fahr! du schläfst → Schlaf!',
          'sein is irregular in all three: Sei ruhig! Seid ruhig! Seien Sie ruhig!',
          'Separable prefixes still go to the end: Steh bitte auf! Ruf mich an!',
          'bitte and mal soften an imperative considerably. Komm mal her! is an invitation; Komm her! is an order.',
        ],
        patterns: [
          'du: Komm! · Geh! · Warte! · Hilf mir!',
          'ihr: Kommt! · Geht! · Wartet!',
          'Sie: Kommen Sie! · Warten Sie bitte! · Nehmen Sie Platz!',
          'Separable: Steh bitte auf! · Ruf mich an!',
          'sein: Sei ruhig! / Seid ruhig! / Seien Sie ruhig!',
        ],
        tips: [
          'Learn the Sie form first — it is the one you will hear at the doctor, the bank and the counter.',
          'Build the du form from the du form you already know: say du kommst, then remove du and -st.',
          'Add bitte almost every time. A bare imperative sounds sharper in German than most learners intend.',
        ],
        comparisons: [
          { concept: 'Komm! vs. Kommen Sie!', explanation: 'Informal versus formal. Using du with a stranger is a social error, not a grammatical one — but it is noticed.' },
          { concept: 'Sprich! vs. Fahr!', explanation: 'e→i changes survive in the imperative; a→ä changes do not.' },
          { concept: 'Imperative vs. question', explanation: 'Both start with the verb. Komm! is an order; Kommst du? is a question. Intonation and the pronoun separate them.' },
        ],
        summary: [
          'du: drop -st and the pronoun.',
          'ihr: drop the pronoun only.',
          'Sie: infinitive + Sie.',
          'e→i stays, a→ä goes. sein is irregular throughout.',
        ],
        mistakes: [
          { wrong: 'Komme du!', why: 'The du-imperative drops both the ending and the pronoun.', right: 'Komm!' },
          { wrong: 'Sprech lauter!', why: 'The e→i change is kept: du sprichst → Sprich!', right: 'Sprich lauter!' },
          { wrong: 'Fähr langsamer!', why: 'The a→ä change is dropped in the imperative.', right: 'Fahr langsamer!' },
          { wrong: 'Warten bitte!', why: 'The formal imperative needs its pronoun.', right: 'Warten Sie bitte!' },
        ],
        checks: [
          { question: 'How do you build the du-imperative?', answer: 'Take the du form, drop -st and the pronoun.', explanation: 'du kommst → Komm!' },
          { question: 'Which imperative keeps its pronoun?', answer: 'The Sie form.', explanation: 'Kommen Sie!' },
          { question: 'What is the du-imperative of helfen?', answer: 'Hilf!', explanation: 'The e→i change survives.' },
          { question: 'What is the du-imperative of sein?', answer: 'Sei!', explanation: 'Irregular in all three forms.' },
        ],
        recap: [
          { front: 'du-imperative', back: 'drop -st AND the pronoun — Komm!' },
          { front: 'ihr-imperative', back: 'drop the pronoun — Kommt!' },
          { front: 'Sie-imperative', back: 'infinitive + Sie — Kommen Sie!' },
          { front: 'sprechen → du', back: 'Sprich! — e→i stays' },
          { front: 'fahren → du', back: 'Fahr! — a→ä goes' },
          { front: 'sein', back: 'Sei! / Seid! / Seien Sie!' },
          { front: 'Softener', back: 'bitte, mal — Komm mal her!' },
        ],
        choices: [
          { question: 'What is the du-imperative of kommen?', options: ['Komm!', 'Kommst!', 'Komme du!'], correctIndex: 0, explanation: 'Drop -st and the pronoun.' },
          { question: 'Which imperative keeps its pronoun?', options: ['The Sie form', 'The du form', 'The ihr form'], correctIndex: 0, explanation: 'Kommen Sie!' },
          { question: 'What is the du-imperative of sprechen?', options: ['Sprich!', 'Sprech!', 'Sprechst!'], correctIndex: 0, explanation: 'e→i is kept.' },
        ],
        blanks: [
          { sentence: '___ mir bitte! (helfen, du)', answer: 'Hilf', explanation: 'e→i change kept.' },
          { sentence: '___ Sie bitte hier! (unterschreiben)', answer: 'Unterschreiben', explanation: 'Infinitive + Sie.' },
          { sentence: '___ leise, bitte! (sein, ihr)', answer: 'Seid', explanation: 'ihr form of sein.' },
        ],
        builds: [
          { prompt: 'Build: get up, please (du, aufstehen)', correctAnswer: 'Steh bitte auf!', explanation: 'Prefix last.' },
          { prompt: 'Build: please wait here (Sie, warten)', correctAnswer: 'Warten Sie bitte hier!', explanation: 'Formal keeps Sie.' },
          { prompt: 'Build: help me (du, helfen)', correctAnswer: 'Hilf mir!', explanation: 'e→i survives.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-perfekt-haben',
      level: 'A1',
      category: 'Talking About the Past',
      title: 'Perfekt with haben',
      summary: 'Most German verbs form the spoken past tense with haben + past participle.',
      explanation:
        'Perfekt is the main spoken past tense in German. Most verbs use haben as the auxiliary. haben is conjugated and placed in position 2; the past participle (Partizip II) moves to the very end of the clause. For regular verbs the participle is ge- + stem + -(e)t (gemacht, gearbeitet).',
      whyItMatters: 'Perfekt is how Germans talk about the past in everyday conversation — it is far more common than written Präteritum.',
      quickTip: 'Two-part structure: haben (position 2) + … + Partizip II (end).',
      commonMistakes: [
        'Putting the participle in position 2 instead of the end.',
        'Using sein instead of haben for transitive action verbs.',
        'Forgetting ge- prefix: "Er hat arbeitet" instead of "Er hat gearbeitet."',
      ],
      examples: [
        { german: 'Ich habe das Buch gelesen.', english: 'I read the book.' },
        { german: 'Sie hat gestern viel gearbeitet.', english: 'She worked a lot yesterday.' },
        { german: 'Wir haben einen Film geschaut.', english: 'We watched a film.' },
        { german: 'Hast du schon gegessen?', english: 'Have you already eaten?' },
      ],
      quiz: [
        {
          id: 'a1-perfekt-haben-q1',
          type: 'sentence_order',
          prompt: 'Put in correct Perfekt order.',
          tokens: ['habe', 'Ich', 'getrunken', 'Kaffee'],
          correctAnswer: ['Ich', 'habe', 'Kaffee', 'getrunken'],
          explanation: 'haben (habe) in position 2; participle (getrunken) at the end.',
        },
        {
          id: 'a1-perfekt-haben-q2',
          type: 'fill_blank',
          prompt: 'Wir ___ das Spiel gewonnen.',
          correctAnswer: 'haben',
          explanation: 'First-person plural auxiliary for most Perfekt constructions is haben.',
        },
        { id: 'a1-pfh-q3', type: 'multiple_choice', prompt: 'Choose: Ich ___ gestern viel gearbeitet.', options: ['habe', 'bin', 'hatte'], correctAnswer: 'habe', explanation: 'arbeiten takes haben — no movement, no change of state.' },
        { id: 'a1-pfh-q4', type: 'multiple_choice', prompt: 'Where does the participle go?', options: ['At the end of the sentence', 'Directly after haben', 'In first position'], correctAnswer: 'At the end of the sentence', explanation: 'haben sits in position 2 and the participle at the very end — the Satzklammer.' },
        { id: 'a1-pfh-q5', type: 'multiple_choice', prompt: 'What is the participle of "kaufen"?', options: ['gekauft', 'gekaufen', 'kaufte'], correctAnswer: 'gekauft', explanation: 'Regular verbs: ge- + stem + -t.' },
        { id: 'a1-pfh-q6', type: 'multiple_choice', prompt: 'What is the participle of "verstehen"?', options: ['verstanden', 'geverstanden', 'gevorstehen'], correctAnswer: 'verstanden', explanation: 'Verbs beginning with ver-, be-, er-, ent- take no ge-.' },
        { id: 'a1-pfh-q7', type: 'multiple_choice', prompt: 'What is the participle of "telefonieren"?', options: ['telefoniert', 'getelefoniert', 'telefonierte'], correctAnswer: 'telefoniert', explanation: 'Verbs ending in -ieren never take ge-.' },
        { id: 'a1-pfh-q8', type: 'multiple_choice', prompt: 'Choose: Was ___ du am Wochenende gemacht?', options: ['hast', 'bist', 'hattest'], correctAnswer: 'hast', explanation: 'machen takes haben, and du hast.' },
        { id: 'a1-pfh-q9', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich habe gegessen einen Apfel.', 'Ich habe einen Apfel gegessen.', 'Ich einen Apfel gegessen habe.'], correctAnswer: 'Ich habe einen Apfel gegessen.', explanation: 'The object sits between the auxiliary and the participle.' },
        { id: 'a1-pfh-q10', type: 'fill_blank', prompt: 'Complete: Er ___ (haben) das Buch gelesen.', correctAnswer: 'hat', explanation: 'Third person singular: hat.' },
        { id: 'a1-pfh-q11', type: 'fill_blank', prompt: 'Complete the participle: Ich habe Deutsch ___ (lernen).', correctAnswer: 'gelernt', explanation: 'Regular: ge- + lern + -t.' },
        { id: 'a1-pfh-q12', type: 'fill_blank', prompt: 'Complete the participle: Wir haben Pizza ___ (essen).', correctAnswer: 'gegessen', explanation: 'Irregular: ge- + stem change + -en.' },
        { id: 'a1-pfh-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gearbeitet', 'Ich', 'gestern', 'habe'], correctAnswer: ['Ich', 'habe', 'gestern', 'gearbeitet'], explanation: 'Auxiliary second, participle last.' },
        { id: 'a1-pfh-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['du', 'gemacht', 'Was', 'hast'], correctAnswer: ['Was', 'hast', 'du', 'gemacht'], explanation: 'Question word first, auxiliary second, participle last.' },
      ],
      lesson: {
        overview:
          'The Perfekt is how German talks about the past in speech. It is built from two pieces: a helper verb in position 2 and a participle at the very end. Most verbs use haben as the helper, so this is the pattern you will use for the overwhelming majority of past sentences.',
        coreRule:
          'haben (conjugated, position 2) + … + Partizip II (very end). Ich habe gestern Deutsch gelernt.',
        detail: [
          'The two halves form a bracket — the Satzklammer. Everything else in the sentence sits between them: Ich habe gestern mit meiner Schwester telefoniert.',
          'Regular participles: ge- + stem + -t. lernen → gelernt, machen → gemacht, kaufen → gekauft.',
          'If the stem ends in -t or -d, an -e is inserted: arbeiten → gearbeitet, warten → gewartet.',
          'Irregular participles: ge- + (often changed) stem + -en. essen → gegessen, lesen → gelesen, schreiben → geschrieben. These have to be learned individually.',
          'Two groups take no ge- at all: verbs starting with be-, ver-, er-, ent-, ge- (verstehen → verstanden, bezahlen → bezahlt) and verbs ending in -ieren (telefonieren → telefoniert).',
          'Separable verbs put ge- in the middle: einkaufen → eingekauft, aufstehen → aufgestanden.',
          'German uses the Perfekt in speech where English often uses the simple past. Ich habe gestern gearbeitet is the normal way to say "I worked yesterday".',
        ],
        patterns: [
          'Statement: Ich habe gestern gearbeitet.',
          'With an object: Ich habe einen Apfel gegessen.',
          'Question: Was hast du gemacht? · Hast du gut geschlafen?',
          'Negation: Ich habe nichts gemacht. · Ich habe nicht gearbeitet.',
          'Separable: Ich habe im Supermarkt eingekauft.',
        ],
        tips: [
          'Say the auxiliary and the participle as a pair from the start — habe … gelernt — so the bracket becomes a habit rather than a rule.',
          'Learn irregular participles with their auxiliary attached: hat gegessen, hat gelesen, ist gefahren.',
          'If a verb starts with be-, ver-, er-, ent- or ends in -ieren, do not reach for ge-.',
        ],
        comparisons: [
          { concept: 'Perfekt vs. Präteritum', explanation: 'Speech uses the Perfekt; writing and narration use the Präteritum. The exceptions are sein and haben, which use war and hatte even in speech.' },
          { concept: 'gelernt vs. gelesen', explanation: 'Regular participles end in -t, irregular ones in -en. The ending tells you which family a verb belongs to.' },
          { concept: 'gemacht vs. gearbeitet', explanation: 'Both regular, but arbeiten needs an extra -e because its stem ends in -t.' },
        ],
        summary: [
          'haben in position 2, participle at the end.',
          'Regular: ge- + stem + -t. Irregular: ge- + stem + -en.',
          'No ge- after be-, ver-, er-, ent- or before -ieren.',
          'Separable verbs put ge- in the middle: eingekauft.',
        ],
        mistakes: [
          { wrong: 'Ich habe gegessen einen Apfel.', why: 'The participle must be at the very end.', right: 'Ich habe einen Apfel gegessen.' },
          { wrong: 'Ich habe getelefoniert.', why: 'Verbs ending in -ieren take no ge-.', right: 'Ich habe telefoniert.' },
          { wrong: 'Ich habe gearbeitet gestern.', why: 'The participle closes the sentence; time goes inside the bracket.', right: 'Ich habe gestern gearbeitet.' },
          { wrong: 'Ich habe geverstanden.', why: 'ver- verbs take no ge-.', right: 'Ich habe verstanden.' },
        ],
        checks: [
          { question: 'Where does the participle go?', answer: 'At the very end of the sentence.', explanation: 'The auxiliary is second, the participle last.' },
          { question: 'What is the participle of arbeiten?', answer: 'gearbeitet', explanation: 'The -t stem needs an extra -e.' },
          { question: 'Which two groups take no ge-?', answer: 'be-/ver-/er-/ent- verbs and -ieren verbs', explanation: 'verstanden, bezahlt, telefoniert, studiert.' },
          { question: 'Where does ge- go in a separable verb?', answer: 'In the middle: eingekauft.', explanation: 'Prefix + ge- + stem.' },
        ],
        recap: [
          { front: 'Perfekt structure', back: 'haben (2nd) + … + Partizip II (end)' },
          { front: 'lernen', back: 'hat gelernt (regular, -t)' },
          { front: 'essen', back: 'hat gegessen (irregular, -en)' },
          { front: 'arbeiten', back: 'hat gearbeitet (extra -e)' },
          { front: 'telefonieren', back: 'hat telefoniert (no ge-)' },
          { front: 'verstehen', back: 'hat verstanden (no ge-)' },
          { front: 'einkaufen', back: 'hat eingekauft (ge- in the middle)' },
        ],
        choices: [
          { question: 'Ich ___ gestern viel gearbeitet.', options: ['habe', 'bin', 'hatte'], correctIndex: 0, explanation: 'arbeiten takes haben.' },
          { question: 'What is the participle of kaufen?', options: ['gekauft', 'gekaufen', 'kaufte'], correctIndex: 0, explanation: 'Regular: ge- + stem + -t.' },
          { question: 'Which is correct?', options: ['Ich habe einen Apfel gegessen.', 'Ich habe gegessen einen Apfel.', 'Ich einen Apfel gegessen habe.'], correctIndex: 0, explanation: 'Participle at the end.' },
        ],
        blanks: [
          { sentence: 'Er ___ (haben) das Buch gelesen.', answer: 'hat', explanation: 'Third person singular.' },
          { sentence: 'Ich habe Deutsch ___ (lernen).', answer: 'gelernt', explanation: 'Regular participle.' },
          { sentence: 'Wir haben Pizza ___ (essen).', answer: 'gegessen', explanation: 'Irregular participle.' },
        ],
        builds: [
          { prompt: 'Build: I / worked / yesterday', correctAnswer: 'Ich habe gestern gearbeitet.', explanation: 'Auxiliary second, participle last.' },
          { prompt: 'Build: what / did you (du) / do', correctAnswer: 'Was hast du gemacht?', explanation: 'Question word, auxiliary, subject, participle.' },
          { prompt: 'Build: we / ate / a pizza', correctAnswer: 'Wir haben eine Pizza gegessen.', explanation: 'Object inside the bracket.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-perfekt-sein',
      level: 'A1',
      category: 'Talking About the Past',
      title: 'Perfekt with sein',
      summary: 'Verbs of movement or change of state form Perfekt with sein instead of haben.',
      explanation:
        'A smaller but important group of verbs uses sein as the Perfekt auxiliary. These are mostly verbs describing movement from A to B (gehen, fahren, fliegen, laufen) or change of state (werden, wachsen, aufwachen). sein is conjugated and placed in position 2; the participle goes to the end.',
      whyItMatters: 'Using haben where sein is required (or vice versa) is one of the most noticeable errors in spoken German.',
      quickTip: 'Ask: does this verb express movement to a destination or a change of state? If yes, use sein.',
      commonMistakes: [
        'Using haben with gehen, kommen, fahren, fliegen — these all take sein.',
        'Using sein with transitive verbs like kaufen, essen, trinken — these take haben.',
        'Forgetting to conjugate sein — it stays irregular: bin, bist, ist, sind, seid, sind.',
      ],
      examples: [
        { german: 'Ich bin nach Hause gegangen.', english: 'I went home.' },
        { german: 'Wir sind mit dem Zug gefahren.', english: 'We travelled by train.' },
        { german: 'Er ist früh aufgewacht.', english: 'He woke up early.' },
        { german: 'Bist du schon angekommen?', english: 'Have you already arrived?' },
      ],
      quiz: [
        {
          id: 'a1-perfekt-sein-q1',
          type: 'multiple_choice',
          prompt: 'Which auxiliary is correct? "Sie ___ nach Berlin geflogen."',
          options: ['hat', 'ist', 'war'],
          correctAnswer: 'ist',
          explanation: 'fliegen is a movement verb — it takes sein as the Perfekt auxiliary.',
        },
        {
          id: 'a1-perfekt-sein-q2',
          type: 'fill_blank',
          prompt: 'Wir ___ gestern ins Kino gegangen.',
          correctAnswer: 'sind',
          explanation: 'gehen takes sein in Perfekt; wir form is sind.',
        },
        { id: 'a1-pfs-q3', type: 'multiple_choice', prompt: 'Choose: Ich ___ nach Berlin gefahren.', options: ['bin', 'habe', 'war'], correctAnswer: 'bin', explanation: 'fahren is movement from one place to another, so it takes sein.' },
        { id: 'a1-pfs-q4', type: 'multiple_choice', prompt: 'Which verb takes sein in the Perfekt?', options: ['kommen', 'kaufen', 'lesen'], correctAnswer: 'kommen', explanation: 'kommen is movement. kaufen and lesen take haben.' },
        { id: 'a1-pfs-q5', type: 'multiple_choice', prompt: 'What kind of verbs take sein?', options: ['Movement and change of state', 'All irregular verbs', 'Verbs with a direct object'], correctAnswer: 'Movement and change of state', explanation: 'gehen, fahren, kommen (movement); aufstehen, einschlafen, werden (change of state).' },
        { id: 'a1-pfs-q6', type: 'multiple_choice', prompt: 'Choose: Er ___ um sechs Uhr aufgestanden.', options: ['ist', 'hat', 'war'], correctAnswer: 'ist', explanation: 'aufstehen is a change of state, so sein — even though nobody travels anywhere.' },
        { id: 'a1-pfs-q7', type: 'multiple_choice', prompt: 'Which three verbs take sein but are neither movement nor change of state?', options: ['sein, bleiben, passieren', 'haben, machen, sagen', 'gehen, kommen, fahren'], correctAnswer: 'sein, bleiben, passieren', explanation: 'These three are simply memorised: ist gewesen, ist geblieben, ist passiert.' },
        { id: 'a1-pfs-q8', type: 'multiple_choice', prompt: 'Choose: ___ du gut geschlafen?', options: ['Hast', 'Bist', 'Warst'], correctAnswer: 'Hast', explanation: 'schlafen takes haben — a state, not a movement. A common trap.' },
        { id: 'a1-pfs-q9', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich habe nach Hause gegangen.', 'Ich bin nach Hause gegangen.', 'Ich bin nach Hause gegeht.'], correctAnswer: 'Ich bin nach Hause gegangen.', explanation: 'gehen takes sein, and its participle is irregular: gegangen.' },
        { id: 'a1-pfs-q10', type: 'fill_blank', prompt: 'Complete: Sie ___ (sein) letzte Woche nach Wien geflogen.', correctAnswer: 'ist', explanation: 'fliegen is movement: ist geflogen.' },
        { id: 'a1-pfs-q11', type: 'fill_blank', prompt: 'Complete the participle: Ich bin um sieben Uhr ___ (aufstehen).', correctAnswer: 'aufgestanden', explanation: 'Separable verb: prefix + ge- + stem.' },
        { id: 'a1-pfs-q12', type: 'fill_blank', prompt: 'Complete: Wir ___ (sein) zu Hause geblieben.', correctAnswer: 'sind', explanation: 'bleiben is one of the three memorised sein verbs.' },
        { id: 'a1-pfs-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gefahren', 'Ich', 'nach Köln', 'bin'], correctAnswer: ['Ich', 'bin', 'nach Köln', 'gefahren'], explanation: 'Auxiliary second, participle last.' },
        { id: 'a1-pfs-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['du', 'gekommen', 'Wann', 'bist'], correctAnswer: ['Wann', 'bist', 'du', 'gekommen'], explanation: 'Question word, auxiliary, subject, participle.' },
      ],
      lesson: {
        overview:
          'A minority of German verbs build the Perfekt with sein instead of haben. The group is small and predictable: verbs of movement from A to B, verbs describing a change of state, and three that simply have to be memorised. Everything else takes haben.',
        coreRule:
          'sein (conjugated, position 2) + … + Partizip II (very end), for movement, change of state, and sein/bleiben/passieren.',
        detail: [
          'Movement from one place to another: gehen, kommen, fahren, fliegen, laufen, reisen. Ich bin nach Berlin gefahren.',
          'Change of state — something becomes different: aufstehen, einschlafen, aufwachen, werden, sterben, wachsen. Er ist um sechs aufgestanden.',
          'Three exceptions with no logic: sein (ist gewesen), bleiben (ist geblieben), passieren (ist passiert). bleiben is the odd one — nothing moves and nothing changes.',
          'The test is whether the subject travels or transforms. schlafen is a state, not a change, so it takes haben: Ich habe gut geschlafen.',
          'Many sein verbs are irregular, so the participle changes too: gehen → gegangen, kommen → gekommen, fahren → gefahren, fliegen → geflogen.',
          'Separable movement verbs put ge- in the middle and still take sein: aufstehen → ist aufgestanden, ankommen → ist angekommen.',
          'The structure is identical to the haben Perfekt — only the helper changes. The bracket rule is exactly the same.',
        ],
        patterns: [
          'Movement: Ich bin nach Hause gegangen. · Wir sind nach Wien geflogen.',
          'Change of state: Er ist früh aufgestanden. · Das Kind ist eingeschlafen.',
          'Memorised three: Ich bin krank gewesen. · Wir sind zu Hause geblieben. · Was ist passiert?',
          'Question: Wann bist du gekommen? · Bist du gut angekommen?',
        ],
        tips: [
          'Ask: did the subject go somewhere, or become something different? If yes, use sein.',
          'Learn every new verb with its auxiliary attached — ist gefahren, hat gearbeitet — so the choice never has to be made twice.',
          'Memorise sein, bleiben and passieren as a set of three. They are the only ones that resist the rule.',
        ],
        comparisons: [
          { concept: 'sein vs. haben as auxiliary', explanation: 'Movement and change of state take sein; everything else takes haben. Ich bin gefahren, but Ich habe gearbeitet.' },
          { concept: 'schlafen vs. einschlafen', explanation: 'schlafen is a state and takes haben (hat geschlafen); einschlafen is the moment of change and takes sein (ist eingeschlafen).' },
          { concept: 'Ich bin gewesen vs. Ich war', explanation: 'Both exist, but speech overwhelmingly prefers Ich war. The Perfekt of sein is rare in conversation.' },
        ],
        summary: [
          'sein for movement A → B and for change of state.',
          'Plus three to memorise: sein, bleiben, passieren.',
          'Everything else takes haben.',
          'Structure is unchanged: helper second, participle last.',
        ],
        mistakes: [
          { wrong: 'Ich habe nach Hause gegangen.', why: 'gehen is movement, so it takes sein.', right: 'Ich bin nach Hause gegangen.' },
          { wrong: 'Ich bin gut geschlafen.', why: 'schlafen is a state, not a change of state.', right: 'Ich habe gut geschlafen.' },
          { wrong: 'Wir haben zu Hause geblieben.', why: 'bleiben is one of the three sein exceptions.', right: 'Wir sind zu Hause geblieben.' },
          { wrong: 'Er ist um sechs Uhr aufstehen.', why: 'The participle is needed, not the infinitive.', right: 'Er ist um sechs Uhr aufgestanden.' },
        ],
        checks: [
          { question: 'Which two categories take sein?', answer: 'Movement from A to B, and change of state.', explanation: 'gehen/fahren; aufstehen/einschlafen.' },
          { question: 'Name the three memorised sein verbs.', answer: 'sein, bleiben, passieren', explanation: 'ist gewesen, ist geblieben, ist passiert.' },
          { question: 'Does schlafen take sein or haben?', answer: 'haben', explanation: 'It is a state; only einschlafen is the change.' },
          { question: 'What is the participle of aufstehen?', answer: 'aufgestanden', explanation: 'Separable: prefix + ge- + stem.' },
        ],
        recap: [
          { front: 'gehen', back: 'ist gegangen (movement)' },
          { front: 'fahren', back: 'ist gefahren (movement)' },
          { front: 'aufstehen', back: 'ist aufgestanden (change of state)' },
          { front: 'einschlafen', back: 'ist eingeschlafen (change of state)' },
          { front: 'bleiben', back: 'ist geblieben (memorise)' },
          { front: 'schlafen', back: 'hat geschlafen — a state, so haben' },
          { front: 'The test', back: 'Did the subject travel or transform?' },
        ],
        choices: [
          { question: 'Ich ___ nach Berlin gefahren.', options: ['bin', 'habe', 'war'], correctIndex: 0, explanation: 'Movement takes sein.' },
          { question: '___ du gut geschlafen?', options: ['Hast', 'Bist', 'Warst'], correctIndex: 0, explanation: 'schlafen is a state: haben.' },
          { question: 'Er ___ um sechs Uhr aufgestanden.', options: ['ist', 'hat', 'war'], correctIndex: 0, explanation: 'Change of state: sein.' },
        ],
        blanks: [
          { sentence: 'Sie ___ letzte Woche nach Wien geflogen.', answer: 'ist', explanation: 'fliegen is movement.' },
          { sentence: 'Ich bin um sieben Uhr ___ (aufstehen).', answer: 'aufgestanden', explanation: 'Separable participle.' },
          { sentence: 'Wir ___ zu Hause geblieben.', answer: 'sind', explanation: 'bleiben takes sein.' },
        ],
        builds: [
          { prompt: 'Build: I / went / home', correctAnswer: 'Ich bin nach Hause gegangen.', explanation: 'Movement: sein, irregular participle.' },
          { prompt: 'Build: when / did you (du) / come', correctAnswer: 'Wann bist du gekommen?', explanation: 'Question word, auxiliary, subject, participle.' },
          { prompt: 'Build: we / stayed / at home', correctAnswer: 'Wir sind zu Hause geblieben.', explanation: 'bleiben is one of the memorised three.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-partizip-regular',
      level: 'A1',
      category: 'Talking About the Past',
      title: 'Regular Past Participles (Partizip II)',
      summary: 'Regular verbs form the past participle with ge- + stem + -(e)t.',
      explanation:
        'For regular (weak) verbs: remove -en from the infinitive to get the stem, add ge- at the front and -(e)t at the end. machen → gemacht, arbeiten → gearbeitet (extra -e before -t when stem ends in -t/-d). Verbs with inseparable prefixes (be-, er-, ver-, ge-, ent-, emp-, miss-, zer-) skip the ge-: besuchen → besucht.',
      whyItMatters: 'You need to form past participles correctly to use Perfekt, which is the everyday spoken past tense.',
      quickTip: 'Regular pattern: ge + [stem] + t. If the stem ends in -t or -d, add -et instead of -t.',
      commonMistakes: [
        'Adding ge- to verbs with inseparable prefixes: "gebesucht" → should be "besucht."',
        'Forgetting the -et form for stems ending in -t/-d: "arbeitet" → "gearbeitet" not "gearbeitt."',
        'Confusing regular -t participles with irregular -en participles.',
      ],
      examples: [
        { german: 'machen → gemacht', english: 'to do/make → done/made' },
        { german: 'kaufen → gekauft', english: 'to buy → bought' },
        { german: 'arbeiten → gearbeitet', english: 'to work → worked' },
        { german: 'besuchen → besucht (no ge-!)', english: 'to visit → visited' },
      ],
      quiz: [
        {
          id: 'a1-partizip-regular-q1',
          type: 'multiple_choice',
          prompt: 'What is the Partizip II of "kaufen"?',
          options: ['kauft', 'gekaufen', 'gekauft'],
          correctAnswer: 'gekauft',
          explanation: 'Regular pattern: ge + kauf + t = gekauft.',
        },
        {
          id: 'a1-partizip-regular-q2',
          type: 'fill_blank',
          prompt: 'Er hat das Museum ___. (besuchen)',
          correctAnswer: 'besucht',
          explanation: 'besuchen has the inseparable prefix be-, so NO ge- is added: besucht.',
        },
        { id: 'a1-pr-q3', type: 'multiple_choice', prompt: 'What is the participle of machen?', options: ['gemacht', 'gemachen', 'machte'], correctAnswer: 'gemacht', explanation: 'Regular pattern: ge- + stem + -t.' },
        { id: 'a1-pr-q4', type: 'multiple_choice', prompt: 'What is the participle of arbeiten?', options: ['gearbeitet', 'gearbeitt', 'gearbeit'], correctAnswer: 'gearbeitet', explanation: 'The stem ends in -t, so an -e is inserted before the ending.' },
        { id: 'a1-pr-q5', type: 'multiple_choice', prompt: 'Which verbs take NO ge-?', options: ['Those starting be-, ver-, er-, ent- and those ending -ieren', 'Only separable verbs', 'Only irregular verbs'], correctAnswer: 'Those starting be-, ver-, er-, ent- and those ending -ieren', explanation: 'bezahlt, verkauft, erklärt, telefoniert — none of them take ge-.' },
        { id: 'a1-pr-q6', type: 'multiple_choice', prompt: 'What is the participle of telefonieren?', options: ['telefoniert', 'getelefoniert', 'telefonierte'], correctAnswer: 'telefoniert', explanation: 'Verbs ending in -ieren never take ge-.' },
        { id: 'a1-pr-q7', type: 'multiple_choice', prompt: 'What is the participle of einkaufen?', options: ['eingekauft', 'geeinkauft', 'einkauft'], correctAnswer: 'eingekauft', explanation: 'Separable verbs put ge- between the prefix and the stem.' },
        { id: 'a1-pr-q8', type: 'multiple_choice', prompt: 'How do you recognise a regular participle?', options: ['It ends in -t', 'It ends in -en', 'It starts with ge-'], correctAnswer: 'It ends in -t', explanation: 'Regular ones end in -t (gemacht); irregular ones end in -en (gegessen).' },
        { id: 'a1-pr-q9', type: 'fill_blank', prompt: 'Complete: Ich habe die Wohnung ___ (suchen).', correctAnswer: 'gesucht', explanation: 'ge- + such + -t.' },
        { id: 'a1-pr-q10', type: 'fill_blank', prompt: 'Complete: Wir haben lange ___ (warten).', correctAnswer: 'gewartet', explanation: '-t stem needs the extra -e.' },
        { id: 'a1-pr-q11', type: 'fill_blank', prompt: 'Complete: Sie hat alles ___ (bezahlen).', correctAnswer: 'bezahlt', explanation: 'be- takes no ge-.' },
        { id: 'a1-pr-q12', type: 'fill_blank', prompt: 'Complete: Ich habe im Supermarkt ___ (einkaufen).', correctAnswer: 'eingekauft', explanation: 'ge- in the middle.' },
        { id: 'a1-pr-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gemacht', 'Ich', 'die Hausaufgaben', 'habe'], correctAnswer: ['Ich', 'habe', 'die Hausaufgaben', 'gemacht'], explanation: 'Auxiliary second, participle last.' },
        { id: 'a1-pr-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['gearbeitet', 'du', 'Hast', 'gestern'], correctAnswer: ['Hast', 'du', 'gestern', 'gearbeitet'], explanation: 'Auxiliary first, participle last.' },
      ],
      lesson: {
        overview:
          'The regular participle is a formula, not a list. Most German verbs follow it, so once you can build gemacht from machen you can build hundreds more. What has to be learned separately is the small set of verbs that skip the ge-.',
        coreRule:
          'ge- + stem + -t. machen → gemacht · lernen → gelernt · kaufen → gekauft.',
        detail: [
          'The stem is the infinitive minus -en: machen → mach-, kaufen → kauf-.',
          'If the stem ends in -t or -d, an -e is inserted so the ending can be pronounced: arbeiten → gearbeitet, warten → gewartet, reden → geredet.',
          'Verbs beginning with an inseparable prefix take NO ge-: be-, ver-, er-, ent-, ge-, emp-, miss-. bezahlen → bezahlt, verkaufen → verkauft, erklären → erklärt.',
          'Verbs ending in -ieren also take no ge-: telefonieren → telefoniert, studieren → studiert, funktionieren → funktioniert.',
          'Separable verbs slot the ge- between prefix and stem: einkaufen → eingekauft, aufmachen → aufgemacht.',
          'The -t ending is the mark of a regular participle. Irregular ones end in -en, which makes the two families easy to tell apart on sight.',
          'The participle always goes to the very end of the sentence, with the auxiliary in position 2.',
        ],
        patterns: [
          'Standard: machen → gemacht · lernen → gelernt · spielen → gespielt',
          '-t/-d stem: arbeiten → gearbeitet · warten → gewartet',
          'Inseparable: bezahlen → bezahlt · verkaufen → verkauft',
          '-ieren: telefonieren → telefoniert · studiert',
          'Separable: einkaufen → eingekauft · aufmachen → aufgemacht',
        ],
        tips: [
          'Say the formula aloud when you meet a new regular verb: ge- plus stem plus -t. It takes one second and it sticks.',
          'Before adding ge-, check the front of the verb. If it starts be-, ver-, er-, ent- or ends -ieren, leave it off.',
          'If the stem ends in -t, expect the extra -e and you will never write gearbeitt.',
        ],
        comparisons: [
          { concept: 'Regular vs. irregular participles', explanation: 'Regular ends in -t (gemacht); irregular ends in -en and often changes the vowel (gegessen).' },
          { concept: 'gekauft vs. verkauft', explanation: 'Same verb family, different prefix. kaufen takes ge-, verkaufen does not.' },
          { concept: 'gemacht vs. gearbeitet', explanation: 'Both regular. The second inserts an -e because its stem ends in -t.' },
        ],
        summary: [
          'ge- + stem + -t.',
          '-t/-d stems insert an extra -e.',
          'No ge- after be-, ver-, er-, ent- or before -ieren.',
          'Separable verbs put ge- in the middle.',
        ],
        mistakes: [
          { wrong: 'Ich habe getelefoniert.', why: 'Verbs ending in -ieren take no ge-.', right: 'Ich habe telefoniert.' },
          { wrong: 'Ich habe gearbeitt.', why: 'The -t stem needs an -e before the ending.', right: 'Ich habe gearbeitet.' },
          { wrong: 'Ich habe gebezahlt.', why: 'be- verbs take no ge-.', right: 'Ich habe bezahlt.' },
          { wrong: 'Ich habe geeinkauft.', why: 'The ge- belongs between prefix and stem.', right: 'Ich habe eingekauft.' },
        ],
        checks: [
          { question: 'What is the formula?', answer: 'ge- + stem + -t.', explanation: 'machen → gemacht.' },
          { question: 'Which two groups take no ge-?', answer: 'be-/ver-/er-/ent- verbs and -ieren verbs.', explanation: 'bezahlt, telefoniert.' },
          { question: 'Why is it gearbeitet and not gearbeitt?', answer: 'The stem ends in -t, so an -e is inserted.', explanation: 'Otherwise it is unpronounceable.' },
          { question: 'How do you spot a regular participle?', answer: 'It ends in -t.', explanation: 'Irregular ones end in -en.' },
        ],
        recap: [
          { front: 'Formula', back: 'ge- + stem + -t' },
          { front: 'machen', back: 'gemacht' },
          { front: 'arbeiten', back: 'gearbeitet — extra -e' },
          { front: 'bezahlen', back: 'bezahlt — no ge-' },
          { front: 'telefonieren', back: 'telefoniert — no ge-' },
          { front: 'einkaufen', back: 'eingekauft — ge- in the middle' },
          { front: 'Ending -t means', back: 'regular participle' },
        ],
        choices: [
          { question: 'What is the participle of machen?', options: ['gemacht', 'gemachen', 'machte'], correctIndex: 0, explanation: 'ge- + stem + -t.' },
          { question: 'What is the participle of telefonieren?', options: ['telefoniert', 'getelefoniert', 'telefonierte'], correctIndex: 0, explanation: '-ieren takes no ge-.' },
          { question: 'What is the participle of einkaufen?', options: ['eingekauft', 'geeinkauft', 'einkauft'], correctIndex: 0, explanation: 'ge- in the middle.' },
        ],
        blanks: [
          { sentence: 'Ich habe die Wohnung ___ (suchen).', answer: 'gesucht', explanation: 'Regular formula.' },
          { sentence: 'Wir haben lange ___ (warten).', answer: 'gewartet', explanation: 'Extra -e.' },
          { sentence: 'Sie hat alles ___ (bezahlen).', answer: 'bezahlt', explanation: 'No ge- after be-.' },
        ],
        builds: [
          { prompt: 'Build: I / did / the homework', correctAnswer: 'Ich habe die Hausaufgaben gemacht.', explanation: 'Participle last.' },
          { prompt: 'Build: did you (du) / work / yesterday', correctAnswer: 'Hast du gestern gearbeitet?', explanation: 'Auxiliary first.' },
          { prompt: 'Build: I / phoned / yesterday', correctAnswer: 'Ich habe gestern telefoniert.', explanation: 'No ge- on -ieren verbs.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-partizip-irregular',
      level: 'A1',
      category: 'Talking About the Past',
      title: 'Irregular Past Participles',
      summary: 'Irregular (strong) verbs form the past participle with ge- + changed stem + -en.',
      explanation:
        'Strong verbs change their stem vowel and end in -en rather than -t: sehen → gesehen, schreiben → geschrieben, trinken → getrunken. The vowel change is often unpredictable and must be memorised. These verbs follow the same ge- rules — no ge- with inseparable prefixes.',
      whyItMatters: 'The most common and useful verbs in German are irregular. Knowing their participles unlocks natural storytelling about the past.',
      quickTip: 'Learn participles in a triple: infinitive → 3rd person present → Partizip II: sehen → sieht → gesehen.',
      commonMistakes: [
        'Applying the regular -t ending to irregular verbs: "getrunket" instead of "getrunken."',
        'Not changing the stem vowel when required.',
        'Forgetting to memorise these forms — there is no shortcut.',
      ],
      examples: [
        { german: 'sehen → gesehen', english: 'to see → seen' },
        { german: 'schreiben → geschrieben', english: 'to write → written' },
        { german: 'trinken → getrunken', english: 'to drink → drunk' },
        { german: 'fahren → gefahren', english: 'to drive/travel → driven' },
      ],
      quiz: [
        {
          id: 'a1-partizip-irregular-q1',
          type: 'multiple_choice',
          prompt: 'What is the Partizip II of "trinken"?',
          options: ['getrinkt', 'getrunken', 'trinkt'],
          correctAnswer: 'getrunken',
          explanation: 'trinken is irregular: ge + trunk + en = getrunken.',
        },
        {
          id: 'a1-partizip-irregular-q2',
          type: 'fill_blank',
          prompt: 'Ich habe den Brief ___. (schreiben)',
          correctAnswer: 'geschrieben',
          explanation: 'schreiben is irregular: geschrieben (stem vowel changes ei → ie).',
        },
        { id: 'a1-pi-q3', type: 'multiple_choice', prompt: 'What is the participle of essen?', options: ['gegessen', 'geesst', 'geessen'], correctAnswer: 'gegessen', explanation: 'Irregular: ge- + changed stem + -en. essen doubles up oddly and simply has to be learned.' },
        { id: 'a1-pi-q4', type: 'multiple_choice', prompt: 'How do you recognise an irregular participle?', options: ['It ends in -en', 'It ends in -t', 'It has no ge-'], correctAnswer: 'It ends in -en', explanation: 'Regular ones end in -t (gemacht), irregular ones in -en (gelesen).' },
        { id: 'a1-pi-q5', type: 'multiple_choice', prompt: 'What is the participle of gehen?', options: ['gegangen', 'gegeht', 'gegehen'], correctAnswer: 'gegangen', explanation: 'The vowel changes and it takes sein: Ich bin gegangen.' },
        { id: 'a1-pi-q6', type: 'multiple_choice', prompt: 'Which participle takes sein rather than haben?', options: ['gefahren', 'gelesen', 'gegessen'], correctAnswer: 'gefahren', explanation: 'fahren is movement, so ich bin gefahren. The other two take haben.' },
        { id: 'a1-pi-q7', type: 'multiple_choice', prompt: 'What is the participle of trinken?', options: ['getrunken', 'getrinkt', 'getrunkt'], correctAnswer: 'getrunken', explanation: 'The i becomes u: trinken → getrunken. Same pattern as finden → gefunden.' },
        { id: 'a1-pi-q8', type: 'multiple_choice', prompt: 'What is the participle of verstehen?', options: ['verstanden', 'geverstanden', 'verstehen'], correctAnswer: 'verstanden', explanation: 'Irregular AND inseparable, so the vowel changes and there is no ge-.' },
        { id: 'a1-pi-q9', type: 'fill_blank', prompt: 'Complete: Ich habe das Buch ___ (lesen).', correctAnswer: 'gelesen', explanation: 'Irregular, ends in -en.' },
        { id: 'a1-pi-q10', type: 'fill_blank', prompt: 'Complete: Wir haben Wasser ___ (trinken).', correctAnswer: 'getrunken', explanation: 'i → u.' },
        { id: 'a1-pi-q11', type: 'fill_blank', prompt: 'Complete: Er ist nach Hause ___ (gehen).', correctAnswer: 'gegangen', explanation: 'Movement verb, so ist + gegangen.' },
        { id: 'a1-pi-q12', type: 'fill_blank', prompt: 'Complete: Ich habe dich nicht ___ (verstehen).', correctAnswer: 'verstanden', explanation: 'No ge- after ver-.' },
        { id: 'a1-pi-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gelesen', 'Ich', 'das Buch', 'habe'], correctAnswer: ['Ich', 'habe', 'das Buch', 'gelesen'], explanation: 'Auxiliary second, participle last.' },
        { id: 'a1-pi-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gefahren', 'Wir', 'nach Köln', 'sind'], correctAnswer: ['Wir', 'sind', 'nach Köln', 'gefahren'], explanation: 'Movement verb takes sein.' },
      ],
      lesson: {
        overview:
          'Irregular participles cannot be derived — they have to be learned. The good news is that the group is finite, it contains the most common verbs in the language, and it follows visible patterns often enough that learning them in families is far faster than one at a time.',
        coreRule:
          'ge- + (usually changed) stem + -en. lesen → gelesen · trinken → getrunken · gehen → gegangen.',
        detail: [
          'The giveaway is the ending: irregular participles end in -en, regular ones in -t.',
          'The stem vowel usually changes, and the changes come in families: trinken → getrunken, finden → gefunden, singen → gesungen all share i → u.',
          'Another family: schreiben → geschrieben, bleiben → geblieben, steigen → gestiegen, all with ei → ie.',
          'A few change nothing at all: lesen → gelesen, sehen → gesehen, geben → gegeben. Those are the easy ones.',
          'Prefix rules still apply. verstehen → verstanden (no ge-), aufstehen → aufgestanden (ge- in the middle).',
          'Many irregular verbs are movement verbs and therefore take sein: gegangen, gefahren, gekommen, geflogen. Learn the auxiliary with the participle: ist gegangen, hat gelesen.',
          'The most frequent verbs in German are irregular. That is not bad luck — frequent verbs resist regularisation, which is why the effort pays back immediately.',
        ],
        patterns: [
          'No change: lesen → gelesen · sehen → gesehen · geben → gegeben',
          'i → u: trinken → getrunken · finden → gefunden · singen → gesungen',
          'ei → ie: schreiben → geschrieben · bleiben → geblieben',
          'Own path: essen → gegessen · gehen → gegangen · nehmen → genommen',
          'With sein: ist gegangen · ist gefahren · ist gekommen',
        ],
        tips: [
          'Learn each one as a three-part phrase: essen – hat gegessen. The auxiliary comes free that way.',
          'Group them by vowel change rather than alphabetically. Families are much easier to hold than a list.',
          'Start with the twenty most common verbs. They cover most of what you will actually say at A1.',
        ],
        comparisons: [
          { concept: 'Irregular vs. regular', explanation: 'Irregular ends in -en and often changes the vowel; regular ends in -t and never changes it.' },
          { concept: 'gelesen vs. getrunken', explanation: 'Both irregular, but only the second changes its vowel. Not every irregular verb changes.' },
          { concept: 'hat gelesen vs. ist gegangen', explanation: 'The auxiliary is part of the verb’s identity. Movement verbs take sein.' },
        ],
        summary: [
          'ge- + changed stem + -en.',
          'The -en ending marks an irregular participle.',
          'Learn them in vowel families: i→u, ei→ie.',
          'Store the auxiliary with the participle.',
        ],
        mistakes: [
          { wrong: 'Ich habe das Buch gelest.', why: 'lesen is irregular and ends in -en.', right: 'Ich habe das Buch gelesen.' },
          { wrong: 'Ich habe Wasser getrinkt.', why: 'The vowel changes: i → u.', right: 'Ich habe Wasser getrunken.' },
          { wrong: 'Ich habe nach Hause gegangen.', why: 'gehen is movement and takes sein.', right: 'Ich bin nach Hause gegangen.' },
          { wrong: 'Ich habe dich geverstanden.', why: 'ver- verbs take no ge-.', right: 'Ich habe dich verstanden.' },
        ],
        checks: [
          { question: 'How do irregular participles end?', answer: 'In -en.', explanation: 'Regular ones end in -t.' },
          { question: 'What is the participle of trinken?', answer: 'getrunken', explanation: 'i → u, like finden → gefunden.' },
          { question: 'Which auxiliary does gehen take?', answer: 'sein — ich bin gegangen.', explanation: 'It is a movement verb.' },
          { question: 'What is the participle of verstehen?', answer: 'verstanden', explanation: 'Irregular and no ge-.' },
        ],
        recap: [
          { front: 'Ending -en means', back: 'irregular participle' },
          { front: 'lesen', back: 'hat gelesen — no vowel change' },
          { front: 'trinken', back: 'hat getrunken — i → u' },
          { front: 'schreiben', back: 'hat geschrieben — ei → ie' },
          { front: 'gehen', back: 'IST gegangen — movement' },
          { front: 'essen', back: 'hat gegessen' },
          { front: 'verstehen', back: 'hat verstanden — no ge-' },
        ],
        choices: [
          { question: 'What is the participle of essen?', options: ['gegessen', 'geesst', 'geessen'], correctIndex: 0, explanation: 'Irregular, learn as a whole.' },
          { question: 'Which takes sein?', options: ['gefahren', 'gelesen', 'gegessen'], correctIndex: 0, explanation: 'Movement verb.' },
          { question: 'What is the participle of trinken?', options: ['getrunken', 'getrinkt', 'getrunkt'], correctIndex: 0, explanation: 'i → u.' },
        ],
        blanks: [
          { sentence: 'Ich habe das Buch ___ (lesen).', answer: 'gelesen', explanation: 'No vowel change.' },
          { sentence: 'Wir haben Wasser ___ (trinken).', answer: 'getrunken', explanation: 'i → u.' },
          { sentence: 'Er ist nach Hause ___ (gehen).', answer: 'gegangen', explanation: 'Movement, takes sein.' },
        ],
        builds: [
          { prompt: 'Build: I / read / the book', correctAnswer: 'Ich habe das Buch gelesen.', explanation: 'Participle last.' },
          { prompt: 'Build: we / drove / to Cologne', correctAnswer: 'Wir sind nach Köln gefahren.', explanation: 'Movement takes sein.' },
          { prompt: 'Build: I / did not understand / you (dich)', correctAnswer: 'Ich habe dich nicht verstanden.', explanation: 'No ge- after ver-.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-word-order-tmp',
      level: 'A1',
      category: 'Sentence Structure',
      title: 'Time–Manner–Place Word Order',
      summary: 'When adding adverbials, put Time before Manner before Place.',
      explanation:
        'When a German sentence contains multiple adverbials, they follow the sequence: Time (when?) → Manner (how?) → Place (where?). Ich fahre heute mit dem Bus in die Stadt. You do not have to include all three, but when you do, this is the natural order.',
      whyItMatters: 'Getting adverbial order right immediately makes your sentences sound more natural and professional.',
      quickTip: 'Remember TMP: Time – Manner – Place. Think "when, how, where" in that order.',
      commonMistakes: [
        'Putting Place before Time: "Ich fahre in die Stadt heute" sounds unnatural.',
        'Treating TMP as a strict rule when style or emphasis can override it.',
        'Forgetting that the conjugated verb must still be in position 2 before the adverbials.',
      ],
      examples: [
        { german: 'Ich fahre heute mit dem Bus in die Stadt.', english: 'I am going to town today by bus.' },
        { german: 'Sie geht morgen zu Fuß zur Arbeit.', english: 'She walks to work tomorrow.' },
        { german: 'Er kommt um 8 Uhr mit dem Taxi an.', english: 'He arrives by taxi at 8 o\'clock.' },
        { german: 'Wir essen heute Abend zusammen im Restaurant.', english: 'We are eating together at the restaurant tonight.' },
      ],
      quiz: [
        {
          id: 'a1-word-order-tmp-q1',
          type: 'sentence_order',
          prompt: 'Order the adverbials correctly after the verb.',
          tokens: ['Ich', 'fahre', 'in die Stadt', 'heute', 'mit dem Bus'],
          correctAnswer: ['Ich', 'fahre', 'heute', 'mit dem Bus', 'in die Stadt'],
          explanation: 'Time (heute) → Manner (mit dem Bus) → Place (in die Stadt).',
        },
        {
          id: 'a1-word-order-tmp-q2',
          type: 'multiple_choice',
          prompt: 'Which order is correct?',
          options: [
            'Er fährt morgen schnell nach Berlin.',
            'Er fährt nach Berlin morgen schnell.',
            'Er fährt schnell morgen nach Berlin.',
          ],
          correctAnswer: 'Er fährt morgen schnell nach Berlin.',
          explanation: 'Time (morgen) before Manner (schnell) before Place (nach Berlin).',
        },
        { id: 'a1-tmp-q3', type: 'multiple_choice', prompt: 'What does TeKaMoLo stand for?', options: ['temporal, kausal, modal, lokal', 'Text, Kasus, Modus, Logik', 'Thema, Kasus, Modalverb, Lokal'], correctAnswer: 'temporal, kausal, modal, lokal', explanation: 'When, why, how, where — the usual order of the middle field.' },
        { id: 'a1-tmp-q4', type: 'multiple_choice', prompt: 'Which order is correct?', options: ['Ich fahre heute mit dem Bus zur Arbeit.', 'Ich fahre zur Arbeit heute mit dem Bus.', 'Ich fahre mit dem Bus heute zur Arbeit.'], correctAnswer: 'Ich fahre heute mit dem Bus zur Arbeit.', explanation: 'Time, then manner, then place.' },
        { id: 'a1-tmp-q5', type: 'multiple_choice', prompt: 'Where does the place normally go?', options: ['Last, just before any verb part', 'First', 'Right after the verb'], correctAnswer: 'Last, just before any verb part', explanation: 'Place closes the middle field: … nach Berlin, … zur Arbeit.' },
        { id: 'a1-tmp-q6', type: 'multiple_choice', prompt: 'Is TeKaMoLo a strict rule?', options: ['No — it is the neutral order, and fronting changes emphasis', 'Yes, always', 'It only applies to questions'], correctAnswer: 'No — it is the neutral order, and fronting changes emphasis', explanation: 'Moving one element to position 1 emphasises it: Nach Berlin fahre ich morgen.' },
        { id: 'a1-tmp-q7', type: 'multiple_choice', prompt: 'Where do pronoun objects go?', options: ['Early, before the time expression', 'At the end', 'They follow TeKaMoLo'], correctAnswer: 'Early, before the time expression', explanation: 'Ich habe es gestern gekauft — pronouns push to the front of the middle field.' },
        { id: 'a1-tmp-q8', type: 'multiple_choice', prompt: 'Choose: Ich gehe ___ ___ ___.', options: ['heute zu Fuß ins Büro', 'ins Büro heute zu Fuß', 'zu Fuß ins Büro heute'], correctAnswer: 'heute zu Fuß ins Büro', explanation: 'Time, manner, place.' },
        { id: 'a1-tmp-q9', type: 'multiple_choice', prompt: 'Where does a kausal element like "wegen des Wetters" sit?', options: ['After the time, before the manner', 'At the very end', 'First always'], correctAnswer: 'After the time, before the manner', explanation: 'The Ka of TeKaMoLo sits between temporal and modal.' },
        { id: 'a1-tmp-q10', type: 'fill_blank', prompt: 'Reorder: Ich fahre (nach Köln / morgen / mit dem Zug). Give the middle field in order.', correctAnswer: 'morgen mit dem Zug nach Köln', explanation: 'Time, manner, place.' },
        { id: 'a1-tmp-q11', type: 'fill_blank', prompt: 'Reorder: Wir gehen (ins Kino / heute Abend). Give the middle field in order.', correctAnswer: 'heute Abend ins Kino', explanation: 'Time before place.' },
        { id: 'a1-tmp-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['nach Berlin', 'Er', 'morgen', 'fährt', 'schnell'], correctAnswer: ['Er', 'fährt', 'morgen', 'schnell', 'nach Berlin'], explanation: 'Time, manner, place.' },
        { id: 'a1-tmp-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['zur Arbeit', 'mit dem Bus', 'Ich', 'heute', 'fahre'], correctAnswer: ['Ich', 'fahre', 'heute', 'mit dem Bus', 'zur Arbeit'], explanation: 'TeKaMoLo in action.' },
        { id: 'a1-tmp-q14', type: 'multiple_choice', prompt: 'What is the practical benefit of knowing TeKaMoLo?', options: ['Longer sentences stop sounding jumbled', 'It is required by grammar rules', 'It changes the meaning'], correctAnswer: 'Longer sentences stop sounding jumbled', explanation: 'It is a default that makes you sound natural, not a rule you can break.' },
      ],
      lesson: {
        overview:
          'Once a sentence has more than one piece of extra information, they need an order. German has a strong default — time, cause, manner, place — usually remembered as TeKaMoLo. It is not a hard rule, but following it is the difference between a sentence that sounds German and one that sounds assembled.',
        coreRule:
          'Middle field order: temporal (when) → kausal (why) → modal (how) → lokal (where).',
        detail: [
          'Ich fahre morgen wegen einer Besprechung mit dem Zug nach Köln — all four in order.',
          'Most A1 sentences only use two of them, and the pair that comes up constantly is time before place: Ich gehe heute ins Kino.',
          'Manner sits between them: Ich fahre heute mit dem Bus zur Arbeit.',
          'Place closes the middle field, just before any infinitive, participle or prefix.',
          'This is a default, not a law. Moving one element to position 1 emphasises it: Nach Berlin fahre ich morgen — Berlin is the point.',
          'Pronoun objects break the pattern by pushing to the front of the middle field: Ich habe es gestern gekauft, not Ich habe gestern es gekauft.',
          'English tends to put place before time (I am going to the cinema today); German reverses that, which is why translating word by word sounds wrong.',
        ],
        patterns: [
          'Time + place: Ich gehe heute ins Kino.',
          'Time + manner + place: Ich fahre heute mit dem Bus zur Arbeit.',
          'All four: Ich fahre morgen wegen der Arbeit mit dem Zug nach Köln.',
          'Fronted for emphasis: Nach Berlin fahre ich morgen.',
          'Pronoun first: Ich habe es gestern gekauft.',
        ],
        tips: [
          'Learn the pair first: time before place. It covers most sentences you will build at A1.',
          'If a sentence feels jumbled, check whether the place has drifted forward — that is usually the cause.',
          'Remember English does the opposite, so word-by-word translation will mislead you here.',
        ],
        comparisons: [
          { concept: 'German vs. English order', explanation: 'German: heute ins Kino. English: to the cinema today. The two are mirror images.' },
          { concept: 'Neutral order vs. emphasis', explanation: 'TeKaMoLo is the unmarked version; fronting an element highlights it.' },
          { concept: 'Pronouns vs. full phrases', explanation: 'Pronoun objects jump to the front of the middle field and ignore TeKaMoLo.' },
        ],
        summary: [
          'Time → cause → manner → place.',
          'Time before place is the pair that matters most.',
          'Place closes the middle field.',
          'It is a default; fronting changes emphasis.',
        ],
        mistakes: [
          { wrong: 'Ich gehe ins Kino heute.', why: 'Time comes before place in German.', right: 'Ich gehe heute ins Kino.' },
          { wrong: 'Ich fahre mit dem Bus heute zur Arbeit.', why: 'Time comes before manner.', right: 'Ich fahre heute mit dem Bus zur Arbeit.' },
          { wrong: 'Ich habe gestern es gekauft.', why: 'Pronoun objects come first in the middle field.', right: 'Ich habe es gestern gekauft.' },
          { wrong: 'Er fährt nach Berlin morgen schnell.', why: 'Place belongs at the end.', right: 'Er fährt morgen schnell nach Berlin.' },
        ],
        checks: [
          { question: 'What does TeKaMoLo stand for?', answer: 'temporal, kausal, modal, lokal.', explanation: 'When, why, how, where.' },
          { question: 'Which pair matters most at A1?', answer: 'Time before place.', explanation: 'Ich gehe heute ins Kino.' },
          { question: 'Where do pronoun objects go?', answer: 'At the front of the middle field.', explanation: 'Ich habe es gestern gekauft.' },
          { question: 'Is TeKaMoLo a strict rule?', answer: 'No — it is the neutral order.', explanation: 'Fronting changes emphasis.' },
        ],
        recap: [
          { front: 'Te', back: 'temporal — when' },
          { front: 'Ka', back: 'kausal — why' },
          { front: 'Mo', back: 'modal — how' },
          { front: 'Lo', back: 'lokal — where' },
          { front: 'The key pair', back: 'time BEFORE place' },
          { front: 'English does', back: 'the opposite — place before time' },
          { front: 'Pronoun objects', back: 'jump to the front' },
        ],
        choices: [
          { question: 'Which order is correct?', options: ['Ich fahre heute mit dem Bus zur Arbeit.', 'Ich fahre zur Arbeit heute mit dem Bus.', 'Ich fahre mit dem Bus heute zur Arbeit.'], correctIndex: 0, explanation: 'Time, manner, place.' },
          { question: 'Where does the place go?', options: ['Last in the middle field', 'First', 'After the verb'], correctIndex: 0, explanation: 'It closes the middle field.' },
          { question: 'Where do pronoun objects go?', options: ['Early, before the time', 'At the end', 'They follow TeKaMoLo'], correctIndex: 0, explanation: 'They jump forward.' },
        ],
        blanks: [
          { sentence: 'Middle field for: nach Köln / morgen / mit dem Zug', answer: 'morgen mit dem Zug nach Köln', explanation: 'Time, manner, place.' },
          { sentence: 'Middle field for: ins Kino / heute Abend', answer: 'heute Abend ins Kino', explanation: 'Time before place.' },
          { sentence: 'Ich gehe ___ ins Büro. (today, on foot)', answer: 'heute zu Fuß', explanation: 'Time then manner.' },
        ],
        builds: [
          { prompt: 'Build: I / am going / to the cinema / today', correctAnswer: 'Ich gehe heute ins Kino.', explanation: 'Time before place.' },
          { prompt: 'Build: he / drives / to Berlin / quickly / tomorrow', correctAnswer: 'Er fährt morgen schnell nach Berlin.', explanation: 'Time, manner, place.' },
          { prompt: 'Build: I / travel / to work / by bus / today', correctAnswer: 'Ich fahre heute mit dem Bus zur Arbeit.', explanation: 'TeKaMoLo.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-inversion',
      level: 'A1',
      category: 'Sentence Structure',
      title: 'Inversion — Fronting Elements for Emphasis',
      summary: 'Any element can move to position 1 for emphasis; the verb stays in position 2.',
      explanation:
        'German speakers regularly move time expressions, objects, or adverbs to the very front of the sentence to shift the emphasis or contrast. Whenever something other than the subject is in position 1, the subject and verb swap — verb stays fixed in position 2, subject shifts to position 3.',
      whyItMatters: 'Inversion is what lets you say "Yesterday I was sick" and sound natural — it is used in every real German conversation.',
      quickTip: 'Check every sentence: if position 1 is not the subject, the verb must still be second.',
      commonMistakes: [
        'Failing to invert after a fronted time or place expression.',
        'Inverting inside a subordinate clause — inversion only applies to main clauses.',
        'Thinking inversion changes meaning — it usually only changes emphasis.',
      ],
      examples: [
        { german: 'Gestern war ich krank.', english: 'Yesterday I was ill. (time fronted)' },
        { german: 'Das Buch habe ich schon gelesen.', english: 'The book I have already read. (object fronted)' },
        { german: 'In Wien gibt es viele Kaffeehäuser.', english: 'In Vienna there are many coffee houses. (place fronted)' },
        { german: 'Manchmal vergesse ich alles.', english: 'Sometimes I forget everything. (adverb fronted)' },
      ],
      quiz: [
        {
          id: 'a1-inversion-q1',
          type: 'sentence_order',
          prompt: 'Front "Gestern" — put in correct order.',
          tokens: ['war', 'Gestern', 'ich', 'zu Hause'],
          correctAnswer: ['Gestern', 'war', 'ich', 'zu Hause'],
          explanation: 'Gestern (position 1) → war (verb, position 2) → ich (subject, position 3).',
        },
        {
          id: 'a1-inversion-q2',
          type: 'multiple_choice',
          prompt: 'Which sentence correctly fronts the object?',
          options: ['Den Kaffee ich trinke morgens.', 'Den Kaffee trinke ich morgens.', 'Den Kaffee ich morgens trinke.'],
          correctAnswer: 'Den Kaffee trinke ich morgens.',
          explanation: 'Object fronted → verb stays second (trinke) → subject (ich) follows.',
        },
      ],
    }),
    createTopic({
      id: 'a1-weil',
      level: 'A1',
      category: 'Conjunctions',
      title: 'weil — Because Clauses',
      summary: 'weil (because) introduces a subordinate clause where the verb moves to the very end.',
      explanation:
        'weil is a subordinating conjunction. When it introduces a clause, that clause is a subordinate clause and the conjugated verb must go to the very last position. The main clause and weil-clause are separated by a comma. This verb-final rule applies to all subordinating conjunctions.',
      whyItMatters: 'weil is one of the most frequently used connectors — you need it to explain reasons in every conversation.',
      quickTip: '"weil" = verb last. Say it, remember it, apply it every time.',
      commonMistakes: [
        'Keeping the verb in position 2 after weil — it must go to the end.',
        'Forgetting the comma before weil.',
        'Confusing weil (verb-last) with denn (verb stays second).',
      ],
      examples: [
        { german: 'Ich lerne Deutsch, weil ich in Deutschland arbeite.', english: 'I am learning German because I work in Germany.' },
        { german: 'Er kommt nicht, weil er krank ist.', english: 'He is not coming because he is ill.' },
        { german: 'Wir fahren früh, weil wir einen Termin haben.', english: 'We are leaving early because we have an appointment.' },
        { german: 'Sie lernt viel, weil die Prüfung schwer ist.', english: 'She studies a lot because the exam is hard.' },
      ],
      quiz: [
        {
          id: 'a1-weil-q1',
          type: 'multiple_choice',
          prompt: 'Which weil-clause is grammatically correct?',
          options: [
            'Ich bin müde, weil ich arbeite viel.',
            'Ich bin müde, weil ich viel arbeite.',
            'Ich bin müde weil ich viel arbeite.',
          ],
          correctAnswer: 'Ich bin müde, weil ich viel arbeite.',
          explanation: 'After weil the verb goes to the END: arbeite. A comma before weil is required.',
        },
        {
          id: 'a1-weil-q2',
          type: 'sentence_order',
          prompt: 'Complete the weil-clause correctly.',
          tokens: ['weil', 'es', 'ist', 'kalt'],
          correctAnswer: ['weil', 'es', 'kalt', 'ist'],
          explanation: 'In the weil-clause the verb ist moves to the final position.',
        },
        { id: 'a1-weil-q3', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich komme nicht, weil ich keine Zeit habe.', 'Ich komme nicht, weil ich habe keine Zeit.', 'Ich komme nicht, weil habe ich keine Zeit.'], correctAnswer: 'Ich komme nicht, weil ich keine Zeit habe.', explanation: 'weil sends the conjugated verb to the very end of its clause.' },
        { id: 'a1-weil-q4', type: 'multiple_choice', prompt: 'How is denn different from weil?', options: ['denn keeps normal word order', 'denn also sends the verb to the end', 'denn cannot start a reason'], correctAnswer: 'denn keeps normal word order', explanation: 'Ich komme nicht, denn ich habe keine Zeit. Same meaning, no verb movement.' },
        { id: 'a1-weil-q5', type: 'multiple_choice', prompt: 'Choose: Ich lerne Deutsch, weil ich in Berlin ___.', options: ['arbeite', 'arbeite ich', 'ich arbeite'], correctAnswer: 'arbeite', explanation: 'Subject first inside the clause, verb last.' },
        { id: 'a1-weil-q6', type: 'multiple_choice', prompt: 'Where does a modal verb go in a weil-clause?', options: ['At the very end, after the infinitive', 'Directly after weil', 'Second position'], correctAnswer: 'At the very end, after the infinitive', explanation: '…, weil ich morgen arbeiten muss. The conjugated verb is always last.' },
        { id: 'a1-weil-q7', type: 'multiple_choice', prompt: 'What happens when the weil-clause comes first?', options: ['The main clause starts with its verb', 'Nothing changes', 'The main clause also sends its verb to the end'], correctAnswer: 'The main clause starts with its verb', explanation: 'Weil ich müde bin, gehe ich nach Hause. The whole clause is position 1.' },
        { id: 'a1-weil-q8', type: 'multiple_choice', prompt: 'Which question does weil answer?', options: ['Warum?', 'Wann?', 'Wo?'], correctAnswer: 'Warum?', explanation: 'weil gives the reason.' },
        { id: 'a1-weil-q9', type: 'fill_blank', prompt: 'Complete: Ich bleibe zu Hause, weil es ___ (regnen).', correctAnswer: 'regnet', explanation: 'Verb last in the clause.' },
        { id: 'a1-weil-q10', type: 'fill_blank', prompt: 'Complete: Er kommt später, weil er noch arbeiten ___ (müssen).', correctAnswer: 'muss', explanation: 'The modal goes last, after the infinitive.' },
        { id: 'a1-weil-q11', type: 'fill_blank', prompt: 'Complete: Ich komme nicht, ___ ich krank bin.', correctAnswer: 'weil', explanation: 'The verb is at the end, so the connector must be weil, not denn.' },
        { id: 'a1-weil-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['keine Zeit', 'weil', 'ich', 'habe'], correctAnswer: ['weil', 'ich', 'keine Zeit', 'habe'], explanation: 'weil, subject, rest, verb.' },
        { id: 'a1-weil-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gehe', 'Weil ich müde bin,', 'ich', 'nach Hause'], correctAnswer: ['Weil ich müde bin,', 'gehe', 'ich', 'nach Hause'], explanation: 'The fronted clause is position 1, so the main verb comes next.' },
      ],
      lesson: {
        overview:
          'weil gives a reason, and it does something no A1 structure has done so far: it sends the conjugated verb to the end of its own clause. That single movement is the whole topic, and it is the first step into German subordinate clauses.',
        coreRule:
          'weil + subject + everything else + conjugated verb, at the very end. Ich komme nicht, weil ich keine Zeit habe.',
        detail: [
          'The main clause is unaffected: it keeps its verb in second position. Only the weil-clause reorders.',
          'Inside the clause the order is weil → subject → the rest → verb.',
          'With a modal, the conjugated modal goes last, after the infinitive: …, weil ich morgen arbeiten muss.',
          'With the Perfekt, the auxiliary goes last, after the participle: …, weil ich gearbeitet habe.',
          'A comma always separates the two clauses. German commas are grammatical, not stylistic.',
          'denn means the same thing but is a main-clause connector, so nothing moves: Ich komme nicht, denn ich habe keine Zeit. If you are unsure of the word order, denn is the safe choice.',
          'If the weil-clause comes first, it fills position 1 of the whole sentence, so the main clause begins with its verb: Weil ich müde bin, gehe ich nach Hause.',
        ],
        patterns: [
          'Simple: Ich komme nicht, weil ich krank bin.',
          'Modal: Er kommt später, weil er arbeiten muss.',
          'Perfekt: Ich bin müde, weil ich schlecht geschlafen habe.',
          'Fronted: Weil es regnet, bleibe ich zu Hause.',
          'With denn: Ich komme nicht, denn ich bin krank.',
        ],
        tips: [
          'Say the reason first in your head, then move its verb to the end before speaking. The pause is worth it.',
          'If the word order defeats you mid-sentence, switch to denn — it means the same and needs no movement.',
          'Answer every Warum? question with a full weil-clause while practising. It builds the habit fastest.',
        ],
        comparisons: [
          { concept: 'weil vs. denn', explanation: 'Same meaning, different grammar. weil sends the verb to the end; denn leaves the clause as a normal main clause.' },
          { concept: 'weil vs. deshalb', explanation: 'weil introduces the reason; deshalb introduces the result. Ich bin müde, weil ich gearbeitet habe. / Ich habe gearbeitet, deshalb bin ich müde.' },
          { concept: 'Main clause vs. weil-clause', explanation: 'Verb second in the main clause, verb last in the weil-clause — in the same sentence.' },
        ],
        summary: [
          'weil sends the conjugated verb to the end.',
          'Order: weil + subject + rest + verb.',
          'Modals and auxiliaries go last of all.',
          'denn is the same meaning with normal word order.',
        ],
        mistakes: [
          { wrong: 'Ich komme nicht, weil ich habe keine Zeit.', why: 'The verb must go to the end after weil.', right: 'Ich komme nicht, weil ich keine Zeit habe.' },
          { wrong: 'Ich komme nicht, denn ich keine Zeit habe.', why: 'denn keeps normal main-clause order.', right: 'Ich komme nicht, denn ich habe keine Zeit.' },
          { wrong: 'Weil ich müde bin, ich gehe nach Hause.', why: 'The fronted clause is position 1, so the verb comes next.', right: 'Weil ich müde bin, gehe ich nach Hause.' },
          { wrong: 'Ich bleibe zu Hause weil es regnet.', why: 'A comma is required before weil.', right: 'Ich bleibe zu Hause, weil es regnet.' },
        ],
        checks: [
          { question: 'Where does the verb go after weil?', answer: 'At the very end of the clause.', explanation: '…, weil ich keine Zeit habe.' },
          { question: 'What is the difference between weil and denn?', answer: 'denn keeps normal word order.', explanation: 'Same meaning, no movement.' },
          { question: 'Where does a modal go in a weil-clause?', answer: 'Last, after the infinitive.', explanation: '…, weil ich arbeiten muss.' },
          { question: 'What happens if the weil-clause comes first?', answer: 'The main clause starts with its verb.', explanation: 'Weil es regnet, bleibe ich zu Hause.' },
        ],
        recap: [
          { front: 'weil', back: 'verb goes to the END' },
          { front: 'denn', back: 'same meaning, NORMAL word order' },
          { front: 'Order inside', back: 'weil + subject + rest + verb' },
          { front: 'With a modal', back: '…, weil ich arbeiten muss' },
          { front: 'With Perfekt', back: '…, weil ich gearbeitet habe' },
          { front: 'Clause first', back: 'Weil …, VERB + subject' },
          { front: 'Comma', back: 'always required' },
        ],
        choices: [
          { question: 'Which is correct?', options: ['Ich komme nicht, weil ich keine Zeit habe.', 'Ich komme nicht, weil ich habe keine Zeit.', 'Ich komme nicht, weil habe ich keine Zeit.'], correctIndex: 0, explanation: 'Verb last.' },
          { question: 'How is denn different?', options: ['denn keeps normal word order', 'denn also moves the verb', 'denn cannot give a reason'], correctIndex: 0, explanation: 'Main-clause connector.' },
          { question: 'What happens when the weil-clause comes first?', options: ['The main clause starts with its verb', 'Nothing changes', 'Both verbs go last'], correctIndex: 0, explanation: 'Fronted clause = position 1.' },
        ],
        blanks: [
          { sentence: 'Ich bleibe zu Hause, weil es ___ (regnen).', answer: 'regnet', explanation: 'Verb last.' },
          { sentence: 'Er kommt später, weil er noch arbeiten ___ (müssen).', answer: 'muss', explanation: 'Modal last.' },
          { sentence: 'Ich komme nicht, ___ ich krank bin.', answer: 'weil', explanation: 'The verb is at the end.' },
        ],
        builds: [
          { prompt: 'Build: I / am not coming / because / I have no time', correctAnswer: 'Ich komme nicht, weil ich keine Zeit habe.', explanation: 'Verb last in the clause.' },
          { prompt: 'Build: because it is raining, / I am staying / at home', correctAnswer: 'Weil es regnet, bleibe ich zu Hause.', explanation: 'Fronted clause causes inversion.' },
          { prompt: 'Build: I am tired / because / I worked a lot', correctAnswer: 'Ich bin müde, weil ich viel gearbeitet habe.', explanation: 'Auxiliary last.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-dass',
      level: 'A1',
      category: 'Conjunctions',
      title: 'dass — That Clauses',
      summary: 'dass introduces a subordinate clause (verb-final) after verbs of saying, thinking, and feeling.',
      explanation:
        'dass (that) is a subordinating conjunction like weil. It sends the verb to the end of its clause and requires a comma before it. It is commonly paired with verbs like sagen (say), denken (think), glauben (believe), hoffen (hope), and wissen (know).',
      whyItMatters: 'dass lets you report what people say, think, and feel — a fundamental building block of natural conversation.',
      quickTip: 'dass = verb last (same rule as weil). Always add a comma before dass.',
      commonMistakes: [
        'Keeping the verb in position 2 after dass.',
        'Omitting the comma before dass.',
        'Confusing dass (subordinating, verb-last) with das (the/that as article or pronoun).',
      ],
      examples: [
        { german: 'Ich denke, dass das gut ist.', english: 'I think that is good.' },
        { german: 'Sie sagt, dass sie müde ist.', english: 'She says she is tired.' },
        { german: 'Ich weiß, dass du Recht hast.', english: 'I know that you are right.' },
        { german: 'Wir hoffen, dass das Wetter schön wird.', english: 'We hope the weather will be nice.' },
      ],
      quiz: [
        {
          id: 'a1-dass-q1',
          type: 'multiple_choice',
          prompt: 'Which sentence is correct?',
          options: [
            'Ich glaube, dass er kommt morgen.',
            'Ich glaube, dass er morgen kommt.',
            'Ich glaube dass er morgen kommt.',
          ],
          correctAnswer: 'Ich glaube, dass er morgen kommt.',
          explanation: 'Verb (kommt) goes to the end of the dass-clause. Comma before dass is required.',
        },
        {
          id: 'a1-dass-q2',
          type: 'fill_blank',
          prompt: 'Ich weiß, dass sie heute nicht ___ kann. (kommen)',
          correctAnswer: 'kommen',
          explanation: 'In a dass-clause the infinitive or conjugated verb goes last.',
        },
        { id: 'a1-dass-q3', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich glaube, dass er recht hat.', 'Ich glaube, dass er hat recht.', 'Ich glaube, dass hat er recht.'], correctAnswer: 'Ich glaube, dass er recht hat.', explanation: 'dass behaves exactly like weil — the conjugated verb goes last.' },
        { id: 'a1-dass-q4', type: 'multiple_choice', prompt: 'What is the difference between dass and das?', options: ['dass joins clauses; das is an article or pronoun', 'They are interchangeable', 'das joins clauses; dass is an article'], correctAnswer: 'dass joins clauses; das is an article or pronoun', explanation: 'Two s for the connector, one s for der/die/das. They sound identical, which is why the spelling matters.' },
        { id: 'a1-dass-q5', type: 'multiple_choice', prompt: 'Which verbs commonly take a dass-clause?', options: ['glauben, denken, sagen, wissen, hoffen', 'gehen, fahren, kommen', 'haben, sein, werden'], correctAnswer: 'glauben, denken, sagen, wissen, hoffen', explanation: 'Verbs of thinking, saying and knowing introduce what someone thinks or said.' },
        { id: 'a1-dass-q6', type: 'multiple_choice', prompt: 'Choose: Ich hoffe, dass du bald ___.', options: ['kommst', 'kommst du', 'du kommst'], correctAnswer: 'kommst', explanation: 'Subject first inside the clause, verb last.' },
        { id: 'a1-dass-q7', type: 'multiple_choice', prompt: 'When do you use ob instead of dass?', options: ['For an indirect yes/no question', 'For a reason', 'For a destination'], correctAnswer: 'For an indirect yes/no question', explanation: 'Ich weiß nicht, ob er kommt (whether). dass reports a statement.' },
        { id: 'a1-dass-q8', type: 'multiple_choice', prompt: 'Where does a separable verb go in a dass-clause?', options: ['Joined back together at the end', 'Split as usual', 'Directly after dass'], correctAnswer: 'Joined back together at the end', explanation: '…, dass der Kurs um acht anfängt. The prefix rejoins the verb.' },
        { id: 'a1-dass-q9', type: 'fill_blank', prompt: 'Complete: Ich denke, ___ das eine gute Idee ist.', correctAnswer: 'dass', explanation: 'The connector takes two s.' },
        { id: 'a1-dass-q10', type: 'fill_blank', prompt: 'Complete: Sie sagt, dass sie morgen ___ (kommen).', correctAnswer: 'kommt', explanation: 'Verb last in the clause.' },
        { id: 'a1-dass-q11', type: 'fill_blank', prompt: 'Complete: Ich weiß, dass er gestern gearbeitet ___ (haben).', correctAnswer: 'hat', explanation: 'The auxiliary goes last, after the participle.' },
        { id: 'a1-dass-q12', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['dass', 'recht', 'er', 'hat'], correctAnswer: ['dass', 'er', 'recht', 'hat'], explanation: 'dass, subject, rest, verb.' },
        { id: 'a1-dass-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['anfängt', 'dass', 'der Kurs', 'um acht'], correctAnswer: ['dass', 'der Kurs', 'um acht', 'anfängt'], explanation: 'The separable verb rejoins and goes last.' },
      ],
      lesson: {
        overview:
          'dass introduces what someone thinks, says, knows or hopes. Grammatically it behaves exactly like weil — the conjugated verb goes to the end — so if weil is solid, dass costs almost nothing. What it adds is a spelling trap and a partner word, ob.',
        coreRule:
          'dass + subject + everything else + conjugated verb, at the very end. Ich glaube, dass er recht hat.',
        detail: [
          'The word order is identical to weil: dass → subject → rest → verb.',
          'It usually follows verbs of thinking, saying and knowing: glauben, denken, meinen, sagen, wissen, hoffen, finden.',
          'A comma always precedes dass.',
          'dass (two s) is the connector; das (one s) is the article or relative pronoun. They sound the same, so only the spelling separates them: Ich glaube, dass das Buch gut ist.',
          'A quick test: if you can replace the word with dieses or welches, it is das. If it joins two clauses and cannot be replaced, it is dass.',
          'With a modal or the Perfekt, the conjugated verb still goes last: …, dass er arbeiten muss. …, dass er gearbeitet hat.',
          'Separable verbs rejoin at the end: …, dass der Kurs um acht anfängt.',
          'For an indirect yes/no question use ob, not dass: Ich weiß nicht, ob er kommt.',
        ],
        patterns: [
          'Opinion: Ich glaube, dass er recht hat.',
          'Knowledge: Ich weiß, dass sie in Berlin wohnt.',
          'Hope: Ich hoffe, dass du bald kommst.',
          'Modal: Sie sagt, dass sie arbeiten muss.',
          'Indirect question (ob): Ich weiß nicht, ob er kommt.',
        ],
        tips: [
          'Treat dass and weil as one rule with two labels. The movement is identical.',
          'For the spelling, try replacing the word with dieses. If it works, write das; if not, write dass.',
          'When reporting what someone said, reach for dass; when reporting a yes/no question, reach for ob.',
        ],
        comparisons: [
          { concept: 'dass vs. das', explanation: 'dass joins clauses; das is an article or pronoun. Ich glaube, dass das Buch gut ist — both in one sentence.' },
          { concept: 'dass vs. ob', explanation: 'dass reports a statement, ob reports a yes/no question. Er sagt, dass er kommt vs Ich frage, ob er kommt.' },
          { concept: 'dass vs. weil', explanation: 'Same word order entirely. weil gives a reason; dass gives the content of a thought or statement.' },
        ],
        summary: [
          'dass sends the conjugated verb to the end.',
          'Follows glauben, denken, sagen, wissen, hoffen.',
          'Two s for the connector, one s for the article.',
          'ob for indirect yes/no questions.',
        ],
        mistakes: [
          { wrong: 'Ich glaube, dass er hat recht.', why: 'The verb must go to the end.', right: 'Ich glaube, dass er recht hat.' },
          { wrong: 'Ich denke, das es eine gute Idee ist.', why: 'The connector takes two s.', right: 'Ich denke, dass es eine gute Idee ist.' },
          { wrong: 'Ich weiß nicht, dass er kommt. (meaning: whether)', why: 'An indirect yes/no question takes ob.', right: 'Ich weiß nicht, ob er kommt.' },
          { wrong: 'Ich glaube dass er recht hat.', why: 'A comma is required before dass.', right: 'Ich glaube, dass er recht hat.' },
        ],
        checks: [
          { question: 'Where does the verb go after dass?', answer: 'At the end of the clause.', explanation: 'Same as weil.' },
          { question: 'How do you tell dass from das?', answer: 'If it can be replaced by dieses, it is das.', explanation: 'Otherwise it is the connector, with two s.' },
          { question: 'Which word introduces an indirect yes/no question?', answer: 'ob', explanation: 'Ich weiß nicht, ob er kommt.' },
          { question: 'What happens to a separable verb in a dass-clause?', answer: 'It rejoins and goes last.', explanation: '…, dass der Kurs anfängt.' },
        ],
        recap: [
          { front: 'dass', back: 'verb goes to the END' },
          { front: 'dass vs das', back: 'connector (2 s) vs article (1 s)' },
          { front: 'Test for das', back: 'can it be replaced by dieses?' },
          { front: 'ob', back: 'indirect yes/no question' },
          { front: 'Typical verbs', back: 'glauben, denken, sagen, wissen, hoffen' },
          { front: 'Separable verb', back: 'rejoins at the end' },
        ],
        choices: [
          { question: 'Which is correct?', options: ['Ich glaube, dass er recht hat.', 'Ich glaube, dass er hat recht.', 'Ich glaube, dass hat er recht.'], correctIndex: 0, explanation: 'Verb last.' },
          { question: 'What is the difference between dass and das?', options: ['dass joins clauses; das is an article', 'They are the same', 'das joins clauses'], correctIndex: 0, explanation: 'Spelling separates them.' },
          { question: 'When do you use ob?', options: ['For an indirect yes/no question', 'For a reason', 'For a destination'], correctIndex: 0, explanation: 'whether, not that.' },
        ],
        blanks: [
          { sentence: 'Ich denke, ___ das eine gute Idee ist.', answer: 'dass', explanation: 'Connector, two s.' },
          { sentence: 'Sie sagt, dass sie morgen ___ (kommen).', answer: 'kommt', explanation: 'Verb last.' },
          { sentence: 'Ich weiß, dass er gestern gearbeitet ___ (haben).', answer: 'hat', explanation: 'Auxiliary last.' },
        ],
        builds: [
          { prompt: 'Build: I think / that / he is right', correctAnswer: 'Ich glaube, dass er recht hat.', explanation: 'Verb last.' },
          { prompt: 'Build: I hope / that / you (du) come soon', correctAnswer: 'Ich hoffe, dass du bald kommst.', explanation: 'Subject first, verb last.' },
          { prompt: 'Build: I do not know / whether / he is coming', correctAnswer: 'Ich weiß nicht, ob er kommt.', explanation: 'ob for a yes/no question.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-und-aber-oder',
      level: 'A1',
      category: 'Conjunctions',
      title: 'Coordinators: und, aber, oder, denn',
      summary: 'These conjunctions join clauses without changing word order.',
      explanation:
        'und (and), aber (but), oder (or), and denn (because/for) are coordinating conjunctions. They link two main clauses of equal status and do NOT change the word order — position 2 stays position 2 in both clauses. This makes them different from subordinating conjunctions like weil, which send the verb to the end.',
      whyItMatters: 'These four connectors are among the most used words in any language. Getting them right gives your sentences an immediate natural flow.',
      quickTip: 'Coordinating conjunctions = no word-order change. Subordinating conjunctions (weil, dass) = verb to end.',
      commonMistakes: [
        'Sending the verb to the end after denn as if it were weil — denn does NOT do this.',
        'Using aber where sondern (but rather) is needed after a negative.',
        'Forgetting that oder can introduce a question-like tag: "Du kommst, oder?"',
      ],
      examples: [
        { german: 'Ich lerne Deutsch, und er lernt Spanisch.', english: 'I am learning German, and he is learning Spanish.' },
        { german: 'Ich mag Kaffee, aber ich trinke keinen Alkohol.', english: 'I like coffee, but I do not drink alcohol.' },
        { german: 'Kommst du morgen, oder hast du keine Zeit?', english: 'Are you coming tomorrow, or do you have no time?' },
        { german: 'Ich bleibe zu Hause, denn ich bin krank.', english: 'I am staying home, because I am ill.' },
      ],
      quiz: [
        {
          id: 'a1-und-aber-oder-q1',
          type: 'multiple_choice',
          prompt: '"Ich bin müde, ___ ich gehe trotzdem ins Gym."',
          options: ['weil', 'aber', 'dass'],
          correctAnswer: 'aber',
          explanation: 'aber (but) is the coordinating contrast connector — it does not change word order.',
        },
        {
          id: 'a1-und-aber-oder-q2',
          type: 'multiple_choice',
          prompt: 'Which sentence uses denn correctly?',
          options: [
            'Ich esse viel, denn ich habe Hunger.',
            'Ich esse viel, denn ich Hunger habe.',
            'Ich esse viel, denn habe ich Hunger.',
          ],
          correctAnswer: 'Ich esse viel, denn ich habe Hunger.',
          explanation: 'After denn word order stays normal: subject then verb.',
        },
      ],
    }),
    createTopic({
      id: 'a1-prepositions-accusative',
      level: 'A1',
      category: 'Prepositions',
      title: 'Accusative Prepositions',
      summary: 'durch, für, gegen, ohne, um always require the accusative case.',
      explanation:
        'These five prepositions permanently take the accusative: durch (through), für (for), gegen (against/around), ohne (without), um (around/at [time]). The noun or pronoun that follows must be in accusative case. For masculine nouns this means den/einen/meinen etc.',
      whyItMatters: 'Prepositions that always take accusative are easy to master — once memorised, no case decision is needed.',
      quickTip: 'Memorise: durch – für – gegen – ohne – um. All accusative, every time.',
      commonMistakes: [
        'Using nominative after für: "Das ist für der Mann" → should be "für den Mann."',
        'Confusing gegen (against) with gegenüber (opposite, takes dative).',
        'Forgetting that um can mean both "around" and "at (time)" in accusative contexts.',
      ],
      examples: [
        { german: 'Das ist für dich.', english: 'That is for you.' },
        { german: 'Wir gehen durch den Park.', english: 'We are walking through the park.' },
        { german: 'Ohne einen Regenschirm gehe ich nicht raus.', english: 'I am not going out without an umbrella.' },
        { german: 'Das Spiel beginnt um 3 Uhr.', english: 'The game starts at 3 o\'clock.' },
      ],
      quiz: [
        {
          id: 'a1-prepositions-accusative-q1',
          type: 'multiple_choice',
          prompt: '"Das Geschenk ist für ___ Mann." (der Mann)',
          options: ['der', 'den', 'dem'],
          correctAnswer: 'den',
          explanation: 'für always takes accusative; masculine accusative = den.',
        },
        {
          id: 'a1-prepositions-accusative-q2',
          type: 'fill_blank',
          prompt: 'Ich kann nicht ohne ___ leben. (mein Handy — neuter)',
          correctAnswer: 'mein',
          explanation: 'ohne takes accusative; neuter accusative indefinite article = ein → mein (unchanged for neuter).',
        },
        { id: 'a1-akkprep-q3', type: 'multiple_choice', prompt: 'Which list is always accusative?', options: ['für, ohne, gegen, um, durch', 'mit, bei, von, zu', 'in, an, auf'], correctAnswer: 'für, ohne, gegen, um, durch', explanation: 'Five prepositions, always accusative, no exceptions and no decision to make.' },
        { id: 'a1-akkprep-q4', type: 'multiple_choice', prompt: 'Choose: Das Geschenk ist für ___ Bruder.', options: ['meinen', 'mein', 'meinem'], correctAnswer: 'meinen', explanation: 'für + accusative, and masculine mein becomes meinen.' },
        { id: 'a1-akkprep-q5', type: 'multiple_choice', prompt: 'Choose: Wir gehen ___ den Park.', options: ['durch', 'mit', 'bei'], correctAnswer: 'durch', explanation: 'durch means through and takes the accusative.' },
        { id: 'a1-akkprep-q6', type: 'multiple_choice', prompt: 'Which gender is visibly different after these prepositions?', options: ['Only masculine', 'All of them', 'Only feminine'], correctAnswer: 'Only masculine', explanation: 'für den Mann, but für die Frau and für das Kind stay as they are.' },
        { id: 'a1-akkprep-q7', type: 'multiple_choice', prompt: 'What does "um" mean in "um acht Uhr"?', options: ['at (a clock time)', 'around a place', 'for'], correctAnswer: 'at (a clock time)', explanation: 'um has two jobs: a clock time (um acht) and around something (um den Tisch).' },
        { id: 'a1-akkprep-q8', type: 'multiple_choice', prompt: 'Choose: Ich bin ___ dich.', options: ['für', 'mit', 'zu'], correctAnswer: 'für', explanation: 'Pronouns take their accusative forms after these prepositions: für dich, ohne mich, gegen ihn.' },
        { id: 'a1-akkprep-q9', type: 'multiple_choice', prompt: 'How do these differ from in, an and auf?', options: ['They never change case', 'They are always dative', 'They take no article'], correctAnswer: 'They never change case', explanation: 'in/an/auf choose between accusative and dative; these five never do.' },
        { id: 'a1-akkprep-q10', type: 'fill_blank', prompt: 'Complete: Ich mache das ___ dich. (for you)', correctAnswer: 'für', explanation: 'für + accusative pronoun dich.' },
        { id: 'a1-akkprep-q11', type: 'fill_blank', prompt: 'Complete: Ich trinke Kaffee ___ Zucker. (without)', correctAnswer: 'ohne', explanation: 'ohne + accusative.' },
        { id: 'a1-akkprep-q12', type: 'fill_blank', prompt: 'Complete: Wir fahren durch ___ Stadt.', correctAnswer: 'die', explanation: 'Feminine stays die in the accusative.' },
        { id: 'a1-akkprep-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['für', 'Das Geschenk', 'meinen Bruder', 'ist'], correctAnswer: ['Das Geschenk', 'ist', 'für', 'meinen Bruder'], explanation: 'für takes the accusative.' },
        { id: 'a1-akkprep-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['ohne', 'Ich', 'gehe', 'dich'], correctAnswer: ['Ich', 'gehe', 'ohne', 'dich'], explanation: 'Accusative pronoun after ohne.' },
      ],
      lesson: {
        overview:
          'Five prepositions always take the accusative, whatever they mean and whatever follows. There is no rule to apply and no question to ask — the list simply has to be known, and then these prepositions never cause trouble again.',
        coreRule:
          'für · ohne · gegen · um · durch — always accusative. Only the masculine article visibly changes: den, einen, meinen, keinen.',
        detail: [
          'für (for), ohne (without), gegen (against, around a time), um (at a clock time, around a place), durch (through).',
          'They never vary. Unlike in, an and auf, there is no movement-versus-position decision to make.',
          'Only the masculine form changes visibly: für den Mann, but für die Frau, für das Kind, für die Kinder.',
          'ein-words follow: für einen Freund, ohne meinen Schlüssel, gegen keinen Widerstand.',
          'Pronouns take their accusative forms: für dich, ohne mich, gegen ihn, um uns.',
          'ohne is normally used without any article at all when speaking generally: Ich trinke Kaffee ohne Zucker.',
          'um has two everyday jobs: a clock time (um acht Uhr) and physically around something (um den Tisch). Both take the accusative.',
          'gegen also softens to approximately with times: gegen acht Uhr means around eight.',
        ],
        patterns: [
          'für: Das Geschenk ist für meinen Bruder.',
          'ohne: Ich trinke Kaffee ohne Zucker. · Ich gehe ohne dich.',
          'gegen: Wir spielen gegen die andere Mannschaft. · gegen acht Uhr',
          'um: um acht Uhr · Wir sitzen um den Tisch.',
          'durch: Wir gehen durch den Park.',
        ],
        tips: [
          'Memorise the five as a single string — für, ohne, gegen, um, durch. Once it is automatic, these never need thought again.',
          'Only masculine changes, so half the time nothing visible happens at all.',
          'Contrast them with mit, bei, von, zu (always dative). Knowing which list a preposition is on is most of the work.',
        ],
        comparisons: [
          { concept: 'These five vs. the two-way prepositions', explanation: 'in/an/auf choose their case by meaning; für/ohne/gegen/um/durch never choose.' },
          { concept: 'These five vs. mit/bei/von/zu', explanation: 'Two fixed lists in opposite directions: one always accusative, the other always dative.' },
          { concept: 'um (time) vs. um (place)', explanation: 'um acht Uhr is a clock time; um den Tisch is physically around it. Same case either way.' },
        ],
        summary: [
          'für, ohne, gegen, um, durch — always accusative.',
          'Only masculine shows the change: den, einen, meinen.',
          'Pronouns take accusative forms: für dich, ohne mich.',
          'No movement-versus-position decision, ever.',
        ],
        mistakes: [
          { wrong: 'Das ist für meinem Bruder.', why: 'für takes the accusative, not the dative.', right: 'Das ist für meinen Bruder.' },
          { wrong: 'Ich gehe ohne dir.', why: 'ohne takes the accusative pronoun.', right: 'Ich gehe ohne dich.' },
          { wrong: 'Wir gehen durch dem Park.', why: 'durch is accusative: den Park.', right: 'Wir gehen durch den Park.' },
          { wrong: 'Ich warte für dich.', why: 'warten uses auf, not für.', right: 'Ich warte auf dich.' },
        ],
        checks: [
          { question: 'Name the five accusative prepositions.', answer: 'für, ohne, gegen, um, durch', explanation: 'Always accusative.' },
          { question: 'Which gender visibly changes?', answer: 'Only masculine.', explanation: 'für den Mann.' },
          { question: 'How do they differ from in, an and auf?', answer: 'They never change case.', explanation: 'No decision to make.' },
          { question: 'What is the accusative pronoun after ohne?', answer: 'mich, dich, ihn …', explanation: 'ohne dich.' },
        ],
        recap: [
          { front: 'The five', back: 'für · ohne · gegen · um · durch' },
          { front: 'Case', back: 'always accusative' },
          { front: 'Visible change', back: 'masculine only — den, einen, meinen' },
          { front: 'Pronouns', back: 'für dich · ohne mich · gegen ihn' },
          { front: 'um', back: 'clock time OR around something' },
          { front: 'gegen', back: 'against — or approximately, with times' },
          { front: 'Opposite list', back: 'mit, bei, von, zu — always dative' },
        ],
        choices: [
          { question: 'Which list is always accusative?', options: ['für, ohne, gegen, um, durch', 'mit, bei, von, zu', 'in, an, auf'], correctIndex: 0, explanation: 'The fixed accusative five.' },
          { question: 'Das Geschenk ist für ___ Bruder.', options: ['meinen', 'mein', 'meinem'], correctIndex: 0, explanation: 'Masculine accusative.' },
          { question: 'How do these differ from in/an/auf?', options: ['They never change case', 'They are always dative', 'They take no article'], correctIndex: 0, explanation: 'No decision needed.' },
        ],
        blanks: [
          { sentence: 'Ich mache das ___ dich.', answer: 'für', explanation: 'für + accusative.' },
          { sentence: 'Ich trinke Kaffee ___ Zucker.', answer: 'ohne', explanation: 'Usually with no article.' },
          { sentence: 'Wir fahren durch ___ Stadt.', answer: 'die', explanation: 'Feminine unchanged.' },
        ],
        builds: [
          { prompt: 'Build: the present / is / for my brother', correctAnswer: 'Das Geschenk ist für meinen Bruder.', explanation: 'für + accusative.' },
          { prompt: 'Build: I / am going / without you (du)', correctAnswer: 'Ich gehe ohne dich.', explanation: 'Accusative pronoun.' },
          { prompt: 'Build: we / walk / through the park', correctAnswer: 'Wir gehen durch den Park.', explanation: 'durch + accusative.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-prepositions-dative',
      level: 'A1',
      category: 'Prepositions',
      title: 'Dative Prepositions',
      summary: 'aus, bei, mit, nach, seit, von, zu (and gegenüber) always require the dative case.',
      explanation:
        'These prepositions permanently take the dative: aus (from/out of), bei (at/near/with), mit (with/by), nach (after/to with city names), seit (since/for with time), von (from/of/by), zu (to). Dative articles: dem (masculine/neuter), der (feminine), den+n (plural).',
      whyItMatters: 'These are among the most common prepositions in German — mit, von, zu, and nach appear in almost every real conversation.',
      quickTip: 'Learn the list: aus–bei–mit–nach–seit–von–zu. Always dative, no exceptions.',
      commonMistakes: [
        'Using accusative after mit: "mit den Bus" is wrong — it should be "mit dem Bus."',
        'Using nach for all destinations — use nach only with city and country names; use zu for people and most places.',
        'Forgetting that seit + dative expresses duration up to now.',
      ],
      examples: [
        { german: 'Ich fahre mit dem Bus.', english: 'I am going by bus.' },
        { german: 'Sie kommt aus der Schweiz.', english: 'She comes from Switzerland.' },
        { german: 'Wir gehen zum Arzt.', english: 'We are going to the doctor.' },
        { german: 'Ich lerne seit einem Jahr Deutsch.', english: 'I have been learning German for a year.' },
      ],
      quiz: [
        {
          id: 'a1-prepositions-dative-q1',
          type: 'multiple_choice',
          prompt: '"Ich fahre ___ dem Zug." Which preposition fits and keeps the correct case?',
          options: ['mit', 'für', 'durch'],
          correctAnswer: 'mit',
          explanation: 'mit takes dative (dem Zug is dative masculine). für takes accusative.',
        },
        {
          id: 'a1-prepositions-dative-q2',
          type: 'fill_blank',
          prompt: 'Wir gehen ___ Supermarkt. (to the — use zum)',
          correctAnswer: 'zum',
          explanation: 'zu + dem contracts to zum. Supermarkt is masculine, dative → dem.',
        },
        { id: 'a1-datprep-q3', type: 'multiple_choice', prompt: 'Which list is always dative?', options: ['mit, bei, von, zu, aus, nach, seit', 'für, ohne, gegen, um, durch', 'in, an, auf, über, unter'], correctAnswer: 'mit, bei, von, zu, aus, nach, seit', explanation: 'These take the dative every time, whatever the meaning. No Wohin/Wo test needed.' },
        { id: 'a1-datprep-q4', type: 'multiple_choice', prompt: 'Choose: Ich fahre mit ___ Bus.', options: ['dem', 'den', 'der'], correctAnswer: 'dem', explanation: 'mit is always dative; der Bus becomes dem Bus.' },
        { id: 'a1-datprep-q5', type: 'multiple_choice', prompt: 'Choose: Ich komme aus ___ Türkei.', options: ['der', 'die', 'dem'], correctAnswer: 'der', explanation: 'aus is dative, and die Türkei is one of the few countries that takes an article.' },
        { id: 'a1-datprep-q6', type: 'multiple_choice', prompt: 'When do you use nach rather than zu?', options: ['With cities and most countries', 'With people', 'With shops'], correctAnswer: 'With cities and most countries', explanation: 'nach Berlin, nach Deutschland — no article. zu is for people and places with an article: zum Arzt, zur Post.' },
        { id: 'a1-datprep-q7', type: 'multiple_choice', prompt: 'Choose: Ich gehe ___ Arzt.', options: ['zum', 'nach', 'zur'], correctAnswer: 'zum', explanation: 'People take zu, and zu + dem contracts to zum.' },
        { id: 'a1-datprep-q8', type: 'multiple_choice', prompt: 'What does zu + der contract to?', options: ['zur', 'zum', 'zun'], correctAnswer: 'zur', explanation: 'zur Post, zur Schule, zur Arbeit. And zu + dem → zum.' },
        { id: 'a1-datprep-q9', type: 'multiple_choice', prompt: 'Choose: Ich wohne ___ meinen Eltern.', options: ['bei', 'mit', 'von'], correctAnswer: 'bei', explanation: 'bei means at someone’s place: Ich wohne bei meinen Eltern. mit would mean together with them.' },
        { id: 'a1-datprep-q10', type: 'fill_blank', prompt: 'Complete: Ich fahre ___ Fahrrad. (mit + das Fahrrad)', correctAnswer: 'mit dem', explanation: 'Means of transport take mit plus dative.' },
        { id: 'a1-datprep-q11', type: 'fill_blank', prompt: 'Complete: Wir gehen ___ Post. (zu + die Post)', correctAnswer: 'zur', explanation: 'zu + der → zur.' },
        { id: 'a1-datprep-q12', type: 'fill_blank', prompt: 'Complete: Ich lerne Deutsch ___ zwei Jahren.', correctAnswer: 'seit', explanation: 'seit gives the starting point of something still going on, and takes the dative.' },
        { id: 'a1-datprep-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['mit dem Bus', 'Ich', 'zur Arbeit', 'fahre'], correctAnswer: ['Ich', 'fahre', 'mit dem Bus', 'zur Arbeit'], explanation: 'Manner before place — the M and L of TeKaMoLo.' },
        { id: 'a1-datprep-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['aus', 'Ich', 'Indien', 'komme'], correctAnswer: ['Ich', 'komme', 'aus', 'Indien'], explanation: 'Origin takes aus, with no article for most countries.' },
      ],
      lesson: {
        overview:
          'A short list of prepositions always takes the dative, no matter what the sentence means. Because there is no choice to make, these are far easier than the two-way group — the work is memorising the list and the contractions that go with it.',
        coreRule:
          'Always dative: mit, bei, von, zu, aus, nach, seit (plus gegenüber, außer). Contractions: zu + dem → zum, zu + der → zur, von + dem → vom, bei + dem → beim.',
        detail: [
          'These seven never change case. Unlike in/an/auf, there is no Wohin/Wo decision to make.',
          'mit covers accompaniment and means of transport: mit meiner Schwester, mit dem Bus, mit dem Zug.',
          'zu is for people and for places that carry an article: zum Arzt, zur Schule, zur Post.',
          'nach is for cities and most countries, which take no article: nach Berlin, nach Deutschland. The exceptions with articles use in: in die Türkei, in die Schweiz.',
          'aus gives origin: Ich komme aus Indien. A few countries keep their article: aus der Türkei, aus der Schweiz.',
          'bei means at someone’s place or at a workplace: bei meinen Eltern, bei Siemens.',
          'seit marks when something started and is still going: Ich lerne seit zwei Jahren Deutsch. German uses the present tense here where English uses the perfect.',
        ],
        patterns: [
          'Transport: Ich fahre mit dem Bus / mit dem Auto.',
          'To a person or an article place: Ich gehe zum Arzt / zur Post.',
          'To a city or country: Ich fliege nach Berlin / nach Spanien.',
          'Origin: Ich komme aus Deutschland / aus der Türkei.',
          'At someone’s: Ich wohne bei meinen Eltern.',
          'Since: Ich bin seit einem Jahr hier.',
        ],
        tips: [
          'Chant the list as one string — mit, bei, von, zu, aus, nach, seit. Once it is memorised, these prepositions need no thought at all.',
          'Learn the four contractions as words in their own right: zum, zur, vom, beim.',
          'For destinations, the rule of thumb is: a person or an article → zu; a city or country without an article → nach.',
        ],
        comparisons: [
          { concept: 'zu vs. nach', explanation: 'zu for people and article places (zum Arzt, zur Post); nach for cities and most countries (nach Berlin).' },
          { concept: 'bei vs. mit', explanation: 'bei = at someone’s place (Ich wohne bei meinen Eltern); mit = together with (Ich wohne mit meinen Eltern).' },
          { concept: 'Fixed dative vs. two-way prepositions', explanation: 'These seven never vary. in/an/auf and the rest of the nine change with movement or position.' },
        ],
        summary: [
          'mit, bei, von, zu, aus, nach, seit — always dative.',
          'zum / zur / vom / beim are the contractions.',
          'zu for people and article places; nach for cities and countries.',
          'seit takes the present tense in German.',
        ],
        mistakes: [
          { wrong: 'Ich fahre mit den Bus.', why: 'mit is always dative: dem Bus.', right: 'Ich fahre mit dem Bus.' },
          { wrong: 'Ich gehe nach dem Arzt.', why: 'People take zu, and zu + dem is zum.', right: 'Ich gehe zum Arzt.' },
          { wrong: 'Ich fliege zu Berlin.', why: 'Cities take nach.', right: 'Ich fliege nach Berlin.' },
          { wrong: 'Ich habe seit zwei Jahren Deutsch gelernt.', why: 'seit with an ongoing action takes the present tense in German.', right: 'Ich lerne seit zwei Jahren Deutsch.' },
        ],
        checks: [
          { question: 'Name the seven core dative prepositions.', answer: 'mit, bei, von, zu, aus, nach, seit', explanation: 'They never change case.' },
          { question: 'What does zu + der become?', answer: 'zur', explanation: 'zur Post, zur Schule.' },
          { question: 'zu or nach for Berlin?', answer: 'nach', explanation: 'Cities take nach.' },
          { question: 'Which tense goes with seit?', answer: 'The present.', explanation: 'Ich lerne seit zwei Jahren Deutsch.' },
        ],
        recap: [
          { front: 'Always dative', back: 'mit, bei, von, zu, aus, nach, seit' },
          { front: 'zu + dem / zu + der', back: 'zum / zur' },
          { front: 'von + dem / bei + dem', back: 'vom / beim' },
          { front: 'To a person', back: 'zu — zum Arzt' },
          { front: 'To a city', back: 'nach — nach Berlin' },
          { front: 'At someone’s place', back: 'bei — bei meinen Eltern' },
          { front: 'seit', back: 'takes the PRESENT tense' },
        ],
        choices: [
          { question: 'Ich fahre mit ___ Bus.', options: ['dem', 'den', 'der'], correctIndex: 0, explanation: 'mit is always dative.' },
          { question: 'Ich gehe ___ Arzt.', options: ['zum', 'nach', 'zur'], correctIndex: 0, explanation: 'People take zu; zu + dem = zum.' },
          { question: 'Ich wohne ___ meinen Eltern.', options: ['bei', 'mit', 'von'], correctIndex: 0, explanation: 'bei = at their place.' },
        ],
        blanks: [
          { sentence: 'Ich fahre ___ Fahrrad. (mit + das Fahrrad)', answer: 'mit dem', explanation: 'Transport takes mit + dative.' },
          { sentence: 'Wir gehen ___ Post. (zu + die Post)', answer: 'zur', explanation: 'zu + der → zur.' },
          { sentence: 'Ich lerne Deutsch ___ zwei Jahren.', answer: 'seit', explanation: 'Ongoing since then.' },
        ],
        builds: [
          { prompt: 'Build: I / travel / by bus / to work', correctAnswer: 'Ich fahre mit dem Bus zur Arbeit.', explanation: 'Manner before place.' },
          { prompt: 'Build: I / come / from India', correctAnswer: 'Ich komme aus Indien.', explanation: 'Origin takes aus.' },
          { prompt: 'Build: I / am going / to the doctor', correctAnswer: 'Ich gehe zum Arzt.', explanation: 'People take zu.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-two-way-prepositions',
      level: 'A1',
      category: 'Prepositions',
      title: 'Two-Way Prepositions (an, auf, in, etc.)',
      summary: 'an, auf, hinter, in, neben, über, unter, vor, zwischen take accusative for movement, dative for location.',
      explanation:
        'These nine prepositions change case depending on meaning. Accusative answers Wohin? (movement toward): Ich lege das Buch auf den Tisch. Dative answers Wo? (location/state): Das Buch liegt auf dem Tisch. A useful shorthand: motion → accusative, location → dative.',
      whyItMatters: 'Two-way prepositions are unavoidable in everyday descriptions of place and movement — mastering them immediately improves accuracy.',
      quickTip: 'Ask yourself: moving TO somewhere (Wohin?) → accusative. Already AT somewhere (Wo?) → dative.',
      commonMistakes: [
        'Using dative when describing movement to a place: "Ich gehe in dem Park" → "in den Park."',
        'Using accusative when describing a static location: "Er sitzt auf den Stuhl" → "auf dem Stuhl."',
        'Forgetting that in + dem → im (contraction) and in + das → ins.',
      ],
      examples: [
        { german: 'Ich lege das Buch auf den Tisch.', english: 'I am putting the book onto the table. (Wohin? → acc.)' },
        { german: 'Das Buch liegt auf dem Tisch.', english: 'The book is lying on the table. (Wo? → dat.)' },
        { german: 'Er geht ins Kino.', english: 'He is going to the cinema. (in + das → ins)' },
        { german: 'Er ist im Kino.', english: 'He is at the cinema. (in + dem → im)' },
      ],
      quiz: [
        {
          id: 'a1-two-way-prepositions-q1',
          type: 'multiple_choice',
          prompt: '"Das Kind läuft in ___ Garten." (der Garten — movement into)',
          options: ['dem', 'den', 'der'],
          correctAnswer: 'den',
          explanation: 'Movement (Wohin?) after in → accusative. Masculine accusative = den.',
        },
        {
          id: 'a1-two-way-prepositions-q2',
          type: 'multiple_choice',
          prompt: '"Die Katze schläft auf ___ Sofa." (das Sofa — location)',
          options: ['das', 'dem', 'den'],
          correctAnswer: 'dem',
          explanation: 'Location (Wo?) after auf → dative. Neuter dative = dem.',
        },
        { id: 'a1-wechsel-q3', type: 'multiple_choice', prompt: 'Choose: Ich gehe in ___ Küche.', options: ['die', 'der', 'dem'], correctAnswer: 'die', explanation: 'gehen is movement into somewhere — Wohin? — so accusative: in die Küche.' },
        { id: 'a1-wechsel-q4', type: 'multiple_choice', prompt: 'Choose: Ich bin in ___ Küche.', options: ['der', 'die', 'dem'], correctAnswer: 'der', explanation: 'sein describes where you are — Wo? — so dative: in der Küche. Same preposition, different case.' },
        { id: 'a1-wechsel-q5', type: 'multiple_choice', prompt: 'Which question decides the accusative?', options: ['Wohin?', 'Wo?', 'Woher?'], correctAnswer: 'Wohin?', explanation: 'Wohin (where to) → accusative. Wo (where at) → dative.' },
        { id: 'a1-wechsel-q6', type: 'multiple_choice', prompt: 'Name the nine two-way prepositions.', options: ['in, an, auf, über, unter, vor, hinter, neben, zwischen', 'mit, bei, von, zu, aus, nach, seit', 'für, ohne, gegen, um, durch'], correctAnswer: 'in, an, auf, über, unter, vor, hinter, neben, zwischen', explanation: 'All nine are about position in space, which is why they can go either way.' },
        { id: 'a1-wechsel-q7', type: 'multiple_choice', prompt: 'Choose: Ich hänge das Bild an ___ Wand.', options: ['die', 'der', 'dem'], correctAnswer: 'die', explanation: 'hängen with a direct object is movement — you are putting it there — so accusative.' },
        { id: 'a1-wechsel-q8', type: 'multiple_choice', prompt: 'Choose: Das Bild hängt an ___ Wand.', options: ['der', 'die', 'dem'], correctAnswer: 'der', explanation: 'Here it is already hanging: a location, so dative. The verb pair hängen/hängen shows the split clearly.' },
        { id: 'a1-wechsel-q9', type: 'multiple_choice', prompt: 'Which pair signals movement vs location?', options: ['legen / liegen', 'gehen / laufen', 'machen / tun'], correctAnswer: 'legen / liegen', explanation: 'legen puts something down (accusative); liegen describes it lying there (dative). Same for stellen/stehen and setzen/sitzen.' },
        { id: 'a1-wechsel-q10', type: 'fill_blank', prompt: 'Complete: Das Buch liegt auf ___ Tisch.', correctAnswer: 'dem', explanation: 'liegen = location → dative: auf dem Tisch.' },
        { id: 'a1-wechsel-q11', type: 'fill_blank', prompt: 'Complete: Ich lege das Buch auf ___ Tisch.', correctAnswer: 'den', explanation: 'legen = movement → accusative: auf den Tisch.' },
        { id: 'a1-wechsel-q12', type: 'fill_blank', prompt: 'Complete: Wir fahren ___ die Stadt. (in)', correctAnswer: 'in', explanation: 'Movement towards, so in plus accusative.' },
        { id: 'a1-wechsel-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['in die Schule', 'Ich', 'gehe', 'heute'], correctAnswer: ['Ich', 'gehe', 'heute', 'in die Schule'], explanation: 'Movement takes the accusative: in die Schule.' },
        { id: 'a1-wechsel-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['auf dem Tisch', 'Das Buch', 'liegt'], correctAnswer: ['Das Buch', 'liegt', 'auf dem Tisch'], explanation: 'Location takes the dative: auf dem Tisch.' },
      ],
      lesson: {
        overview:
          'Nine prepositions can take either the accusative or the dative, and the case is not decided by the preposition — it is decided by the verb. If something moves to a place, use the accusative. If something is at a place, use the dative. This one distinction accounts for a large share of A1 case errors.',
        coreRule:
          'Wohin? (movement to) → accusative. Wo? (position at) → dative. The nine: in, an, auf, über, unter, vor, hinter, neben, zwischen.',
        detail: [
          'The same preposition goes both ways. Ich gehe in die Küche (moving in, accusative) vs Ich bin in der Küche (already there, dative).',
          'The test is the question the sentence answers. Wohin gehst du? → accusative. Wo bist du? → dative.',
          'Verbs give it away. Movement verbs (gehen, fahren, legen, stellen, hängen with an object) take the accusative; position verbs (sein, bleiben, liegen, stehen, hängen without an object) take the dative.',
          'German has matched verb pairs for exactly this: legen/liegen (lay/lie), stellen/stehen (stand up/stand), setzen/sitzen (set/sit), hängen/hängen. The first of each pair is movement, the second is position.',
          'Common contractions: in dem → im, in das → ins, an dem → am, an das → ans. Ich gehe ins Kino. Ich bin im Kino.',
          'Not every use is literal space — am Montag, im Mai, vor einer Woche are time expressions and take the dative.',
          'The other prepositions do not have this choice: mit, bei, von, zu, aus, nach, seit are always dative; für, ohne, gegen, um, durch are always accusative.',
        ],
        patterns: [
          'Movement: Ich gehe in die Stadt. · Ich lege das Buch auf den Tisch.',
          'Position: Ich bin in der Stadt. · Das Buch liegt auf dem Tisch.',
          'Contractions: ins Kino / im Kino · ans Fenster / am Fenster',
          'Verb pairs: Ich stelle die Flasche auf den Tisch. / Die Flasche steht auf dem Tisch.',
          'Time (always dative): am Montag · im Mai · vor einer Woche',
        ],
        tips: [
          'Ask Wohin? or Wo? before choosing. It takes a second and settles every case.',
          'Learn the verb pairs together — legen/liegen, stellen/stehen — because each pair carries the case with it.',
          'Memorise the nine as a block. Anything not on the list has a fixed case and needs no thought.',
        ],
        comparisons: [
          { concept: 'in die Küche vs. in der Küche', explanation: 'Accusative = going in. Dative = being in. One preposition, two meanings.' },
          { concept: 'legen vs. liegen', explanation: 'legen is what you do to something (accusative); liegen is what it then does (dative). Ich lege es auf den Tisch → Es liegt auf dem Tisch.' },
          { concept: 'Two-way vs. fixed prepositions', explanation: 'Only these nine have a choice. mit/bei/von/zu are always dative; für/ohne/gegen/um/durch always accusative.' },
        ],
        summary: [
          'Nine prepositions: in, an, auf, über, unter, vor, hinter, neben, zwischen.',
          'Wohin? → accusative. Wo? → dative.',
          'The verb decides: movement vs position.',
          'Contractions: ins/im, ans/am. Time expressions are dative.',
        ],
        mistakes: [
          { wrong: 'Ich bin in die Küche.', why: 'sein describes location, so it needs the dative.', right: 'Ich bin in der Küche.' },
          { wrong: 'Ich gehe in der Stadt.', why: 'gehen is movement towards, so accusative.', right: 'Ich gehe in die Stadt.' },
          { wrong: 'Ich lege das Buch auf dem Tisch.', why: 'legen puts something somewhere — movement, accusative.', right: 'Ich lege das Buch auf den Tisch.' },
          { wrong: 'Das Buch liegt auf den Tisch.', why: 'liegen is position, so dative.', right: 'Das Buch liegt auf dem Tisch.' },
        ],
        checks: [
          { question: 'Which question means accusative?', answer: 'Wohin?', explanation: 'Movement to a place.' },
          { question: 'Ich bin ___ der Küche or ___ die Küche?', answer: 'in der Küche', explanation: 'sein is position, so dative.' },
          { question: 'What is the difference between legen and liegen?', answer: 'legen is movement (accusative), liegen is position (dative).', explanation: 'A matched pair.' },
          { question: 'What does in das contract to?', answer: 'ins', explanation: 'And in dem → im.' },
        ],
        recap: [
          { front: 'The nine', back: 'in, an, auf, über, unter, vor, hinter, neben, zwischen' },
          { front: 'Wohin?', back: 'ACCUSATIVE — movement to' },
          { front: 'Wo?', back: 'DATIVE — position at' },
          { front: 'legen / liegen', back: 'put down (akk) / lie there (dat)' },
          { front: 'stellen / stehen', back: 'stand up (akk) / be standing (dat)' },
          { front: 'in das / in dem', back: 'ins / im' },
          { front: 'am Montag, im Mai', back: 'time expressions — always dative' },
        ],
        choices: [
          { question: 'Ich gehe in ___ Küche.', options: ['die', 'der', 'dem'], correctIndex: 0, explanation: 'Movement → accusative.' },
          { question: 'Ich bin in ___ Küche.', options: ['der', 'die', 'dem'], correctIndex: 0, explanation: 'Position → dative.' },
          { question: 'Das Bild hängt an ___ Wand.', options: ['der', 'die', 'dem'], correctIndex: 0, explanation: 'Already hanging → dative.' },
        ],
        blanks: [
          { sentence: 'Das Buch liegt auf ___ Tisch.', answer: 'dem', explanation: 'Position → dative.' },
          { sentence: 'Ich lege das Buch auf ___ Tisch.', answer: 'den', explanation: 'Movement → accusative.' },
          { sentence: 'Wir fahren ___ die Stadt.', answer: 'in', explanation: 'Movement towards.' },
        ],
        builds: [
          { prompt: 'Build: I / am going / into the kitchen', correctAnswer: 'Ich gehe in die Küche.', explanation: 'Movement → accusative.' },
          { prompt: 'Build: the book / is lying / on the table', correctAnswer: 'Das Buch liegt auf dem Tisch.', explanation: 'Position → dative.' },
          { prompt: 'Build: I / am putting / the book / on the table', correctAnswer: 'Ich lege das Buch auf den Tisch.', explanation: 'legen → accusative.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-adjective-predicate',
      level: 'A1',
      category: 'Adjectives',
      title: 'Predicate Adjectives — No Endings',
      summary: 'Adjectives after sein, werden, bleiben take no endings.',
      explanation:
        'When an adjective follows a linking verb like sein (be), werden (become), or bleiben (stay), it is a predicate adjective and has NO inflectional ending. Das Haus ist groß — not großes. This is the simplest adjective use and a reliable starting point before attributive endings.',
      whyItMatters: 'Predicate adjectives are the easiest form to learn first — they cover the majority of descriptive statements at A1 level.',
      quickTip: 'After ist/sind/war/wird — adjective has NO extra ending.',
      commonMistakes: [
        'Adding an ending to predicate adjectives: "Das ist ein großes" is wrong when standing alone.',
        'Confusing predicate adjectives (no ending) with attributive adjectives (need ending).',
        'Adding -e to adjectives after formal Sie: "Sie ist müde" — müde stays the same.',
      ],
      examples: [
        { german: 'Das Haus ist groß.', english: 'The house is large.' },
        { german: 'Die Suppe ist heiß.', english: 'The soup is hot.' },
        { german: 'Er wird berühmt.', english: 'He is becoming famous.' },
        { german: 'Das Kind bleibt ruhig.', english: 'The child stays calm.' },
      ],
      quiz: [
        {
          id: 'a1-adjective-predicate-q1',
          type: 'multiple_choice',
          prompt: 'Which is correct? "Die Stadt ist ___."',
          options: ['schöne', 'schöner', 'schön'],
          correctAnswer: 'schön',
          explanation: 'Predicate adjective after ist — no ending. schön stays schön.',
        },
        {
          id: 'a1-adjective-predicate-q2',
          type: 'fill_blank',
          prompt: 'Das Wetter ist heute sehr ___. (warm)',
          correctAnswer: 'warm',
          explanation: 'After ist, the adjective takes no ending.',
        },
      ],
    }),
    createTopic({
      id: 'a1-adjective-attributive',
      level: 'A1',
      category: 'Adjectives',
      title: 'Attributive Adjective Endings',
      summary: 'Adjectives placed before a noun must agree in gender, number, and case.',
      explanation:
        'When an adjective comes before a noun it takes an inflectional ending. With the definite article (der/die/das) the ending is mostly -e or -en (weak declension). Nominative masculine: der alte Mann. Nominative feminine: die alte Frau. Nominative neuter: das alte Buch. Most other forms take -en.',
      whyItMatters: 'Attributive adjective endings are required in every description using an adjective before a noun — a very common structure.',
      quickTip: 'With definite articles: nominative singular uses -e; everything else mostly uses -en.',
      commonMistakes: [
        'Using -e in all positions instead of -en for non-nominative forms.',
        'Forgetting that indefinite article adjectives (with ein/eine) have slightly different endings.',
        'Omitting the ending entirely and writing "der alt Mann."',
      ],
      examples: [
        { german: 'der alte Mann', english: 'the old man (masc. nominative → -e)' },
        { german: 'die alte Frau', english: 'the old woman (fem. nominative → -e)' },
        { german: 'das alte Buch', english: 'the old book (neut. nominative → -e)' },
        { german: 'Ich sehe den alten Mann.', english: 'I see the old man. (acc. masculine → -en)' },
      ],
      quiz: [
        {
          id: 'a1-adjective-attributive-q1',
          type: 'multiple_choice',
          prompt: '"___ neu___ Lehrer kommt morgen." (masculine nominative)',
          options: ['Der neues', 'Der neue', 'Den neuen'],
          correctAnswer: 'Der neue',
          explanation: 'Masculine nominative with definite article: der + -e ending = der neue Lehrer.',
        },
        {
          id: 'a1-adjective-attributive-q2',
          type: 'fill_blank',
          prompt: 'Ich kaufe das alt___ Buch. (neuter accusative, definite)',
          correctAnswer: 'alte',
          explanation: 'Neuter accusative with definite article uses -e. Wait — neuter nom. and acc. are the same → -e.',
        },
      ],
    }),
    createTopic({
      id: 'a1-numbers',
      level: 'A1',
      category: 'Numbers, Time & Dates',
      title: 'Numbers and Counting',
      summary: 'Learn numbers 0–100 and beyond, including the compound pattern for 21–99.',
      explanation:
        'German numbers 0–12 are unique words. 13–19 follow the pattern: number + zehn (sechzehn, siebzehn). Multiples of 10 end in -zig (zwanzig, dreißig — note ß). Compound numbers 21–99 say the unit before the ten, joined with -und-: einundzwanzig (21), zweiundvierzig (42). Hundreds: hundert, tausend, eine Million.',
      whyItMatters: 'Numbers are needed for prices, phone numbers, addresses, dates, times, and quantities from your very first day.',
      quickTip: 'For 21–99: say the ones digit first + und + the tens digit: 35 = fünfunddreißig.',
      commonMistakes: [
        'Saying zwanzig-ein instead of einundzwanzig.',
        'Misspelling dreißig with a z instead of ß.',
        'Confusing sieben (7) and siebzehn (17) or siebzig (70) in fast speech.',
      ],
      examples: [
        { german: 'Ich bin siebenundzwanzig Jahre alt.', english: 'I am 27 years old.' },
        { german: 'Das kostet neunzehn Euro.', english: 'That costs 19 euros.' },
        { german: 'Es gibt dreißig Tage im September.', english: 'There are 30 days in September.' },
        { german: 'Meine Telefonnummer endet auf zweiundvierzig.', english: 'My phone number ends in 42.' },
      ],
      quiz: [
        {
          id: 'a1-numbers-q1',
          type: 'multiple_choice',
          prompt: 'How do you say 35 in German?',
          options: ['dreißigfünf', 'fünfunddreißig', 'fünfdreißig'],
          correctAnswer: 'fünfunddreißig',
          explanation: 'For 21–99: ones first + und + tens: fünf + und + dreißig = fünfunddreißig.',
        },
        {
          id: 'a1-numbers-q2',
          type: 'fill_blank',
          prompt: 'Das kostet ___ Euro. (19)',
          correctAnswer: 'neunzehn',
          explanation: '9 (neun) + zehn = neunzehn.',
        },
        { id: 'a1-num-q3', type: 'multiple_choice', prompt: 'How do you say 27?', options: ['siebenundzwanzig', 'zwanzigundsieben', 'zwanzigsieben'], correctAnswer: 'siebenundzwanzig', explanation: 'German says the units FIRST: seven-and-twenty. Writing digits in the order you hear them gives 72.' },
        { id: 'a1-num-q4', type: 'multiple_choice', prompt: 'What number is "vierundachtzig"?', options: ['84', '48', '448'], correctAnswer: '84', explanation: 'vier (4) und achtzig (80) = 84. The small number is spoken first but written last.' },
        { id: 'a1-num-q5', type: 'multiple_choice', prompt: 'How is €4,99 normally said?', options: ['vier neunundneunzig', 'vier Komma neun neun', 'vier Punkt neunundneunzig'], correctAnswer: 'vier neunundneunzig', explanation: 'Prices drop the Euro and the comma: vier neunundneunzig.' },
        { id: 'a1-num-q6', type: 'multiple_choice', prompt: 'How do you say the decimal 3,5?', options: ['drei Komma fünf', 'drei Punkt fünf', 'drei und fünf'], correctAnswer: 'drei Komma fünf', explanation: 'German uses a comma where English uses a decimal point — and says Komma.' },
        { id: 'a1-num-q7', type: 'multiple_choice', prompt: 'How are phone numbers usually read out?', options: ['In pairs', 'Digit by digit only', 'As one long number'], correctAnswer: 'In pairs', explanation: '0221 445566 is often read as null zwo zwo eins, vierundvierzig fünfundfünfzig sechsundsechzig.' },
        { id: 'a1-num-q8', type: 'multiple_choice', prompt: 'Why do Germans sometimes say "zwo" instead of "zwei"?', options: ['To avoid confusion with drei', 'It is more formal', 'It means twice'], correctAnswer: 'To avoid confusion with drei', explanation: 'zwei and drei sound alike on a bad line, so zwo is used for clarity on the phone.' },
        { id: 'a1-num-q9', type: 'multiple_choice', prompt: 'What is 1.000.000 in German?', options: ['eine Million', 'ein Million', 'eine Millionen'], correctAnswer: 'eine Million', explanation: 'Million is a feminine noun and is written separately — unlike hundert and tausend.' },
        { id: 'a1-num-q10', type: 'fill_blank', prompt: 'Write in words: 42', correctAnswer: 'zweiundvierzig', explanation: 'Units first: two-and-forty.' },
        { id: 'a1-num-q11', type: 'fill_blank', prompt: 'Write in words: 100', correctAnswer: 'hundert', explanation: 'einhundert is also correct, but hundert alone is usual.' },
        { id: 'a1-num-q12', type: 'fill_blank', prompt: 'Write in words: 365', correctAnswer: 'dreihundertfünfundsechzig', explanation: 'Hundreds first, then units, then tens — all as one word.' },
        { id: 'a1-num-q13', type: 'multiple_choice', prompt: 'How do you write German numbers under a million?', options: ['As one word', 'With spaces', 'With hyphens'], correctAnswer: 'As one word', explanation: 'dreihundertfünfundsechzig is a single word, however long it gets.' },
        { id: 'a1-num-q14', type: 'multiple_choice', prompt: 'What is the ordinal for 3 (as in 3rd May)?', options: ['dritte', 'dreite', 'dreiste'], correctAnswer: 'dritte', explanation: 'Ordinals add -te up to 19 and -ste from 20, but erste, dritte and siebte are irregular.' },
      ],
      lesson: {
        overview:
          'German numbers are regular in construction but spoken in an order that no other major European language uses for everything: the units come before the tens. Getting that reversal automatic is the whole job, because it affects prices, ages, addresses and phone numbers every single day.',
        coreRule:
          'Units before tens, joined by und, written as one word: 27 = siebenundzwanzig (seven-and-twenty).',
        detail: [
          '1–12 are individual words; 13–19 are unit + zehn: dreizehn, vierzehn, neunzehn. Note sechzehn and siebzehn drop a letter.',
          'From 21 upwards the units come first: einundzwanzig, zweiundzwanzig, dreiundzwanzig. This is the single most consequential fact in the topic.',
          'The practical danger is writing digits in the order you hear them. Hearing siebenundzwanzig and writing 72 is the classic error, and it happens with prices and house numbers constantly.',
          'Everything below a million is written as one word, no matter how long: dreihundertfünfundsechzig.',
          'Prices drop both the currency and the comma: €4,99 is vier neunundneunzig. €12,50 is zwölf fünfzig.',
          'German uses a comma for decimals and says Komma: 3,5 = drei Komma fünf. The thousands separator is a full stop: 1.000.',
          'Phone numbers are usually read in pairs, and zwo often replaces zwei so it cannot be confused with drei on a bad line.',
          'Ordinals add -te up to 19 and -ste from 20: der vierte, der zwanzigste. erste, dritte and siebte are irregular and are the ones you need most for dates.',
        ],
        patterns: [
          '13–19: dreizehn · vierzehn · sechzehn · siebzehn · neunzehn',
          '20+: einundzwanzig · siebenundzwanzig · vierundachtzig',
          'Hundreds: hundert · dreihundert · dreihundertfünfundsechzig',
          'Prices: vier neunundneunzig · zwölf fünfzig',
          'Decimals: drei Komma fünf',
          'Ordinals: der erste · der dritte · der siebte · der zwanzigste',
        ],
        tips: [
          'When you hear a two-digit number, wait for the whole word before writing anything. Half of it arrives in the wrong order.',
          'Practise with real prices and house numbers rather than counting from one — that is where the reversal actually bites.',
          'Learn zwo now. You will meet it the first time you give a phone number.',
        ],
        comparisons: [
          { concept: 'German vs. English order', explanation: 'English says twenty-seven, German says seven-and-twenty. Only the order differs, but it changes what you write down.' },
          { concept: 'Komma vs. Punkt', explanation: 'German 1.000,50 is English 1,000.50. The two separators are swapped.' },
          { concept: 'zwei vs. zwo', explanation: 'Same number. zwo exists purely to keep it distinct from drei when the line is poor.' },
        ],
        summary: [
          'Units before tens, joined by und.',
          'One word below a million.',
          'Prices drop the comma: vier neunundneunzig.',
          'Comma for decimals, full stop for thousands.',
        ],
        mistakes: [
          { wrong: 'Hearing siebenundzwanzig and writing 72.', why: 'The units are spoken first but written last.', right: '27' },
          { wrong: 'zwanzigundsieben', why: 'The unit comes first: seven-and-twenty.', right: 'siebenundzwanzig' },
          { wrong: 'drei Punkt fünf (for 3,5)', why: 'German uses a comma and says Komma.', right: 'drei Komma fünf' },
          { wrong: 'ein Million', why: 'Million is a feminine noun: eine Million.', right: 'eine Million' },
        ],
        checks: [
          { question: 'How do you say 27?', answer: 'siebenundzwanzig', explanation: 'Units first.' },
          { question: 'What is vierundachtzig?', answer: '84', explanation: 'four-and-eighty.' },
          { question: 'How is €4,99 said?', answer: 'vier neunundneunzig', explanation: 'No Euro, no Komma.' },
          { question: 'Why say zwo?', answer: 'To avoid confusion with drei.', explanation: 'Used on the phone.' },
        ],
        recap: [
          { front: '27', back: 'siebenundzwanzig — units FIRST' },
          { front: '84', back: 'vierundachtzig' },
          { front: '€4,99', back: 'vier neunundneunzig' },
          { front: '3,5', back: 'drei Komma fünf' },
          { front: '1.000', back: 'full stop = thousands separator' },
          { front: 'zwo', back: 'zwei, said clearly on the phone' },
          { front: '3rd', back: 'der dritte — irregular' },
        ],
        choices: [
          { question: 'How do you say 27?', options: ['siebenundzwanzig', 'zwanzigundsieben', 'zwanzigsieben'], correctIndex: 0, explanation: 'Units first.' },
          { question: 'What number is vierundachtzig?', options: ['84', '48', '448'], correctIndex: 0, explanation: 'four-and-eighty.' },
          { question: 'How is €4,99 normally said?', options: ['vier neunundneunzig', 'vier Komma neun neun', 'vier Punkt neunundneunzig'], correctIndex: 0, explanation: 'Prices drop the comma.' },
        ],
        blanks: [
          { sentence: 'Write in words: 42', answer: 'zweiundvierzig', explanation: 'Units first.' },
          { sentence: 'Write in words: 100', answer: 'hundert', explanation: 'einhundert is also possible.' },
          { sentence: 'Write in words: 365', answer: 'dreihundertfünfundsechzig', explanation: 'One word.' },
        ],
        builds: [
          { prompt: 'Build: that / costs / 4,99 euros (spoken)', correctAnswer: 'Das kostet vier neunundneunzig.', explanation: 'Prices drop the comma.' },
          { prompt: 'Build: I / am / 27 years old', correctAnswer: 'Ich bin siebenundzwanzig Jahre alt.', explanation: 'Units first, and age takes sein.' },
          { prompt: 'Build: I / live / at number 84', correctAnswer: 'Ich wohne in Nummer vierundachtzig.', explanation: 'four-and-eighty.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-time-clock',
      level: 'A1',
      category: 'Numbers, Time & Dates',
      title: 'Telling the Time',
      summary: 'Ask and answer "Wie spät ist es?" using official and colloquial time expressions.',
      explanation:
        'Official time uses 24-hour clock: Es ist vierzehn Uhr dreißig (14:30). Colloquial time uses half and quarter expressions: halb drei (2:30 — half TO three), Viertel nach zwei (2:15), Viertel vor drei (2:45). To ask: Wie spät ist es? or Wie viel Uhr ist es?',
      whyItMatters: 'Telling and understanding the time is essential for appointments, transport, and daily planning.',
      quickTip: 'halb drei = 2:30, NOT 3:30. Half three means half of the third hour is done — this trips up almost every English speaker.',
      commonMistakes: [
        'Interpreting halb drei as 3:30 instead of 2:30.',
        'Saying Viertel zwei instead of Viertel nach zwei (2:15).',
        'Mixing up vor (before) and nach (after) in time expressions.',
      ],
      examples: [
        { german: 'Es ist drei Uhr.', english: 'It is 3 o\'clock.' },
        { german: 'Es ist Viertel nach acht.', english: 'It is quarter past eight. (8:15)' },
        { german: 'Es ist halb neun.', english: 'It is half past eight. (8:30)' },
        { german: 'Es ist Viertel vor zehn.', english: 'It is quarter to ten. (9:45)' },
      ],
      quiz: [
        {
          id: 'a1-time-clock-q1',
          type: 'multiple_choice',
          prompt: 'What time is "halb vier"?',
          options: ['4:30', '3:30', '4:15'],
          correctAnswer: '3:30',
          explanation: 'halb vier = half past three = 3:30. It means half the fourth hour has passed.',
        },
        {
          id: 'a1-time-clock-q2',
          type: 'fill_blank',
          prompt: 'Viertel ___ sieben = 6:45.',
          correctAnswer: 'vor',
          explanation: 'Viertel vor sieben = quarter TO seven = 6:45.',
        },
        { id: 'a1-time-q3', type: 'multiple_choice', prompt: 'What time is "halb drei"?', options: ['2:30', '3:30', '2:00'], correctAnswer: '2:30', explanation: 'German counts FORWARD to the next hour: halb drei is half way TO three, so 2:30. This is the single biggest trap in the topic.' },
        { id: 'a1-time-q4', type: 'multiple_choice', prompt: 'How do you say 7:30?', options: ['halb acht', 'halb sieben', 'sieben halb'], correctAnswer: 'halb acht', explanation: 'Half way to eight. English says half past seven; German names the hour ahead.' },
        { id: 'a1-time-q5', type: 'multiple_choice', prompt: 'Which preposition goes with a clock time?', options: ['um', 'am', 'im'], correctAnswer: 'um', explanation: 'um acht Uhr. am is for days, im for months.' },
        { id: 'a1-time-q6', type: 'multiple_choice', prompt: 'How do you ask the time?', options: ['Wie spät ist es?', 'Was ist die Zeit?', 'Wie ist die Uhr?'], correctAnswer: 'Wie spät ist es?', explanation: 'Or Wie viel Uhr ist es? A literal translation of "what is the time" does not work.' },
        { id: 'a1-time-q7', type: 'multiple_choice', prompt: 'What is 14:15 in official time?', options: ['vierzehn Uhr fünfzehn', 'Viertel nach zwei', 'zwei Uhr fünfzehn'], correctAnswer: 'vierzehn Uhr fünfzehn', explanation: 'Timetables and announcements use the 24-hour clock. In conversation you would say Viertel nach zwei.' },
        { id: 'a1-time-q8', type: 'multiple_choice', prompt: 'What does "gegen acht" mean?', options: ['around eight', 'exactly at eight', 'before eight'], correctAnswer: 'around eight', explanation: 'gegen = approximately. um is exact, ab means from then on.' },
        { id: 'a1-time-q9', type: 'multiple_choice', prompt: 'What is 8:45?', options: ['Viertel vor neun', 'Viertel nach acht', 'halb neun'], correctAnswer: 'Viertel vor neun', explanation: 'Quarter to nine. Note the hour named is the one ahead.' },
        { id: 'a1-time-q10', type: 'fill_blank', prompt: 'Complete: Der Zug fährt ___ 9 Uhr.', correctAnswer: 'um', explanation: 'Clock times take um.' },
        { id: 'a1-time-q11', type: 'fill_blank', prompt: 'What time is halb sechs? (digits)', correctAnswer: '5:30', explanation: 'Half way to six.' },
        { id: 'a1-time-q12', type: 'fill_blank', prompt: 'Complete: Es ist Viertel ___ drei. (3:15)', correctAnswer: 'nach', explanation: 'Quarter past three.' },
        { id: 'a1-time-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['um acht Uhr', 'Ich', 'auf', 'stehe'], correctAnswer: ['Ich', 'stehe', 'um acht Uhr', 'auf'], explanation: 'Time in the middle, separable prefix last.' },
        { id: 'a1-time-q14', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['es', 'Wie spät', 'ist'], correctAnswer: ['Wie spät', 'ist', 'es'], explanation: 'Wie spät is one question phrase in position 1.' },
      ],
      lesson: {
        overview:
          'Telling the time in German is straightforward except for one thing, and that thing catches almost everyone: halb counts forward to the next hour. halb drei is 2:30, not 3:30. Everything else in the topic is a small set of fixed phrases.',
        coreRule:
          'um + time. Viertel nach = quarter past · Viertel vor = quarter to · halb + the NEXT hour = half past the current one.',
        detail: [
          'halb names the hour you are heading towards: halb drei = 2:30, halb acht = 7:30. English names the hour just passed, which is why this reverses.',
          'Viertel nach and Viertel vor work as expected: Viertel nach drei = 3:15, Viertel vor drei = 2:45.',
          'Minutes can be given plainly: zehn nach vier (4:10), zwanzig vor sechs (5:40).',
          'Clock times take um: Der Zug fährt um neun Uhr. Days take am, months take im.',
          'gegen means approximately (gegen acht = around eight), ab means from that time on (ab acht = from eight onwards).',
          'Timetables, announcements and appointments use the 24-hour clock, read plainly: 14:15 is vierzehn Uhr fünfzehn. In conversation the 12-hour forms are normal.',
          'To ask the time: Wie spät ist es? or Wie viel Uhr ist es? A literal translation of "what is the time" does not exist.',
          'For part of the day, add morgens, mittags, nachmittags, abends or nachts: um acht Uhr abends.',
        ],
        patterns: [
          'Full: Es ist drei Uhr.',
          'Quarter: Viertel nach drei (3:15) · Viertel vor drei (2:45)',
          'Half: halb drei (2:30) · halb acht (7:30)',
          'Minutes: zehn nach vier · zwanzig vor sechs',
          'Official: vierzehn Uhr fünfzehn (14:15)',
          'Asking: Wie spät ist es? · Um wie viel Uhr?',
        ],
        tips: [
          'Whenever you hear halb, add nothing to the hour named — subtract thirty minutes from it. halb neun is 8:30.',
          'Learn um for clock times and am for days as a pair; they are the two you will use hourly.',
          'If you are unsure, the 24-hour form is always safe: neunzehn Uhr dreißig cannot be misunderstood.',
        ],
        comparisons: [
          { concept: 'halb drei vs. half past three', explanation: 'German looks forward, English looks back. halb drei is 2:30, half past three is 3:30 — a whole hour apart.' },
          { concept: 'um vs. am vs. im', explanation: 'um acht Uhr (clock) · am Montag (day) · im Mai (month).' },
          { concept: 'um vs. gegen vs. ab', explanation: 'um is exact, gegen is approximate, ab means from that point onward.' },
        ],
        summary: [
          'halb + the NEXT hour: halb drei = 2:30.',
          'Viertel nach / Viertel vor as expected.',
          'Clock times take um.',
          '24-hour clock for timetables and appointments.',
        ],
        mistakes: [
          { wrong: 'halb drei = 3:30', why: 'German counts forward to the coming hour.', right: 'halb drei = 2:30' },
          { wrong: 'Der Zug fährt am neun Uhr.', why: 'Clock times take um.', right: 'Der Zug fährt um neun Uhr.' },
          { wrong: 'Was ist die Zeit?', why: 'A literal translation that is not used in German.', right: 'Wie spät ist es?' },
          { wrong: 'Viertel vor drei = 3:45', why: 'vor means before the hour named.', right: 'Viertel vor drei = 2:45' },
        ],
        checks: [
          { question: 'What time is halb drei?', answer: '2:30', explanation: 'Half way TO three.' },
          { question: 'How do you say 7:30?', answer: 'halb acht', explanation: 'Half way to eight.' },
          { question: 'Which preposition goes with a clock time?', answer: 'um', explanation: 'um acht Uhr.' },
          { question: 'How do you ask the time?', answer: 'Wie spät ist es?', explanation: 'Or Wie viel Uhr ist es?' },
        ],
        recap: [
          { front: 'halb drei', back: '2:30 — counts FORWARD' },
          { front: 'halb acht', back: '7:30' },
          { front: 'Viertel nach drei', back: '3:15' },
          { front: 'Viertel vor drei', back: '2:45' },
          { front: 'um / am / im', back: 'clock / day / month' },
          { front: 'gegen acht', back: 'around eight' },
          { front: 'Wie spät ist es?', back: 'what time is it?' },
        ],
        choices: [
          { question: 'What time is "halb drei"?', options: ['2:30', '3:30', '2:00'], correctIndex: 0, explanation: 'Counts forward.' },
          { question: 'Which preposition goes with a clock time?', options: ['um', 'am', 'im'], correctIndex: 0, explanation: 'um acht Uhr.' },
          { question: 'What does "gegen acht" mean?', options: ['around eight', 'exactly eight', 'before eight'], correctIndex: 0, explanation: 'Approximate.' },
        ],
        blanks: [
          { sentence: 'Der Zug fährt ___ 9 Uhr.', answer: 'um', explanation: 'Clock times take um.' },
          { sentence: 'What time is halb sechs? (digits)', answer: '5:30', explanation: 'Half way to six.' },
          { sentence: 'Es ist Viertel ___ drei. (3:15)', answer: 'nach', explanation: 'Quarter past.' },
        ],
        builds: [
          { prompt: 'Build: I / get up / at eight', correctAnswer: 'Ich stehe um acht Uhr auf.', explanation: 'um for the clock, prefix last.' },
          { prompt: 'Build: what time / is / it', correctAnswer: 'Wie spät ist es?', explanation: 'Fixed question.' },
          { prompt: 'Build: the film / starts / at half past seven', correctAnswer: 'Der Film fängt um halb acht an.', explanation: 'halb acht = 7:30.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-dates-days',
      level: 'A1',
      category: 'Numbers, Time & Dates',
      title: 'Days, Months, and Dates',
      summary: 'Name the days of the week and months, and express dates using ordinal numbers.',
      explanation:
        'Days: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag. Months: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember. Dates use ordinal numbers: am ersten (1st), zweiten (2nd), dritten (3rd), vierten (4th)... zwanzigsten (20th), einundzwanzigsten (21st). All take dative after am.',
      whyItMatters: 'Dates and days are needed for every appointment, travel booking, and social plan.',
      quickTip: 'Written dates use a period after the number: 1. Januar. Spoken: am ersten Januar.',
      commonMistakes: [
        'Saying am erste instead of am ersten — the -en ending is required after am.',
        'Using falsche ordinals: saying dritt instead of dritten.',
        'Forgetting that März has an umlaut and special spelling.',
      ],
      examples: [
        { german: 'Heute ist Montag, der erste März.', english: 'Today is Monday, the 1st of March.' },
        { german: 'Mein Geburtstag ist am fünfzehnten Juli.', english: 'My birthday is on the 15th of July.' },
        { german: 'Wir treffen uns am Freitag.', english: 'We are meeting on Friday.' },
        { german: 'Das Konzert ist am dritten Oktober.', english: 'The concert is on the 3rd of October.' },
      ],
      quiz: [
        {
          id: 'a1-dates-days-q1',
          type: 'multiple_choice',
          prompt: 'How do you say "on the 1st of January"?',
          options: ['am erste Januar', 'am ersten Januar', 'den ersten Januar'],
          correctAnswer: 'am ersten Januar',
          explanation: 'am + ordinal in dative: am ersten (not erste — the -en ending is required).',
        },
        {
          id: 'a1-dates-days-q2',
          type: 'fill_blank',
          prompt: 'Heute ist ___. (Wednesday)',
          correctAnswer: 'Mittwoch',
          explanation: 'Wednesday in German is Mittwoch.',
        },
      ],
    }),
    createTopic({
      id: 'a1-es-gibt',
      level: 'A1',
      category: 'Useful Expressions',
      title: 'es gibt — There Is / There Are',
      summary: 'es gibt + accusative is the fixed expression for "there is" or "there are."',
      explanation:
        'es gibt never changes form — it does not agree with the noun following it. The noun after es gibt is always in the accusative case. It can refer to a single thing (es gibt einen Park) or multiple things (es gibt Parkplätze). The negative is es gibt kein/keine.',
      whyItMatters: 'es gibt is one of the most used phrases for describing places, availability, and existence — essential from day one.',
      quickTip: 'es gibt + accusative. Always. The verb never changes to es geben or es sind.',
      commonMistakes: [
        'Changing es gibt to agree with a plural noun: "es geben" is wrong.',
        'Using nominative after es gibt instead of accusative.',
        'Confusing es gibt (existence) with es ist/sind (pointing to something specific).',
      ],
      examples: [
        { german: 'Es gibt einen Park in der Nähe.', english: 'There is a park nearby.' },
        { german: 'Es gibt viele gute Restaurants hier.', english: 'There are many good restaurants here.' },
        { german: 'Gibt es einen Arzt hier?', english: 'Is there a doctor here?' },
        { german: 'Es gibt kein WLAN hier.', english: 'There is no Wi-Fi here.' },
      ],
      quiz: [
        {
          id: 'a1-es-gibt-q1',
          type: 'multiple_choice',
          prompt: '"Es ___ heute keine freien Plätze."',
          options: ['geben', 'gibt', 'sind'],
          correctAnswer: 'gibt',
          explanation: 'es gibt never changes — even with plural nouns, the verb stays gibt.',
        },
        {
          id: 'a1-es-gibt-q2',
          type: 'fill_blank',
          prompt: 'Es gibt ___ Supermarkt in der Nähe. (einen — masculine)',
          correctAnswer: 'einen',
          explanation: 'After es gibt, the noun is in accusative. Masculine accusative indefinite = einen.',
        },
      ],
    }),
    createTopic({
      id: 'a1-man',
      level: 'A1',
      category: 'Pronouns',
      title: 'man — Impersonal Subject',
      summary: 'man means "one / people in general" and always takes a third-person singular verb.',
      explanation:
        'man is an impersonal pronoun used for general statements about what people do, what is customary, or what is allowed. It always takes the same verb form as er/sie/es. It is equivalent to English "you" or "one" in general statements and is very common in everyday German.',
      whyItMatters: 'man is used constantly for giving advice, describing customs, and making general observations — learning it unlocks a huge range of natural phrases.',
      quickTip: 'man + verb in 3rd-person singular. Never "men," never plural verb.',
      commonMistakes: [
        'Using the plural verb form with man: "Man können" is wrong — use "Man kann."',
        'Confusing man (impersonal) with Mann (man, the masculine noun).',
        'Overusing man where a specific subject would be more natural.',
      ],
      examples: [
        { german: 'Man lernt Deutsch, indem man täglich übt.', english: 'You learn German by practising daily.' },
        { german: 'Hier kann man gut essen.', english: 'You can eat well here.' },
        { german: 'Man darf hier nicht parken.', english: 'One is not allowed to park here.' },
        { german: 'Was macht man in so einer Situation?', english: 'What does one do in such a situation?' },
      ],
      quiz: [
        {
          id: 'a1-man-q1',
          type: 'multiple_choice',
          prompt: '"In Deutschland ___ man pünktlich sein."',
          options: ['müssen', 'muss', 'musst'],
          correctAnswer: 'muss',
          explanation: 'man always takes the 3rd-person singular verb form: muss.',
        },
        {
          id: 'a1-man-q2',
          type: 'fill_blank',
          prompt: 'Hier ___ man gut einkaufen.',
          correctAnswer: 'kann',
          explanation: 'können conjugated for man (3rd-person singular) = kann.',
        },
      ],
    }),
    createTopic({
      id: 'a1-dative-intro',
      level: 'A1',
      category: 'Cases',
      title: 'Introduction to the Dative Case',
      summary: 'The dative marks the indirect object and is required after dative prepositions and certain verbs.',
      explanation:
        'The dative case answers "to whom?" or "for whom?" It marks the recipient or beneficiary of an action. Articles change: masculine/neuter dem, feminine der, plural den (+ -n added to nouns). Dative is also required after dative prepositions (mit, von, zu, aus, bei, nach, seit) and certain verbs (helfen, danken, gefallen).',
      whyItMatters: 'Dative is the third pillar of the German case system and is needed for everyday verbs, prepositions, and indirect objects.',
      quickTip: 'The key dative marker is dem for masculine/neuter and der for feminine. Think: "dem signals dative."',
      commonMistakes: [
        'Using accusative den instead of dative dem for masculine indirect objects.',
        'Forgetting dative after verbs like helfen, danken, and gefallen.',
        'Mixing up der (feminine dative) with der (masculine nominative).',
      ],
      examples: [
        { german: 'Ich helfe meinem Bruder.', english: 'I am helping my brother. (dative)' },
        { german: 'Sie dankt ihrer Lehrerin.', english: 'She thanks her teacher. (dative)' },
        { german: 'Wir geben dem Kind ein Geschenk.', english: 'We give the child a gift. (indirect object)' },
        { german: 'Das gefällt mir sehr.', english: 'I like that very much. (mir = dative)' },
      ],
      quiz: [
        {
          id: 'a1-dative-intro-q1',
          type: 'multiple_choice',
          prompt: '"Ich helfe ___ Bruder." (masculine dative)',
          options: ['mein', 'meinen', 'meinem'],
          correctAnswer: 'meinem',
          explanation: 'helfen takes dative. Masculine dative possessive article = meinem.',
        },
        {
          id: 'a1-dative-intro-q2',
          type: 'fill_blank',
          prompt: 'Das Buch gehört ___ Lehrerin. (der Lehrerin — feminine dative)',
          correctAnswer: 'der',
          explanation: 'Feminine dative definite article = der.',
        },
        { id: 'a1-dat-q3', type: 'multiple_choice', prompt: 'Which question finds the dative?', options: ['Wem?', 'Wen?', 'Wer?'], correctAnswer: 'Wem?', explanation: 'Wem gibst du das Buch? — the answer is the dative object.' },
        { id: 'a1-dat-q4', type: 'multiple_choice', prompt: 'What are the dative articles?', options: ['dem · der · dem · den', 'den · die · das · die', 'der · die · das · die'], correctAnswer: 'dem · der · dem · den', explanation: 'The dative is the only case that changes ALL four — which is why it feels harder.' },
        { id: 'a1-dat-q5', type: 'multiple_choice', prompt: 'Careful: which is the DATIVE feminine article?', options: ['der', 'die', 'dem'], correctAnswer: 'der', explanation: 'der looks masculine-nominative but is also feminine-dative. Context decides which it is.' },
        { id: 'a1-dat-q6', type: 'multiple_choice', prompt: 'Choose: Ich gebe ___ Kind ein Buch.', options: ['dem', 'das', 'den'], correctAnswer: 'dem', explanation: 'The receiver is dative: dem Kind.' },
        { id: 'a1-dat-q7', type: 'multiple_choice', prompt: 'In "Ich gebe dem Mann das Buch", which is dative and which accusative?', options: ['dem Mann dative, das Buch accusative', 'the other way round', 'both dative'], correctAnswer: 'dem Mann dative, das Buch accusative', explanation: 'The person receiving is dative; the thing given is accusative.' },
        { id: 'a1-dat-q8', type: 'multiple_choice', prompt: 'What extra letter do plural nouns take in the dative?', options: ['-n', '-s', '-e'], correctAnswer: '-n', explanation: 'mit den Kindern, mit den Freunden — unless the plural already ends in -n or -s.' },
        { id: 'a1-dat-q9', type: 'multiple_choice', prompt: 'Which group always takes the dative?', options: ['mit, bei, von, zu, aus, nach, seit', 'für, ohne, gegen', 'in, an, auf'], correctAnswer: 'mit, bei, von, zu, aus, nach, seit', explanation: 'These prepositions are the most frequent reason a beginner meets the dative at all.' },
        { id: 'a1-dat-q10', type: 'fill_blank', prompt: 'Complete: Ich helfe ___ Frau.', correctAnswer: 'der', explanation: 'helfen takes the dative; feminine dative is der.' },
        { id: 'a1-dat-q11', type: 'fill_blank', prompt: 'Complete: Ich fahre mit ___ Bus.', correctAnswer: 'dem', explanation: 'mit is always dative.' },
        { id: 'a1-dat-q12', type: 'fill_blank', prompt: 'Complete: Ich spiele mit ___ Kindern.', correctAnswer: 'den', explanation: 'Dative plural article den, and the noun adds -n.' },
        { id: 'a1-dat-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['das Buch', 'Ich', 'dem Mann', 'gebe'], correctAnswer: ['Ich', 'gebe', 'dem Mann', 'das Buch'], explanation: 'Two noun objects: dative before accusative.' },
        { id: 'a1-dat-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['der Frau', 'Ich', 'helfe'], correctAnswer: ['Ich', 'helfe', 'der Frau'], explanation: 'helfen takes a dative object.' },
      ],
      lesson: {
        overview:
          'The dative marks the receiver — the person something is given, said or done to. It is the case beginners meet most often through prepositions, and the only one that changes all four articles, which is why it feels like more work than the accusative.',
        coreRule:
          'dem (m) · der (f) · dem (n) · den + -n on the noun (pl). Find it by asking Wem?',
        detail: [
          'The dative answers Wem? — to whom. Wem gibst du das Buch? — dem Mann.',
          'All four articles change: der→dem, die→der, das→dem, die→den. The accusative changes only the masculine, which is why the dative takes longer to settle.',
          'The trap is that der appears twice in the system: as masculine nominative AND as feminine dative. Ich helfe der Frau is dative even though der looks masculine.',
          'In the dative plural the noun itself takes an extra -n: mit den Kindern, mit den Freunden — unless the plural already ends in -n or -s.',
          'Three things put a noun in the dative: a dative verb (helfen, danken, gehören, gefallen), a dative preposition (mit, bei, von, zu, aus, nach, seit), or being the receiver alongside an accusative object.',
          'With two objects the person is dative and the thing accusative: Ich gebe dem Mann das Buch.',
          'ein-words follow the same shape: einem Mann, einer Frau, einem Kind, meinen Eltern.',
          'Pronouns have their own dative forms: mir, dir, ihm, ihr, uns, euch, ihnen.',
        ],
        patterns: [
          'Receiver: Ich gebe dem Mann das Buch.',
          'Dative verb: Ich helfe der Frau. · Das gehört dem Kind.',
          'Preposition: mit dem Bus · bei der Arbeit · zu dem (zum) Arzt',
          'Plural: mit den Kindern · mit den Freunden',
          'Pronoun: Kannst du mir helfen?',
        ],
        tips: [
          'Ask Wem? If the answer is a person receiving something, it is dative.',
          'Watch for der doing double duty. If the noun is feminine and something is being done to her, der is dative.',
          'Learn the dative through the prepositions first — mit, bei, von, zu are so frequent that the endings become automatic.',
        ],
        comparisons: [
          { concept: 'Dative vs. accusative', explanation: 'Wem? vs Wen? The dative receives, the accusative is acted on. Ich gebe dem Mann (dative) das Buch (accusative).' },
          { concept: 'der (nominative) vs. der (dative)', explanation: 'Same word, two jobs: der Mann (masculine subject) vs der Frau (feminine dative).' },
          { concept: 'Article changes', explanation: 'Accusative changes one form; dative changes all four. That difference is the whole reason it feels harder.' },
        ],
        summary: [
          'dem · der · dem · den (+ -n on plural nouns).',
          'Found by asking Wem?',
          'Triggered by dative verbs, dative prepositions, or a receiver.',
          'Person dative, thing accusative when both appear.',
        ],
        mistakes: [
          { wrong: 'Ich helfe die Frau.', why: 'helfen takes the dative: der Frau.', right: 'Ich helfe der Frau.' },
          { wrong: 'Ich fahre mit den Bus.', why: 'mit is dative: dem Bus.', right: 'Ich fahre mit dem Bus.' },
          { wrong: 'Ich spiele mit den Kinder.', why: 'The dative plural adds -n to the noun.', right: 'Ich spiele mit den Kindern.' },
          { wrong: 'Ich gebe das Buch den Mann.', why: 'The receiver takes the dative: dem Mann.', right: 'Ich gebe dem Mann das Buch.' },
        ],
        checks: [
          { question: 'Which question finds the dative?', answer: 'Wem?', explanation: 'To whom.' },
          { question: 'What are the four dative articles?', answer: 'dem, der, dem, den.', explanation: 'All four change.' },
          { question: 'What happens to plural nouns in the dative?', answer: 'They add -n.', explanation: 'mit den Kindern.' },
          { question: 'Why is der confusing?', answer: 'It is masculine nominative AND feminine dative.', explanation: 'Context decides.' },
        ],
        recap: [
          { front: 'Dative articles', back: 'dem · der · dem · den' },
          { front: 'Test question', back: 'Wem?' },
          { front: 'der Frau', back: 'feminine DATIVE — not masculine' },
          { front: 'Plural noun', back: 'adds -n — den Kindern' },
          { front: 'Dative verbs', back: 'helfen, danken, gehören, gefallen' },
          { front: 'Dative prepositions', back: 'mit, bei, von, zu, aus, nach, seit' },
          { front: 'Two objects', back: 'person dative, thing accusative' },
        ],
        choices: [
          { question: 'Which question finds the dative?', options: ['Wem?', 'Wen?', 'Wer?'], correctIndex: 0, explanation: 'To whom.' },
          { question: 'Which is the DATIVE feminine article?', options: ['der', 'die', 'dem'], correctIndex: 0, explanation: 'der does double duty.' },
          { question: 'Ich gebe ___ Kind ein Buch.', options: ['dem', 'das', 'den'], correctIndex: 0, explanation: 'Receiver is dative.' },
        ],
        blanks: [
          { sentence: 'Ich helfe ___ Frau.', answer: 'der', explanation: 'Feminine dative.' },
          { sentence: 'Ich fahre mit ___ Bus.', answer: 'dem', explanation: 'mit + dative.' },
          { sentence: 'Ich spiele mit ___ Kindern.', answer: 'den', explanation: 'Dative plural.' },
        ],
        builds: [
          { prompt: 'Build: I / give / the man / the book', correctAnswer: 'Ich gebe dem Mann das Buch.', explanation: 'Dative before accusative.' },
          { prompt: 'Build: I / help / the woman', correctAnswer: 'Ich helfe der Frau.', explanation: 'helfen + dative.' },
          { prompt: 'Build: I / travel / by bus', correctAnswer: 'Ich fahre mit dem Bus.', explanation: 'mit + dative.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-cases-overview',
      level: 'A1',
      category: 'Cases',
      title: 'Case Overview — Nominative, Accusative, Dative',
      summary: 'A summary table of how definite and indefinite articles change across the three main cases.',
      explanation:
        'German has four cases; at A1 level you focus on three. Nominative (subject): der/die/das/die, ein/eine/ein. Accusative (direct object): den/die/das/die, einen/eine/ein. Dative (indirect object): dem/der/dem/den, einem/einer/einem. Only masculine singular changes between nominative and accusative (der → den, ein → einen).',
      whyItMatters: 'Seeing all three cases side by side reveals the system and shows that most forms are shared — the changes are smaller than they first appear.',
      quickTip: 'The accusative-vs-nominative change only affects masculine singular. The dative consistently uses dem/der/dem.',
      commonMistakes: [
        'Thinking every case changes every form — most forms are shared across cases.',
        'Forgetting that feminine and neuter remain the same in nominative and accusative.',
        'Applying accusative endings where dative is needed or vice versa.',
      ],
      examples: [
        { german: 'Der Mann (nom.) sieht den Mann (acc.).', english: 'The man sees the man. (masculine: der → den)' },
        { german: 'Ich gebe dem Mann (dat.) das Buch.', english: 'I give the man the book. (dative: dem)' },
        { german: 'Die Frau (nom.) kennt die Frau (acc.).', english: 'The woman knows the woman. (feminine unchanged)' },
        { german: 'Sie hilft der Frau (dat.).', english: 'She helps the woman. (feminine dative: der)' },
      ],
      quiz: [
        {
          id: 'a1-cases-overview-q1',
          type: 'multiple_choice',
          prompt: 'Which case is used for the direct object?',
          options: ['Nominative', 'Accusative', 'Dative'],
          correctAnswer: 'Accusative',
          explanation: 'The direct object (what the action directly affects) takes the accusative case.',
        },
        {
          id: 'a1-cases-overview-q2',
          type: 'multiple_choice',
          prompt: '"Ich gebe ___ Kind ein Buch." (neuter dative)',
          options: ['das', 'dem', 'den'],
          correctAnswer: 'dem',
          explanation: 'Indirect object → dative. Neuter dative definite article = dem.',
        },
        { id: 'a1-cases-q3', type: 'multiple_choice', prompt: 'How many article forms actually differ across all three A1 cases?', options: ['Five', 'Twelve', 'Three'], correctAnswer: 'Five', explanation: 'den, dem, der (dative feminine), dem (neuter) and den (plural). Everything else repeats a form you already know.' },
        { id: 'a1-cases-q4', type: 'multiple_choice', prompt: 'Which case is each question word for? Wer / Wen / Wem', options: ['nominative / accusative / dative', 'accusative / dative / nominative', 'dative / nominative / accusative'], correctAnswer: 'nominative / accusative / dative', explanation: 'Wer does it, Wen it happens to, Wem receives it.' },
        { id: 'a1-cases-q5', type: 'multiple_choice', prompt: 'Which gender changes the LEAST across the three cases?', options: ['Neuter — das, das, dem', 'Masculine', 'Plural'], correctAnswer: 'Neuter — das, das, dem', explanation: 'Neuter and feminine each have only one change; masculine changes twice.' },
        { id: 'a1-cases-q6', type: 'multiple_choice', prompt: 'In "Der Mann gibt der Frau das Buch", what case is der Frau?', options: ['dative', 'nominative', 'accusative'], correctAnswer: 'dative', explanation: 'She receives, so dative. der here is feminine dative, not masculine nominative.' },
        { id: 'a1-cases-q7', type: 'multiple_choice', prompt: 'Choose: Ich sehe ___ Hund.', options: ['den', 'der', 'dem'], correctAnswer: 'den', explanation: 'Accusative masculine.' },
        { id: 'a1-cases-q8', type: 'multiple_choice', prompt: 'Which form appears in TWO different case/gender slots?', options: ['der', 'das', 'dem'], correctAnswer: 'der', explanation: 'Masculine nominative and feminine dative. This overlap causes more confusion than any other.' },
        { id: 'a1-cases-q9', type: 'multiple_choice', prompt: 'What decides the case of a noun?', options: ['The verb or the preposition in front of it', 'Its position in the sentence', 'Its gender'], correctAnswer: 'The verb or the preposition in front of it', explanation: 'Gender decides WHICH form; the verb or preposition decides WHICH CASE.' },
        { id: 'a1-cases-q10', type: 'fill_blank', prompt: 'Complete: ___ Frau hilft ___ Mann. (the woman helps the man)', correctAnswer: 'Die dem', explanation: 'Subject nominative die; helfen takes the dative dem.' },
        { id: 'a1-cases-q11', type: 'fill_blank', prompt: 'Complete: Ich kaufe ___ Buch für ___ Kind.', correctAnswer: 'das das', explanation: 'Neuter is das in both nominative and accusative, and für takes the accusative.' },
        { id: 'a1-cases-q12', type: 'fill_blank', prompt: 'Complete: Ich fahre mit ___ Zug in ___ Stadt.', correctAnswer: 'dem die', explanation: 'mit is always dative; in with movement takes the accusative.' },
        { id: 'a1-cases-q13', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['das Buch', 'gibt', 'der Frau', 'Der Mann'], correctAnswer: ['Der Mann', 'gibt', 'der Frau', 'das Buch'], explanation: 'Nominative subject, dative receiver, accusative thing.' },
        { id: 'a1-cases-q14', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['dem Kind', 'Ich', 'helfe'], correctAnswer: ['Ich', 'helfe', 'dem Kind'], explanation: 'helfen takes the dative.' },
      ],
      lesson: {
        overview:
          'A1 uses three cases: nominative, accusative and dative. Learners often treat them as twelve separate forms to memorise, but they are not — only five forms differ from the base set at all. Seeing the whole table at once is what turns three topics into one system.',
        coreRule:
          'Nominative der/die/das/die · Accusative den/die/das/die · Dative dem/der/dem/den(+n).',
        detail: [
          'Nominative = the doer (Wer? Was?), accusative = the one acted on (Wen? Was?), dative = the receiver (Wem?).',
          'The full table is small. Nominative der, die, das, die. Accusative den, die, das, die. Dative dem, der, dem, den.',
          'Count what actually changes: masculine changes twice (den, dem), feminine once (der), neuter once (dem), plural once (den). That is five forms, not twelve.',
          'One overlap causes most of the trouble: der is masculine nominative AND feminine dative. Ich helfe der Frau is dative.',
          'What decides the case is the verb or the preposition, never the position in the sentence. Gender only decides which FORM of that case you use.',
          'With two objects the pattern is fixed: person dative, thing accusative — Ich gebe dem Mann das Buch.',
          'ein-words and possessives all follow the same shape: einen/einem, meinen/meinem, keinen/keinem.',
          'Dative plural adds -n to the noun as well as changing the article: mit den Kindern.',
        ],
        patterns: [
          'Nominative: Der Mann · Die Frau · Das Kind · Die Kinder',
          'Accusative: den Mann · die Frau · das Kind · die Kinder',
          'Dative: dem Mann · der Frau · dem Kind · den Kindern',
          'All three at once: Der Mann gibt der Frau das Buch.',
          'Questions: Wer? (nom) · Wen? (akk) · Wem? (dat)',
        ],
        tips: [
          'Learn the table by column, not by row. Masculine is where nearly all the change lives.',
          'Ask the question word before choosing: Wer, Wen or Wem.',
          'When you meet der, check the noun. If it is feminine, you are in the dative.',
        ],
        comparisons: [
          { concept: 'Accusative vs. dative', explanation: 'Accusative is what the action hits; dative is who benefits or receives. Ich sehe den Mann vs Ich helfe dem Mann.' },
          { concept: 'Gender vs. case', explanation: 'Gender is a property of the word; case is assigned by the verb or preposition. Both together choose the article.' },
          { concept: 'German vs. English', explanation: 'English shows this only in pronouns (he/him). German shows it on every article, which is why it cannot be skipped.' },
        ],
        summary: [
          'Three cases, and only five forms that differ.',
          'Wer / Wen / Wem identify them.',
          'Masculine carries almost all the change.',
          'der = masculine nominative OR feminine dative.',
        ],
        mistakes: [
          { wrong: 'Ich helfe die Frau.', why: 'helfen takes the dative: der Frau.', right: 'Ich helfe der Frau.' },
          { wrong: 'Ich sehe der Mann.', why: 'The object of sehen is accusative: den Mann.', right: 'Ich sehe den Mann.' },
          { wrong: 'Ich gebe das Buch dem Mann. (as a fixed order)', why: 'With two nouns the dative comes first.', right: 'Ich gebe dem Mann das Buch.' },
          { wrong: 'mit den Kinder', why: 'The dative plural adds -n to the noun.', right: 'mit den Kindern' },
        ],
        checks: [
          { question: 'How many forms actually differ across the three cases?', answer: 'Five.', explanation: 'den, dem, der, dem, den.' },
          { question: 'Which question words match the three cases?', answer: 'Wer, Wen, Wem.', explanation: 'Nominative, accusative, dative.' },
          { question: 'Which form has two jobs?', answer: 'der — masculine nominative and feminine dative.', explanation: 'The commonest confusion.' },
          { question: 'What decides the case?', answer: 'The verb or the preposition.', explanation: 'Gender only decides the form.' },
        ],
        recap: [
          { front: 'Nominative', back: 'der · die · das · die — Wer?' },
          { front: 'Accusative', back: 'den · die · das · die — Wen?' },
          { front: 'Dative', back: 'dem · der · dem · den — Wem?' },
          { front: 'What changes', back: 'only five forms' },
          { front: 'der', back: 'masc. nominative OR fem. dative' },
          { front: 'Two objects', back: 'person dative, thing accusative' },
          { front: 'Dative plural', back: 'article den + noun takes -n' },
        ],
        choices: [
          { question: 'Which question words match nominative/accusative/dative?', options: ['Wer / Wen / Wem', 'Wen / Wem / Wer', 'Wem / Wer / Wen'], correctIndex: 0, explanation: 'In that order.' },
          { question: 'Which form appears in two slots?', options: ['der', 'das', 'dem'], correctIndex: 0, explanation: 'Masculine nominative and feminine dative.' },
          { question: 'What decides the case of a noun?', options: ['The verb or preposition', 'Its position', 'Its gender'], correctIndex: 0, explanation: 'Gender decides the form only.' },
        ],
        blanks: [
          { sentence: '___ Frau hilft ___ Mann.', answer: 'Die dem', explanation: 'Nominative then dative.' },
          { sentence: 'Ich kaufe ___ Buch für ___ Kind.', answer: 'das das', explanation: 'Neuter unchanged; für takes accusative.' },
          { sentence: 'Ich fahre mit ___ Zug in ___ Stadt.', answer: 'dem die', explanation: 'mit dative, in with movement accusative.' },
        ],
        builds: [
          { prompt: 'Build: the man / gives / the woman / the book', correctAnswer: 'Der Mann gibt der Frau das Buch.', explanation: 'All three cases in one sentence.' },
          { prompt: 'Build: I / help / the child', correctAnswer: 'Ich helfe dem Kind.', explanation: 'helfen + dative.' },
          { prompt: 'Build: I / see / the dog', correctAnswer: 'Ich sehe den Hund.', explanation: 'Accusative masculine.' },
        ],
      },
    }),
    // ── Gaps against the standard A1 syllabus ──────────────────────────────
    // These six are required at A1 and were missing outright: the past tense of
    // sein/haben (the only past forms A1 uses in speech), object pronouns, the
    // dative verbs, dieser, the gern–lieber–am liebsten ladder, and the
    // wo/wohin/woher split.
    createTopic({
      id: 'a1-praeteritum-sein-haben',
      level: 'A1',
      category: 'Talking About the Past',
      title: 'Past Tense of sein & haben (war, hatte)',
      summary: 'Use war and hatte to talk about the past — the two verbs Germans never put in the Perfekt.',
      explanation:
        'German normally builds the past with the Perfekt (ich habe gearbeitet). Two verbs are the exception: sein and haben are almost always used in their simple past form instead. "Ich bin gewesen" and "ich habe gehabt" are grammatically possible but sound wrong in everyday speech — Germans say ich war and ich hatte. Because these two verbs appear in almost every conversation about the past, learning war and hatte early does more for you than any other past form. The endings follow the same pattern as the present tense, with one quirk: the ich and er/sie/es forms are identical and take no ending at all — ich war, er war; ich hatte, er hatte.',
      whyItMatters: 'Every past-tense conversation starts with these: Wo warst du? Ich hatte keine Zeit. Without them you cannot answer the simplest question about yesterday.',
      quickTip: 'Learn the pairs together: ich war / ich hatte — same person, same job, and both take no ending.',
      commonMistakes: [
        'Saying "Ich bin gestern krank gewesen" instead of the natural "Ich war gestern krank."',
        'Adding an ending to the ich or er form — it is ich war, not ich ware; er hatte, not er hattet.',
        'Mixing up war (was) and wahr (true) — they sound identical but are different words.',
      ],
      examples: [
        { german: 'Ich war gestern zu Hause.', english: 'I was at home yesterday.' },
        { german: 'Wo warst du am Wochenende?', english: 'Where were you at the weekend?' },
        { german: 'Wir hatten leider keine Zeit.', english: 'Unfortunately we had no time.' },
        { german: 'Das Wetter war sehr schön.', english: 'The weather was very nice.' },
        { german: 'Hattest du gestern Unterricht?', english: 'Did you have class yesterday?' },
      ],
      quiz: [
        { id: 'a1-prat-q1', type: 'multiple_choice', prompt: 'Choose: Ich ___ gestern krank.', options: ['war', 'bin', 'ware'], correctAnswer: 'war', explanation: 'The past of sein for ich is war, with no ending.' },
        { id: 'a1-prat-q2', type: 'multiple_choice', prompt: 'Choose: Wo ___ du am Samstag?', options: ['warst', 'warest', 'warte'], correctAnswer: 'warst', explanation: 'du takes -st: du warst.' },
        { id: 'a1-prat-q3', type: 'multiple_choice', prompt: 'Choose: Wir ___ keine Zeit.', options: ['hatten', 'hattet', 'hatte'], correctAnswer: 'hatten', explanation: 'wir takes -en: wir hatten.' },
        { id: 'a1-prat-q4', type: 'multiple_choice', prompt: 'Which sounds natural in spoken German?', options: ['Ich bin gestern müde gewesen.', 'Ich war gestern müde.', 'Ich habe gestern müde gehabt.'], correctAnswer: 'Ich war gestern müde.', explanation: 'sein and haben use the simple past in speech, not the Perfekt.' },
        { id: 'a1-prat-q5', type: 'multiple_choice', prompt: 'Choose: Ihr ___ gestern nicht da.', options: ['wart', 'waren', 'warst'], correctAnswer: 'wart', explanation: 'ihr takes -t: ihr wart.' },
        { id: 'a1-prat-q6', type: 'fill_blank', prompt: 'Complete: Er ___ (haben) gestern Geburtstag.', correctAnswer: 'hatte', explanation: 'The er form of hatte takes no ending — same as ich.' },
        { id: 'a1-prat-q7', type: 'fill_blank', prompt: 'Complete: ___ (sein) Sie schon einmal in Berlin?', correctAnswer: 'Waren', explanation: 'The formal Sie takes -en: Waren Sie …?' },
        { id: 'a1-prat-q8', type: 'fill_blank', prompt: 'Complete: Meine Eltern ___ (sein) sehr froh.', correctAnswer: 'waren', explanation: 'Plural subject takes -en: sie waren.' },
        { id: 'a1-prat-q9', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['zu Hause', 'Ich', 'gestern', 'war'], correctAnswer: ['Ich', 'war', 'gestern', 'zu Hause'], explanation: 'The verb war stays in second position.' },
        { id: 'a1-prat-q10', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['du', 'Wo', 'warst'], correctAnswer: ['Wo', 'warst', 'du'], explanation: 'Question word first, verb second, subject third.' },
      ],
      lesson: {
        overview:
          'German normally builds the past with the Perfekt, but two verbs refuse to play along. sein and haben are used in their simple past forms — war and hatte — in ordinary speech. Because those two verbs turn up in almost every conversation about yesterday, these forms do more work than any other past tense at A1.',
        coreRule:
          'sein: ich war · du warst · er war · wir waren · ihr wart · sie waren. haben: ich hatte · du hattest · er hatte · wir hatten · ihr hattet · sie hatten.',
        detail: [
          'The ich and er/sie/es forms are identical and take no ending: ich war, er war; ich hatte, er hatte. This mirrors the modal verbs.',
          '"Ich bin gewesen" and "ich habe gehabt" are grammatically possible but sound wrong in speech. Germans say ich war and ich hatte.',
          'Every other verb does the opposite: in speech it takes the Perfekt (ich habe gearbeitet), and the simple past belongs to writing and narration.',
          'That makes sein and haben the exception worth learning early — you can talk about the past long before you have mastered participles.',
          'The endings otherwise follow the familiar pattern: -st for du, -t for ihr, -en for wir/sie/Sie.',
          'haben inserts a -t- before the endings: hatte, hattest, hatte. Do not confuse hatte (had) with hätte (would have), which is the subjunctive and comes much later.',
          'war is also the past of the auxiliary in Perfekt-of-movement sentences at higher levels, so the form keeps paying off.',
        ],
        patterns: [
          'Statement: Ich war gestern zu Hause. · Wir hatten keine Zeit.',
          'Question: Wo warst du? · Hattest du gestern Unterricht?',
          'Negation: Ich war nicht da. · Ich hatte kein Geld.',
          'Describing: Das Wetter war schön. · Es war sehr laut.',
          'Formal: Waren Sie schon einmal in Berlin?',
        ],
        tips: [
          'Learn war and hatte as a pair — same job, same endingless ich/er form.',
          'When you catch yourself building "ich bin gewesen", replace it with ich war. It is shorter and it is what people say.',
          'Do not confuse war (was) with wahr (true); they sound identical.',
        ],
        comparisons: [
          { concept: 'war vs. bin gewesen', explanation: 'Both exist; only war is normal in speech. bin gewesen is rare and sounds heavy.' },
          { concept: 'sein/haben vs. every other verb', explanation: 'These two use the simple past in speech; everything else uses the Perfekt. Ich war müde, but Ich habe gearbeitet.' },
          { concept: 'hatte vs. hätte', explanation: 'hatte = had (real past). hätte = would have (subjunctive). One umlaut changes the meaning completely.' },
        ],
        summary: [
          'war · warst · war · waren · wart · waren.',
          'hatte · hattest · hatte · hatten · hattet · hatten.',
          'ich and er take no ending.',
          'Use these instead of the Perfekt for sein and haben.',
        ],
        mistakes: [
          { wrong: 'Ich bin gestern krank gewesen.', why: 'Grammatical, but sein uses its simple past in speech.', right: 'Ich war gestern krank.' },
          { wrong: 'Ich ware zu Hause.', why: 'The ich form takes no ending.', right: 'Ich war zu Hause.' },
          { wrong: 'Ihr waren nicht da.', why: 'ihr takes -t: wart.', right: 'Ihr wart nicht da.' },
          { wrong: 'Ich habe gestern Zeit gehabt.', why: 'haben uses hatte in speech.', right: 'Ich hatte gestern Zeit.' },
        ],
        checks: [
          { question: 'What is the past of "ich bin"?', answer: 'ich war', explanation: 'No ending on the ich form.' },
          { question: 'Which two verbs avoid the Perfekt in speech?', answer: 'sein and haben', explanation: 'Everything else uses it.' },
          { question: 'What is the ihr form of sein in the past?', answer: 'wart', explanation: 'ihr takes -t.' },
          { question: 'What is the difference between hatte and hätte?', answer: 'had vs would have.', explanation: 'The umlaut marks the subjunctive.' },
        ],
        recap: [
          { front: 'ich / er war', back: 'was — no ending' },
          { front: 'du warst', back: 'you were' },
          { front: 'ihr wart', back: 'you all were' },
          { front: 'wir / sie waren', back: 'we / they were' },
          { front: 'ich / er hatte', back: 'had — no ending' },
          { front: 'du hattest · ihr hattet', back: 'you had / you all had' },
          { front: 'Rule', back: 'sein & haben use the SIMPLE past in speech' },
        ],
        choices: [
          { question: 'Ich ___ gestern krank.', options: ['war', 'bin', 'ware'], correctIndex: 0, explanation: 'The past of sein.' },
          { question: 'Wir ___ keine Zeit.', options: ['hatten', 'hattet', 'hatte'], correctIndex: 0, explanation: 'wir takes -en.' },
          { question: 'Which sounds natural in speech?', options: ['Ich war gestern müde.', 'Ich bin gestern müde gewesen.', 'Ich habe gestern müde gehabt.'], correctIndex: 0, explanation: 'Simple past for sein.' },
        ],
        blanks: [
          { sentence: 'Er ___ gestern Geburtstag. (haben)', answer: 'hatte', explanation: 'No ending on er.' },
          { sentence: '___ Sie schon einmal in Berlin? (sein)', answer: 'Waren', explanation: 'Formal Sie takes -en.' },
          { sentence: 'Meine Eltern ___ sehr froh. (sein)', answer: 'waren', explanation: 'Plural takes -en.' },
        ],
        builds: [
          { prompt: 'Build: I / was / at home / yesterday', correctAnswer: 'Ich war gestern zu Hause.', explanation: 'Verb second.' },
          { prompt: 'Build: where / were / you (du)', correctAnswer: 'Wo warst du?', explanation: 'Question word, verb, subject.' },
          { prompt: 'Build: we / had / no time', correctAnswer: 'Wir hatten keine Zeit.', explanation: 'kein before the noun.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-pronouns-accusative-dative',
      level: 'A1',
      category: 'Pronouns',
      title: 'Object Pronouns: mich, dir, ihn, ihr',
      summary: 'Replace people and things with the right pronoun once they are the object, not the subject.',
      explanation:
        'Personal pronouns change form depending on their job in the sentence. As the subject they are ich, du, er, sie, es, wir, ihr, sie/Sie. As a direct object (accusative) they become mich, dich, ihn, sie, es, uns, euch, sie/Sie. As an indirect object (dative) they become mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen. Which one you need is decided by the verb: anrufen and fragen take the accusative, while helfen, danken and gehören take the dative. Note that er becomes ihn in the accusative but ihm in the dative — this pair causes more confusion than any other.',
      whyItMatters: 'Without object pronouns every sentence has to repeat the noun. "Ich rufe dich an" is impossible to say otherwise.',
      quickTip: 'Learn the verb and its case together: anrufen + Akkusativ, helfen + Dativ. Then the pronoun follows automatically.',
      commonMistakes: [
        'Using mir where mich belongs: it is "Kannst du mich anrufen?", not "mir".',
        'Using mich after helfen — helfen takes the dative: "Kannst du mir helfen?"',
        'Confusing ihn (him, accusative) with ihm (to him, dative).',
      ],
      examples: [
        { german: 'Ich rufe dich morgen an.', english: 'I will call you tomorrow.' },
        { german: 'Kannst du mir bitte helfen?', english: 'Can you help me, please?' },
        { german: 'Ich kenne ihn schon lange.', english: 'I have known him a long time.' },
        { german: 'Das Buch gehört ihr.', english: 'The book belongs to her.' },
        { german: 'Wir besuchen euch am Sonntag.', english: 'We are visiting you all on Sunday.' },
      ],
      quiz: [
        { id: 'a1-objpron-q1', type: 'multiple_choice', prompt: 'Choose: Kannst du ___ bitte anrufen?', options: ['mich', 'mir', 'ich'], correctAnswer: 'mich', explanation: 'anrufen takes the accusative: mich.' },
        { id: 'a1-objpron-q2', type: 'multiple_choice', prompt: 'Choose: Kannst du ___ bitte helfen?', options: ['mich', 'mir', 'ich'], correctAnswer: 'mir', explanation: 'helfen takes the dative: mir. This is the exact opposite of anrufen.' },
        { id: 'a1-objpron-q3', type: 'multiple_choice', prompt: 'Choose: Ich sehe ___ jeden Tag im Bus.', options: ['ihn', 'ihm', 'er'], correctAnswer: 'ihn', explanation: 'sehen takes the accusative, so er becomes ihn.' },
        { id: 'a1-objpron-q4', type: 'multiple_choice', prompt: 'Choose: Ich gebe ___ das Buch.', options: ['ihn', 'ihm', 'er'], correctAnswer: 'ihm', explanation: 'The person receiving something stands in the dative: ihm.' },
        { id: 'a1-objpron-q5', type: 'multiple_choice', prompt: 'Choose: Das Auto gehört ___.', options: ['uns', 'wir', 'unser'], correctAnswer: 'uns', explanation: 'gehören takes the dative; wir becomes uns.' },
        { id: 'a1-objpron-q6', type: 'fill_blank', prompt: 'Complete: Ich besuche ___ (du) am Wochenende.', correctAnswer: 'dich', explanation: 'besuchen takes the accusative: dich.' },
        { id: 'a1-objpron-q7', type: 'fill_blank', prompt: 'Complete: Wie geht es ___ (du)?', correctAnswer: 'dir', explanation: 'The fixed phrase Wie geht es …? always takes the dative: dir, Ihnen, ihm.' },
        { id: 'a1-objpron-q8', type: 'fill_blank', prompt: 'Complete: Der Film hat ___ (wir) sehr gefallen.', correctAnswer: 'uns', explanation: 'gefallen takes the dative, and uns is the same in both cases.' },
        { id: 'a1-objpron-q9', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['dich', 'Ich', 'an', 'morgen', 'rufe'], correctAnswer: ['Ich', 'rufe', 'dich', 'morgen', 'an'], explanation: 'The pronoun comes early, and the prefix an goes to the end.' },
        { id: 'a1-objpron-q10', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['mir', 'du', 'Kannst', 'helfen'], correctAnswer: ['Kannst', 'du', 'mir', 'helfen'], explanation: 'Modal verb first in a yes/no question, infinitive last.' },
      ],
      lesson: {
        overview:
          'Pronouns change shape depending on their job. You already know them as subjects — ich, du, er. As objects they take different forms, and which set you need is decided by the verb, not by the meaning. Learning the verb together with its case is what makes this automatic.',
        coreRule:
          'Accusative: mich · dich · ihn · sie · es · uns · euch · sie/Sie. Dative: mir · dir · ihm · ihr · ihm · uns · euch · ihnen/Ihnen.',
        detail: [
          'The verb decides the case. anrufen, sehen, fragen, besuchen, kennen take the accusative; helfen, danken, gehören, gefallen, antworten take the dative.',
          'The pair that causes the most trouble is er → ihn (accusative) but ihm (dative). Ich sehe ihn vs Ich gebe ihm das Buch.',
          'uns and euch are the same in both cases, which removes two decisions entirely.',
          'sie and es do not change in the accusative either — only the masculine is visibly different.',
          'When a verb has two objects, the person is dative and the thing accusative: Ich gebe dir das Buch.',
          'Fixed phrases follow the same rules and are worth learning whole: Wie geht es dir? Das gefällt mir. Das gehört mir.',
          'The formal Ihnen is capitalised, like Sie itself: Ich danke Ihnen.',
        ],
        patterns: [
          'Accusative: Ich rufe dich an. · Ich kenne ihn. · Wir besuchen euch.',
          'Dative: Kannst du mir helfen? · Das gehört ihr. · Ich danke Ihnen.',
          'Two objects: Ich gebe dir das Buch.',
          'Fixed: Wie geht es dir? · Das gefällt mir.',
          'Contrast: Ruf mich an, aber hilf mir auch.',
        ],
        tips: [
          'Never learn a verb without its case. anrufen + Akkusativ, helfen + Dativ — stored together, recalled together.',
          'Drill the pair "Kannst du mich anrufen?" / "Kannst du mir helfen?" side by side. Same sentence shape, different case.',
          'If a sentence has both a person and a thing, put the person in the dative.',
        ],
        comparisons: [
          { concept: 'mich vs. mir', explanation: 'mich is the direct object (Ruf mich an); mir is the indirect one, and the case a handful of common verbs demand (Hilf mir).' },
          { concept: 'ihn vs. ihm', explanation: 'Both mean him. ihn is accusative (Ich sehe ihn), ihm is dative (Ich helfe ihm).' },
          { concept: 'anrufen vs. helfen', explanation: 'Two everyday verbs with opposite cases. Getting them the wrong way round is the most common pronoun error at A1.' },
        ],
        summary: [
          'Accusative: mich, dich, ihn, sie, es, uns, euch, sie.',
          'Dative: mir, dir, ihm, ihr, ihm, uns, euch, ihnen.',
          'The verb decides, not the meaning.',
          'Person dative, thing accusative when both appear.',
        ],
        mistakes: [
          { wrong: 'Kannst du mir anrufen?', why: 'anrufen takes the accusative.', right: 'Kannst du mich anrufen?' },
          { wrong: 'Kannst du mich helfen?', why: 'helfen takes the dative.', right: 'Kannst du mir helfen?' },
          { wrong: 'Ich gebe ihn das Buch.', why: 'The person receiving stands in the dative.', right: 'Ich gebe ihm das Buch.' },
          { wrong: 'Wie geht es dich?', why: 'The fixed phrase always takes the dative.', right: 'Wie geht es dir?' },
        ],
        checks: [
          { question: 'Which case does helfen take?', answer: 'Dative.', explanation: 'Ich helfe dir.' },
          { question: 'What is the accusative of er?', answer: 'ihn', explanation: 'The dative is ihm.' },
          { question: 'Which two pronouns are identical in both cases?', answer: 'uns and euch', explanation: 'Two fewer decisions to make.' },
          { question: 'In "Ich gebe dir das Buch", which is dative?', answer: 'dir — the person.', explanation: 'The thing stays accusative.' },
        ],
        recap: [
          { front: 'ich → ?', back: 'mich (akk) / mir (dat)' },
          { front: 'du → ?', back: 'dich (akk) / dir (dat)' },
          { front: 'er → ?', back: 'ihn (akk) / ihm (dat)' },
          { front: 'sie (she) → ?', back: 'sie (akk) / ihr (dat)' },
          { front: 'wir / ihr → ?', back: 'uns / euch — same in both' },
          { front: 'anrufen', back: '+ Akkusativ — Ruf mich an' },
          { front: 'helfen', back: '+ Dativ — Hilf mir' },
        ],
        choices: [
          { question: 'Kannst du ___ bitte anrufen?', options: ['mich', 'mir', 'ich'], correctIndex: 0, explanation: 'anrufen + accusative.' },
          { question: 'Kannst du ___ bitte helfen?', options: ['mir', 'mich', 'ich'], correctIndex: 0, explanation: 'helfen + dative.' },
          { question: 'Ich gebe ___ das Buch.', options: ['ihm', 'ihn', 'er'], correctIndex: 0, explanation: 'The receiver is dative.' },
        ],
        blanks: [
          { sentence: 'Ich besuche ___ (du) am Wochenende.', answer: 'dich', explanation: 'besuchen + accusative.' },
          { sentence: 'Wie geht es ___ (du)?', answer: 'dir', explanation: 'Fixed dative phrase.' },
          { sentence: 'Der Film hat ___ (wir) gefallen.', answer: 'uns', explanation: 'gefallen + dative; uns is the same either way.' },
        ],
        builds: [
          { prompt: 'Build: I / will call / you (du) / tomorrow', correctAnswer: 'Ich rufe dich morgen an.', explanation: 'Accusative pronoun, prefix last.' },
          { prompt: 'Build: can / you (du) / help / me', correctAnswer: 'Kannst du mir helfen?', explanation: 'helfen takes the dative.' },
          { prompt: 'Build: the book / belongs / to her', correctAnswer: 'Das Buch gehört ihr.', explanation: 'gehören takes the dative.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-dative-verbs',
      level: 'A1',
      category: 'Cases',
      title: 'Verbs That Take the Dative',
      summary: 'A short list of everyday verbs — helfen, gefallen, schmecken, gehören — whose object is dative, not accusative.',
      explanation:
        'Most German verbs take an accusative object, so the dative ones have to be learned as a list. The everyday A1 group is: helfen (to help), danken (to thank), gehören (to belong to), gefallen (to please, to like), schmecken (to taste good to), passen (to fit/suit) and antworten (to answer). Two of them work backwards compared to English. "Der Film gefällt mir" is literally "the film pleases me" — the film is the subject and I am in the dative, even though English says "I like the film". The same applies to schmecken: "Die Suppe schmeckt mir" means "I like the soup". Getting the subject the right way round is what makes these verbs hard, not the endings.',
      whyItMatters: 'These verbs come up constantly — asking for help, saying what you like, saying whose something is. Using the accusative with them is instantly noticeable.',
      quickTip: 'For gefallen and schmecken, ask "what pleases whom?" The thing is the subject; the person goes in the dative.',
      commonMistakes: [
        'Saying "Ich helfe dich" instead of "Ich helfe dir".',
        'Saying "Ich gefalle den Film" — the film is the subject: "Der Film gefällt mir."',
        'Forgetting that the dative also changes the article: helfen dem Mann, der Frau, dem Kind.',
      ],
      examples: [
        { german: 'Ich helfe dir gern.', english: 'I am happy to help you.' },
        { german: 'Der Film gefällt mir sehr.', english: 'I like the film a lot.' },
        { german: 'Das Buch gehört meinem Bruder.', english: 'The book belongs to my brother.' },
        { german: 'Die Suppe schmeckt mir nicht.', english: 'I do not like the soup.' },
        { german: 'Ich danke Ihnen für Ihre Hilfe.', english: 'Thank you for your help.' },
      ],
      quiz: [
        { id: 'a1-datv-q1', type: 'multiple_choice', prompt: 'Choose: Ich helfe ___ Mann.', options: ['dem', 'den', 'der'], correctAnswer: 'dem', explanation: 'helfen takes the dative; der Mann becomes dem Mann.' },
        { id: 'a1-datv-q2', type: 'multiple_choice', prompt: 'Choose: Wie sagt man "I like the film"?', options: ['Ich gefalle den Film.', 'Der Film gefällt mir.', 'Ich mag den Film gefallen.'], correctAnswer: 'Der Film gefällt mir.', explanation: 'With gefallen the thing is the subject and the person is dative.' },
        { id: 'a1-datv-q3', type: 'multiple_choice', prompt: 'Choose: Das Fahrrad gehört ___ Schwester.', options: ['meine', 'meiner', 'meinen'], correctAnswer: 'meiner', explanation: 'gehören takes the dative; feminine meine becomes meiner.' },
        { id: 'a1-datv-q4', type: 'multiple_choice', prompt: 'Which verb does NOT take the dative?', options: ['helfen', 'besuchen', 'danken'], correctAnswer: 'besuchen', explanation: 'besuchen takes the accusative: Ich besuche dich.' },
        { id: 'a1-datv-q5', type: 'multiple_choice', prompt: 'Choose: Der Kuchen ___ mir sehr gut.', options: ['schmeckt', 'schmecke', 'schmeckst'], correctAnswer: 'schmeckt', explanation: 'The cake is the subject, so the verb is third person singular.' },
        { id: 'a1-datv-q6', type: 'fill_blank', prompt: 'Complete: Kannst du ___ (ich) helfen?', correctAnswer: 'mir', explanation: 'helfen + dative: mir.' },
        { id: 'a1-datv-q7', type: 'fill_blank', prompt: 'Complete: Diese Jacke passt ___ (du) sehr gut.', correctAnswer: 'dir', explanation: 'passen takes the dative: dir.' },
        { id: 'a1-datv-q8', type: 'fill_blank', prompt: 'Complete: Ich danke ___ (Sie) herzlich.', correctAnswer: 'Ihnen', explanation: 'danken + dative; the formal Sie becomes Ihnen, always capitalised.' },
        { id: 'a1-datv-q9', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['mir', 'Das Buch', 'gut', 'gefällt'], correctAnswer: ['Das Buch', 'gefällt', 'mir', 'gut'], explanation: 'The book is the subject and comes first; mir is the dative object.' },
        { id: 'a1-datv-q10', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['meinem', 'Das Auto', 'gehört', 'Vater'], correctAnswer: ['Das Auto', 'gehört', 'meinem', 'Vater'], explanation: 'gehören takes the dative: meinem Vater.' },
      ],
      lesson: {
        overview:
          'Most German verbs take an accusative object, so the dative ones have to be learned as a list. It is a short list, and two of its members work backwards compared to English — which is the real difficulty, not the endings.',
        coreRule:
          'helfen, danken, gehören, gefallen, schmecken, passen, antworten take a dative object. Dative articles: dem (m) · der (f) · dem (n) · den + -n (plural).',
        detail: [
          'The everyday A1 group is small enough to memorise: helfen, danken, gehören, gefallen, schmecken, passen, antworten.',
          'gefallen and schmecken reverse the English subject. "Der Film gefällt mir" is literally "the film pleases me" — the film is the subject and I am in the dative, even though English says "I like the film".',
          'Getting the subject the right way round is what makes these hard. Ich gefalle den Film is not a case error, it is the whole sentence built backwards.',
          'gehören says who owns something: Das Buch gehört meinem Bruder. The owner is dative.',
          'The dative changes the article: der → dem, die → der, das → dem, and the plural takes den with an -n added to the noun (den Kindern).',
          'Possessives follow the same pattern: meinem Vater, meiner Schwester, meinen Eltern.',
          'Pronouns take their dative forms too: mir, dir, ihm, ihr, uns, euch, ihnen. Kannst du mir helfen?',
        ],
        patterns: [
          'helfen: Ich helfe dir. · Ich helfe dem Mann.',
          'gefallen: Der Film gefällt mir. · Die Stadt gefällt uns.',
          'schmecken: Die Suppe schmeckt mir nicht.',
          'gehören: Das Auto gehört meinem Vater.',
          'danken: Ich danke Ihnen für Ihre Hilfe.',
        ],
        tips: [
          'Learn the list as a set phrase — helfen, danken, gehören, gefallen, schmecken, passen, antworten — rather than meeting them one at a time.',
          'For gefallen and schmecken, ask "what pleases whom?" The thing is the subject; the person goes in the dative.',
          'If you can say "Ich helfe dir" without thinking, the rest of the list will follow the same shape.',
        ],
        comparisons: [
          { concept: 'helfen vs. besuchen', explanation: 'helfen takes the dative (Ich helfe dir), besuchen the accusative (Ich besuche dich). Both are everyday verbs, so the pair is worth drilling together.' },
          { concept: 'gefallen vs. mögen', explanation: 'Same idea, opposite structure. Der Film gefällt mir (film = subject) vs Ich mag den Film (I = subject).' },
          { concept: 'Dative vs. accusative articles', explanation: 'Accusative changes only the masculine (den); the dative changes all of them: dem, der, dem, den.' },
        ],
        summary: [
          'The list: helfen, danken, gehören, gefallen, schmecken, passen, antworten.',
          'gefallen and schmecken put the THING as subject.',
          'Dative articles: dem · der · dem · den (+ -n on plural nouns).',
          'Pronouns: mir, dir, ihm, ihr, uns, euch, ihnen.',
        ],
        mistakes: [
          { wrong: 'Ich helfe dich.', why: 'helfen takes the dative.', right: 'Ich helfe dir.' },
          { wrong: 'Ich gefalle den Film.', why: 'The film is the subject with gefallen.', right: 'Der Film gefällt mir.' },
          { wrong: 'Das Buch gehört meinen Bruder.', why: 'gehören takes the dative: meinem.', right: 'Das Buch gehört meinem Bruder.' },
          { wrong: 'Ich danke dich.', why: 'danken is on the dative list.', right: 'Ich danke dir.' },
        ],
        checks: [
          { question: 'Name four dative verbs.', answer: 'helfen, danken, gehören, gefallen', explanation: 'Also schmecken, passen, antworten.' },
          { question: 'What is the subject in "Der Film gefällt mir"?', answer: 'Der Film.', explanation: 'The person is dative.' },
          { question: 'What is the dative of die Frau?', answer: 'der Frau', explanation: 'Feminine die becomes der.' },
          { question: 'How do you say "Can you help me?"', answer: 'Kannst du mir helfen?', explanation: 'helfen + dative pronoun.' },
        ],
        recap: [
          { front: 'helfen / danken / gehören', back: '+ Dativ' },
          { front: 'gefallen / schmecken', back: '+ Dativ — and the THING is the subject' },
          { front: 'der → ?', back: 'dem' },
          { front: 'die → ?', back: 'der' },
          { front: 'das → ?', back: 'dem' },
          { front: 'plural → ?', back: 'den + -n on the noun' },
          { front: 'Der Film gefällt mir', back: 'I like the film' },
        ],
        choices: [
          { question: 'Ich helfe ___ Mann.', options: ['dem', 'den', 'der'], correctIndex: 0, explanation: 'Masculine dative.' },
          { question: 'How do you say "I like the film"?', options: ['Der Film gefällt mir.', 'Ich gefalle den Film.', 'Ich mag den Film gefallen.'], correctIndex: 0, explanation: 'The thing is the subject.' },
          { question: 'Das Fahrrad gehört ___ Schwester.', options: ['meiner', 'meine', 'meinen'], correctIndex: 0, explanation: 'Feminine dative.' },
        ],
        blanks: [
          { sentence: 'Kannst du ___ (ich) helfen?', answer: 'mir', explanation: 'helfen + dative.' },
          { sentence: 'Diese Jacke passt ___ (du) sehr gut.', answer: 'dir', explanation: 'passen + dative.' },
          { sentence: 'Ich danke ___ (Sie) herzlich.', answer: 'Ihnen', explanation: 'Formal dative, capitalised.' },
        ],
        builds: [
          { prompt: 'Build: can / you (du) / help / me', correctAnswer: 'Kannst du mir helfen?', explanation: 'Dative pronoun.' },
          { prompt: 'Build: the film / pleases / me', correctAnswer: 'Der Film gefällt mir.', explanation: 'Thing as subject.' },
          { prompt: 'Build: the car / belongs / to my father', correctAnswer: 'Das Auto gehört meinem Vater.', explanation: 'gehören + dative.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-dieser-demonstratives',
      level: 'A1',
      category: 'Nouns & Articles',
      title: 'dieser, diese, dieses — This One Here',
      summary: 'Point at a specific thing with dieser, and use welcher to ask which one.',
      explanation:
        'dieser means "this" or "this one here" and picks out a specific item from several. It takes exactly the same endings as the definite article: where you would say der, say dieser; where you would say die, say diese; where das, dieses. That makes it easy — if you know der/die/das and their case forms, you already know dieser. Its question partner is welcher (which), which works the same way: Welches Hemd? — Dieses hier. In everyday speech Germans often just say der/die/das with stress instead of dieser, but in a shop or when choosing between options dieser is the clear, polite form.',
      whyItMatters: 'Shopping, ordering and choosing all need it: Ich nehme diesen. Without it you can only point.',
      quickTip: 'dieser copies der. Same gender, same case, same ending — just swap the word.',
      commonMistakes: [
        'Using dieses for every gender — it is dieser Mann, diese Frau, dieses Kind.',
        'Forgetting the accusative change: Ich nehme diesen Pullover, not dieser.',
        'Mixing up welcher (which) with was für ein (what kind of).',
      ],
      examples: [
        { german: 'Dieser Pullover ist zu klein.', english: 'This jumper is too small.' },
        { german: 'Ich nehme diese Tasche.', english: 'I will take this bag.' },
        { german: 'Dieses Buch ist sehr gut.', english: 'This book is very good.' },
        { german: 'Welchen Zug nimmst du?', english: 'Which train are you taking?' },
        { german: 'In diesem Haus wohne ich.', english: 'I live in this house.' },
      ],
      quiz: [
        { id: 'a1-dies-q1', type: 'multiple_choice', prompt: 'Choose: ___ Mann ist mein Nachbar.', options: ['Dieser', 'Diese', 'Dieses'], correctAnswer: 'Dieser', explanation: 'der Mann is masculine, so dieser copies der.' },
        { id: 'a1-dies-q2', type: 'multiple_choice', prompt: 'Choose: Ich nehme ___ Jacke.', options: ['diese', 'dieser', 'diesen'], correctAnswer: 'diese', explanation: 'die Jacke is feminine and stays diese in the accusative.' },
        { id: 'a1-dies-q3', type: 'multiple_choice', prompt: 'Choose: Ich kaufe ___ Pullover.', options: ['dieser', 'diesen', 'dieses'], correctAnswer: 'diesen', explanation: 'der Pullover is masculine, and the accusative turns dieser into diesen.' },
        { id: 'a1-dies-q4', type: 'multiple_choice', prompt: 'Choose: ___ Kind spielt draußen.', options: ['Dieses', 'Dieser', 'Diesen'], correctAnswer: 'Dieses', explanation: 'das Kind is neuter, so dieses copies das.' },
        { id: 'a1-dies-q5', type: 'multiple_choice', prompt: 'Choose the question word: ___ Bus fährt zum Bahnhof?', options: ['Welcher', 'Welches', 'Welche'], correctAnswer: 'Welcher', explanation: 'der Bus is masculine and it is the subject, so welcher copies der.' },
        { id: 'a1-dies-q6', type: 'fill_blank', prompt: 'Complete: ___ Buch möchtest du lesen?', correctAnswer: 'Welches', explanation: 'das Buch is neuter: welches copies das.' },
        { id: 'a1-dies-q7', type: 'fill_blank', prompt: 'Complete: In ___ Straße wohnst du?', correctAnswer: 'welcher', explanation: 'in + dative, feminine: welcher Straße.' },
        { id: 'a1-dies-q8', type: 'fill_blank', prompt: 'Complete: ___ Schuhe sind sehr bequem. (plural)', correctAnswer: 'Diese', explanation: 'In the plural all genders use diese, just like die.' },
        { id: 'a1-dies-q9', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['Tasche', 'nehme', 'Ich', 'diese'], correctAnswer: ['Ich', 'nehme', 'diese', 'Tasche'], explanation: 'Verb in second position, then the object.' },
        { id: 'a1-dies-q10', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['du', 'nimmst', 'Welchen', 'Zug'], correctAnswer: ['Welchen', 'Zug', 'nimmst', 'du'], explanation: 'The question phrase Welchen Zug counts as one unit in first position.' },
      ],
      lesson: {
        overview:
          'dieser points at a specific item — this one here, not that one. Its great virtue is that it needs almost no new learning: it copies the endings of der/die/das exactly. Its question partner welcher works the same way, so the two come as a pair.',
        coreRule:
          'dieser copies der: dieser (m) · diese (f) · dieses (n) · diese (pl), and diesen in the masculine accusative. welcher follows the identical pattern.',
        detail: [
          'Wherever you would say der, say dieser; die → diese; das → dieses; plural die → diese.',
          'The accusative changes only the masculine, exactly as with the article: Ich nehme diesen Pullover.',
          'welcher asks which one out of a known set and takes the same endings: Welcher Bus? Welches Buch? Welchen Zug nimmst du?',
          'A welcher phrase counts as one element in position 1, so the verb still comes straight after: Welchen Zug nimmst du?',
          'In the dative both follow the article too: in diesem Haus, in welcher Straße.',
          'was für ein is different — it asks what KIND of thing, not which one: Was für ein Auto hast du? The ein inside still declines normally.',
          'In casual speech Germans often just stress der/die/das instead of using dieser, but in a shop or when choosing between options dieser is the clear and polite form.',
        ],
        patterns: [
          'Nominative: Dieser Pullover ist zu klein. · Diese Tasche ist schön.',
          'Accusative: Ich nehme diesen Pullover / diese Tasche / dieses Buch.',
          'Plural: Diese Schuhe sind bequem.',
          'Question: Welcher Bus fährt zum Bahnhof? · Welches Buch möchtest du?',
          'Dative: In diesem Haus wohne ich.',
        ],
        tips: [
          'If you know der/die/das in a case, you already know dieser and welcher in it. Swap the word, keep the ending.',
          'In a shop, the two sentences you need are Ich nehme diesen … and Welche … haben Sie?',
          'Keep welcher and was für ein apart: which one from a set, versus what kind of thing.',
        ],
        comparisons: [
          { concept: 'dieser vs. der', explanation: 'Same endings, sharper meaning. der Pullover is the jumper; dieser Pullover is this particular one.' },
          { concept: 'welcher vs. was für ein', explanation: 'Welches Hemd? picks one from those present. Was für ein Hemd? asks what type you are after.' },
          { concept: 'dieser vs. das (pointing)', explanation: 'Das ist mein Buch uses the neutral pointing word das for any gender. dieser must agree with its noun.' },
        ],
        summary: [
          'dieser copies der/die/das exactly.',
          'Only the masculine accusative changes: diesen.',
          'welcher follows the same pattern and asks which one.',
          'was für ein asks what kind, not which one.',
        ],
        mistakes: [
          { wrong: 'Ich nehme dieser Pullover.', why: 'The accusative masculine is diesen.', right: 'Ich nehme diesen Pullover.' },
          { wrong: 'Dieses Frau ist meine Lehrerin.', why: 'die Frau is feminine: diese.', right: 'Diese Frau ist meine Lehrerin.' },
          { wrong: 'Welche Buch möchtest du?', why: 'das Buch is neuter: welches.', right: 'Welches Buch möchtest du?' },
          { wrong: 'Welchen Zug du nimmst?', why: 'The question phrase is position 1, so the verb follows it.', right: 'Welchen Zug nimmst du?' },
        ],
        checks: [
          { question: 'Which article does dieser copy?', answer: 'der/die/das.', explanation: 'Same endings throughout.' },
          { question: 'What is the masculine accusative?', answer: 'diesen', explanation: 'Ich nehme diesen Pullover.' },
          { question: 'What does welcher ask?', answer: 'Which one, from a known set.', explanation: 'Welches Buch?' },
          { question: 'How do you ask what KIND of car someone has?', answer: 'Was für ein Auto hast du?', explanation: 'Not welches.' },
        ],
        recap: [
          { front: 'der →', back: 'dieser' },
          { front: 'die →', back: 'diese' },
          { front: 'das →', back: 'dieses' },
          { front: 'plural die →', back: 'diese' },
          { front: 'Accusative masculine', back: 'diesen — Ich nehme diesen Pullover' },
          { front: 'welcher', back: 'which one, same endings as dieser' },
          { front: 'was für ein', back: 'what kind of' },
        ],
        choices: [
          { question: '___ Mann ist mein Nachbar.', options: ['Dieser', 'Diese', 'Dieses'], correctIndex: 0, explanation: 'Masculine.' },
          { question: 'Ich kaufe ___ Pullover.', options: ['diesen', 'dieser', 'dieses'], correctIndex: 0, explanation: 'Masculine accusative.' },
          { question: '___ Bus fährt zum Bahnhof?', options: ['Welcher', 'Welches', 'Welche'], correctIndex: 0, explanation: 'der Bus, subject.' },
        ],
        blanks: [
          { sentence: '___ Buch möchtest du lesen?', answer: 'Welches', explanation: 'das Buch is neuter.' },
          { sentence: 'In ___ Straße wohnst du?', answer: 'welcher', explanation: 'in + dative, feminine.' },
          { sentence: '___ Schuhe sind sehr bequem.', answer: 'Diese', explanation: 'Plural takes diese.' },
        ],
        builds: [
          { prompt: 'Build: I / will take / this bag', correctAnswer: 'Ich nehme diese Tasche.', explanation: 'Feminine stays diese.' },
          { prompt: 'Build: which train / are you (du) taking', correctAnswer: 'Welchen Zug nimmst du?', explanation: 'Question phrase in position 1.' },
          { prompt: 'Build: this jumper / is / too small', correctAnswer: 'Dieser Pullover ist zu klein.', explanation: 'Masculine nominative.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-gern-lieber-am-liebsten',
      level: 'A1',
      category: 'Imperative & Preferences',
      title: 'gern — lieber — am liebsten',
      summary: 'Say what you like, what you prefer and what you like most, without needing a comparative.',
      explanation:
        'German expresses preference with an adverb rather than with the verb. gern after a verb means you like doing it: Ich spiele gern Fußball. To say you prefer one thing to another, upgrade gern to lieber: Ich spiele lieber Tennis. For your favourite, use am liebsten: Am liebsten spiele ich Basketball. These three words form a ladder — like, prefer, like most — and they never change form. The same ladder exists for gut: gut, besser, am besten. Note that lieber and am liebsten do the work that English does with the whole verb "prefer", so no extra verb is needed.',
      whyItMatters: 'Almost every A1 speaking task asks what you like doing and what you prefer. This ladder answers both in one move.',
      quickTip: 'Three rungs, always in this order: gern → lieber → am liebsten. Nothing else changes in the sentence.',
      commonMistakes: [
        'Saying "Ich mag spielen Fußball" — German uses the verb plus gern: Ich spiele gern Fußball.',
        'Using "mehr gern" instead of lieber — the comparative form is irregular.',
        'Forgetting the am in am liebsten.',
      ],
      examples: [
        { german: 'Ich trinke gern Kaffee.', english: 'I like drinking coffee.' },
        { german: 'Ich trinke lieber Tee.', english: 'I prefer drinking tea.' },
        { german: 'Am liebsten trinke ich Wasser.', english: 'Most of all I like drinking water.' },
        { german: 'Wir gehen gern ins Kino.', english: 'We like going to the cinema.' },
        { german: 'Was machst du am liebsten?', english: 'What do you like doing most?' },
      ],
      quiz: [
        { id: 'a1-gern-q1', type: 'multiple_choice', prompt: 'Choose: Ich esse ___ Pizza.', options: ['gern', 'gut', 'viel gern'], correctAnswer: 'gern', explanation: 'gern after the verb expresses liking an activity.' },
        { id: 'a1-gern-q2', type: 'multiple_choice', prompt: 'Choose: Ich mag Tee, aber ich trinke ___ Kaffee.', options: ['lieber', 'mehr gern', 'am liebsten'], correctAnswer: 'lieber', explanation: 'Comparing two things takes lieber. mehr gern does not exist.' },
        { id: 'a1-gern-q3', type: 'multiple_choice', prompt: 'Choose: ___ höre ich Musik.', options: ['Am liebsten', 'Liebsten', 'Lieber am'], correctAnswer: 'Am liebsten', explanation: 'The superlative always keeps its am.' },
        { id: 'a1-gern-q4', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['Ich mag spielen Fußball.', 'Ich spiele gern Fußball.', 'Ich gern spiele Fußball.'], correctAnswer: 'Ich spiele gern Fußball.', explanation: 'Verb second, gern after it.' },
        { id: 'a1-gern-q5', type: 'multiple_choice', prompt: 'Which is the ladder for gut?', options: ['gut – besser – am besten', 'gut – guter – am gutsten', 'gut – mehr gut – am meisten gut'], correctAnswer: 'gut – besser – am besten', explanation: 'gut is irregular in exactly the same way gern is.' },
        { id: 'a1-gern-q6', type: 'fill_blank', prompt: 'Complete: Ich schwimme ___, aber ich laufe lieber.', correctAnswer: 'gern', explanation: 'The first activity is simply liked; the second is preferred.' },
        { id: 'a1-gern-q7', type: 'fill_blank', prompt: 'Complete: Was isst du ___ ___? (most of all)', correctAnswer: 'am liebsten', explanation: 'Two words, always together.' },
        { id: 'a1-gern-q8', type: 'fill_blank', prompt: 'Complete: Im Sommer bin ich ___ draußen als drinnen.', correctAnswer: 'lieber', explanation: 'A comparison with als takes lieber.' },
        { id: 'a1-gern-q9', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['gern', 'Ich', 'Kaffee', 'trinke'], correctAnswer: ['Ich', 'trinke', 'gern', 'Kaffee'], explanation: 'gern sits after the verb, before the object.' },
        { id: 'a1-gern-q10', type: 'sentence_order', prompt: 'Put the sentence in the correct order.', tokens: ['ich', 'Am liebsten', 'Musik', 'höre'], correctAnswer: ['Am liebsten', 'höre', 'ich', 'Musik'], explanation: 'Am liebsten opens the sentence, so the subject moves behind the verb.' },
      ],
      lesson: {
        overview:
          'German says what you enjoy doing with a small adverb rather than a separate verb. gern after the verb means you like the activity; upgrade it to lieber to prefer, and to am liebsten for your favourite. Three rungs on one ladder, and none of them changes form.',
        coreRule:
          'gern (like) → lieber (prefer) → am liebsten (like most). Place them after the conjugated verb.',
        detail: [
          'The verb carries the activity and gern carries the liking: Ich spiele gern Fußball. There is no verb "to like doing" to translate.',
          'lieber is the comparative and is irregular — there is no "mehr gern". Ich trinke lieber Tee.',
          'am liebsten is the superlative and always keeps its am. Am liebsten trinke ich Wasser.',
          'Comparisons use als: Ich bin lieber draußen als drinnen.',
          'The same irregular ladder exists for gut: gut → besser → am besten. Learning the two together makes both stick.',
          'When am liebsten opens a sentence it counts as position 1, so the subject moves behind the verb: Am liebsten höre ich Musik.',
          'For liking a THING rather than an activity, German switches to mögen: Ich mag Pizza. Ich esse gern Pizza is also correct and means the same in practice.',
        ],
        patterns: [
          'Like: Ich trinke gern Kaffee.',
          'Prefer: Ich trinke lieber Tee.',
          'Favourite: Am liebsten trinke ich Wasser.',
          'Comparison: Ich bin lieber draußen als drinnen.',
          'Question: Was machst du am liebsten?',
        ],
        tips: [
          'Say the ladder out loud as three sentences about yourself. It is the fastest way to make the order automatic.',
          'Never say mehr gern. The comparative is lieber and nothing else.',
          'Remember the am in am liebsten — dropping it is the usual slip.',
        ],
        comparisons: [
          { concept: 'gern vs. mögen', explanation: 'gern goes with an activity (Ich schwimme gern); mögen goes with a thing (Ich mag Pizza).' },
          { concept: 'lieber vs. mehr gern', explanation: 'Only lieber exists. gern is irregular, exactly like gut → besser.' },
          { concept: 'gern vs. gut', explanation: 'gern is about enjoying, gut about ability. Ich spiele gern Tennis (I enjoy it) vs Ich spiele gut Tennis (I am good at it).' },
        ],
        summary: [
          'gern → lieber → am liebsten.',
          'Place after the conjugated verb.',
          'No "mehr gern" — the comparative is irregular.',
          'gut → besser → am besten follows the same shape.',
        ],
        mistakes: [
          { wrong: 'Ich mag spielen Fußball.', why: 'German uses the verb plus gern.', right: 'Ich spiele gern Fußball.' },
          { wrong: 'Ich trinke mehr gern Tee.', why: 'The comparative of gern is lieber.', right: 'Ich trinke lieber Tee.' },
          { wrong: 'Liebsten höre ich Musik.', why: 'The superlative keeps its am.', right: 'Am liebsten höre ich Musik.' },
          { wrong: 'Ich gern spiele Fußball.', why: 'gern comes after the verb, not before it.', right: 'Ich spiele gern Fußball.' },
        ],
        checks: [
          { question: 'What is the comparative of gern?', answer: 'lieber', explanation: 'Irregular — there is no mehr gern.' },
          { question: 'Where does gern stand?', answer: 'After the conjugated verb.', explanation: 'Ich spiele gern Fußball.' },
          { question: 'What is the ladder for gut?', answer: 'gut – besser – am besten', explanation: 'Same irregular shape as gern.' },
          { question: 'What happens when Am liebsten comes first?', answer: 'The subject moves behind the verb.', explanation: 'Am liebsten höre ich Musik.' },
        ],
        recap: [
          { front: 'gern', back: 'like doing it' },
          { front: 'lieber', back: 'prefer — irregular comparative' },
          { front: 'am liebsten', back: 'like most — always with am' },
          { front: 'gut / besser / am besten', back: 'the same shape for ability' },
          { front: 'Activity', back: 'verb + gern' },
          { front: 'Thing', back: 'mögen — Ich mag Pizza' },
        ],
        choices: [
          { question: 'Ich mag Tee, aber ich trinke ___ Kaffee.', options: ['lieber', 'mehr gern', 'am liebsten'], correctIndex: 0, explanation: 'Comparing two things.' },
          { question: '___ höre ich Musik.', options: ['Am liebsten', 'Liebsten', 'Lieber am'], correctIndex: 0, explanation: 'The superlative keeps am.' },
          { question: 'Which is correct?', options: ['Ich spiele gern Fußball.', 'Ich mag spielen Fußball.', 'Ich gern spiele Fußball.'], correctIndex: 0, explanation: 'Verb second, gern after it.' },
        ],
        blanks: [
          { sentence: 'Ich schwimme ___, aber ich laufe lieber.', answer: 'gern', explanation: 'First activity simply liked.' },
          { sentence: 'Was isst du ___ ___? (most of all)', answer: 'am liebsten', explanation: 'Two words, always together.' },
          { sentence: 'Im Sommer bin ich ___ draußen als drinnen.', answer: 'lieber', explanation: 'Comparison with als.' },
        ],
        builds: [
          { prompt: 'Build: I / like drinking / coffee', correctAnswer: 'Ich trinke gern Kaffee.', explanation: 'gern after the verb.' },
          { prompt: 'Build: I / prefer drinking / tea', correctAnswer: 'Ich trinke lieber Tee.', explanation: 'lieber for preference.' },
          { prompt: 'Build: most of all / I listen to / music', correctAnswer: 'Am liebsten höre ich Musik.', explanation: 'Fronting causes inversion.' },
        ],
      },
    }),
    createTopic({
      id: 'a1-wo-wohin-woher',
      level: 'A1',
      category: 'Questions',
      title: 'wo, wohin, woher — Place, Destination, Origin',
      summary: 'Three question words English collapses into one: where you are, where you are going, where you came from.',
      explanation:
        'English uses "where" for all three, which is why this trips up almost every learner. German splits them. wo asks about a location and expects an answer with the dative: Wo bist du? — Im Büro. wohin asks about a destination and expects the accusative or a direction word: Wohin gehst du? — In die Stadt. woher asks about origin: Woher kommst du? — Aus Spanien. The answers pair with fixed prepositions: in/an/auf plus dative for wo, in/an/auf plus accusative or nach/zu for wohin, and aus/von for woher. In speech wohin is often split: Wo gehst du hin?',
      whyItMatters: 'Three of the most common questions in any first conversation. Answering wo with a destination is one of the most audible beginner errors.',
      quickTip: 'wohin has -hin, which points away from you. woher has -her, which points towards you.',
      commonMistakes: [
        'Answering "Wo gehst du?" — the question should be Wohin gehst du?',
        'Saying "Ich komme von Spanien" — countries take aus: Ich komme aus Spanien.',
        'Using in die Stadt for a location: Ich bin in der Stadt (dative), Ich gehe in die Stadt (accusative).',
      ],
      examples: [
        { german: 'Wo wohnst du?', english: 'Where do you live?' },
        { german: 'Wohin fährst du im Urlaub?', english: 'Where are you going on holiday?' },
        { german: 'Woher kommst du?', english: 'Where do you come from?' },
        { german: 'Ich bin in der Küche.', english: 'I am in the kitchen.' },
        { german: 'Ich gehe in die Küche.', english: 'I am going into the kitchen.' },
      ],
      quiz: [
        { id: 'a1-wo-q1', type: 'multiple_choice', prompt: 'Choose: ___ kommst du? — Aus Italien.', options: ['Woher', 'Wo', 'Wohin'], correctAnswer: 'Woher', explanation: 'The answer names an origin, so the question is woher.' },
        { id: 'a1-wo-q2', type: 'multiple_choice', prompt: 'Choose: ___ gehst du? — Ins Kino.', options: ['Wohin', 'Wo', 'Woher'], correctAnswer: 'Wohin', explanation: 'Ins Kino is a destination, so wohin.' },
        { id: 'a1-wo-q3', type: 'multiple_choice', prompt: 'Choose: ___ ist mein Handy? — Auf dem Tisch.', options: ['Wo', 'Wohin', 'Woher'], correctAnswer: 'Wo', explanation: 'Auf dem Tisch is a location in the dative, so wo.' },
        { id: 'a1-wo-q4', type: 'multiple_choice', prompt: 'Choose: Ich bin ___ Stadt.', options: ['in der', 'in die', 'in den'], correctAnswer: 'in der', explanation: 'sein describes a location, so the dative: in der Stadt.' },
        { id: 'a1-wo-q5', type: 'multiple_choice', prompt: 'Choose: Ich fahre ___ Stadt.', options: ['in der', 'in die', 'in dem'], correctAnswer: 'in die', explanation: 'fahren is movement towards, so the accusative: in die Stadt.' },
        { id: 'a1-wo-q6', type: 'fill_blank', prompt: 'Complete: ___ fährt dieser Bus? — Zum Bahnhof.', correctAnswer: 'Wohin', explanation: 'Zum Bahnhof is a destination.' },
        { id: 'a1-wo-q7', type: 'fill_blank', prompt: 'Complete: Ich komme ___ Deutschland.', correctAnswer: 'aus', explanation: 'Countries and towns of origin take aus.' },
        { id: 'a1-wo-q8', type: 'fill_blank', prompt: 'Complete: ___ arbeitest du? — Bei Siemens.', correctAnswer: 'Wo', explanation: 'Bei Siemens is a place of work, not a destination.' },
        { id: 'a1-wo-q9', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['du', 'Wohin', 'im Sommer', 'fährst'], correctAnswer: ['Wohin', 'fährst', 'du', 'im Sommer'], explanation: 'Question word first, verb second, subject third.' },
        { id: 'a1-wo-q10', type: 'sentence_order', prompt: 'Put the question in the correct order.', tokens: ['kommen', 'Woher', 'Sie'], correctAnswer: ['Woher', 'kommen', 'Sie'], explanation: 'The formal Sie follows the verb.' },
      ],
      lesson: {
        overview:
          'English uses "where" for three different questions. German uses three different words, and each one expects a different kind of answer. Once the split is clear, it also settles a case decision, because wo and wohin pull the two-way prepositions in opposite directions.',
        coreRule:
          'wo = where at (dative) · wohin = where to (accusative) · woher = where from (aus/von).',
        detail: [
          'wo asks about a position and is answered with a dative: Wo bist du? — Im Büro. In der Küche. Bei meinen Eltern.',
          'wohin asks about a destination and is answered with an accusative or a direction word: Wohin gehst du? — In die Stadt. Nach Berlin. Zum Arzt.',
          'woher asks about origin and is answered with aus or von: Woher kommst du? — Aus Spanien. Von der Arbeit.',
          'The endings -hin and -her carry the direction: hin points away from the speaker, her points towards them.',
          'In speech wohin and woher are often split, with the ending moved to the end: Wo gehst du hin? Wo kommst du her? Both are completely normal.',
          'Because wo and wohin decide the case of the two-way prepositions, answering the wrong question produces the wrong case: Ich bin in der Stadt (wo) vs Ich gehe in die Stadt (wohin).',
          'Destinations split further: nach for cities and most countries, zu for people and article-places, in for countries that carry an article (in die Schweiz).',
        ],
        patterns: [
          'Position: Wo wohnst du? — In Hamburg. / Wo ist das Buch? — Auf dem Tisch.',
          'Destination: Wohin fährst du? — Nach Köln. / Wohin gehst du? — Ins Kino.',
          'Origin: Woher kommst du? — Aus Indien. / Woher weißt du das?',
          'Split forms: Wo gehst du hin? · Wo kommst du her?',
          'Case pair: Ich bin in der Küche. / Ich gehe in die Küche.',
        ],
        tips: [
          'Read the -hin and -her as arrows: hin goes away, her comes towards.',
          'Before choosing a case after in/an/auf, ask yourself whether the sentence answers wo or wohin.',
          'Learn the answer patterns together with the questions — aus for origin, nach/zu/in for destinations.',
        ],
        comparisons: [
          { concept: 'wo vs. wohin', explanation: 'Position vs destination — and dative vs accusative with the two-way prepositions.' },
          { concept: 'wohin vs. woher', explanation: 'Where to vs where from. The -hin/-her ending is the whole difference.' },
          { concept: 'nach vs. zu vs. in', explanation: 'nach Berlin (city), zum Arzt (person), in die Schweiz (country with an article).' },
        ],
        summary: [
          'wo = where at → dative.',
          'wohin = where to → accusative.',
          'woher = where from → aus / von.',
          '-hin points away, -her points towards.',
        ],
        mistakes: [
          { wrong: 'Wo gehst du?', why: 'A destination needs wohin.', right: 'Wohin gehst du?' },
          { wrong: 'Ich komme von Spanien.', why: 'Countries of origin take aus.', right: 'Ich komme aus Spanien.' },
          { wrong: 'Ich bin in die Stadt.', why: 'sein is a position, so the dative.', right: 'Ich bin in der Stadt.' },
          { wrong: 'Ich fahre zu Berlin.', why: 'Cities take nach.', right: 'Ich fahre nach Berlin.' },
        ],
        checks: [
          { question: 'Which word asks about a destination?', answer: 'wohin', explanation: 'And it pulls the accusative.' },
          { question: 'Which case follows wo with in/an/auf?', answer: 'Dative.', explanation: 'Ich bin in der Küche.' },
          { question: 'How do you say where you are from?', answer: 'Ich komme aus …', explanation: 'aus for countries and cities.' },
          { question: 'What is another way to say "Wohin gehst du?"', answer: 'Wo gehst du hin?', explanation: 'The ending moves to the end in speech.' },
        ],
        recap: [
          { front: 'wo', back: 'where AT → dative' },
          { front: 'wohin', back: 'where TO → accusative' },
          { front: 'woher', back: 'where FROM → aus / von' },
          { front: '-hin', back: 'away from the speaker' },
          { front: '-her', back: 'towards the speaker' },
          { front: 'Ich bin in der Küche', back: 'wo — position' },
          { front: 'Ich gehe in die Küche', back: 'wohin — destination' },
        ],
        choices: [
          { question: '___ gehst du? — Ins Kino.', options: ['Wohin', 'Wo', 'Woher'], correctIndex: 0, explanation: 'A destination.' },
          { question: '___ ist mein Handy? — Auf dem Tisch.', options: ['Wo', 'Wohin', 'Woher'], correctIndex: 0, explanation: 'A position, dative.' },
          { question: 'Ich fahre ___ Stadt.', options: ['in die', 'in der', 'in dem'], correctIndex: 0, explanation: 'Movement → accusative.' },
        ],
        blanks: [
          { sentence: '___ fährt dieser Bus? — Zum Bahnhof.', answer: 'Wohin', explanation: 'A destination.' },
          { sentence: 'Ich komme ___ Deutschland.', answer: 'aus', explanation: 'Origin takes aus.' },
          { sentence: '___ arbeitest du? — Bei Siemens.', answer: 'Wo', explanation: 'A place of work.' },
        ],
        builds: [
          { prompt: 'Build: where / are you (du) going / in summer', correctAnswer: 'Wohin fährst du im Sommer?', explanation: 'Destination takes wohin.' },
          { prompt: 'Build: where / do you (formal) / come from', correctAnswer: 'Woher kommen Sie?', explanation: 'Origin takes woher.' },
          { prompt: 'Build: I / am / in the kitchen', correctAnswer: 'Ich bin in der Küche.', explanation: 'Position → dative.' },
        ],
      },
    }),
  ],
  A2: a2Grammar.map(adaptBackendGrammarTopic),
  B1: b1Grammar.map(adaptBackendGrammarTopic),
  B2: [],
  C1: [],
  C2: [],
};

export let GRAMMAR_TOPIC_FLAT = Object.values(GRAMMAR_TOPICS_BY_LEVEL).flat();

const lazyGrammarLoaders = {
  B2: loadB2GrammarTopics,
  C1: loadC1GrammarTopics,
  C2: loadC2GrammarTopics
} satisfies Partial<Record<CEFRLevel, () => Promise<GrammarTopic[]>>>;

const lazyGrammarTopicPromises: Partial<Record<CEFRLevel, Promise<GrammarTopicDefinition[]>>> = {};

function refreshGrammarTopicFlat() {
  GRAMMAR_TOPIC_FLAT = Object.values(GRAMMAR_TOPICS_BY_LEVEL).flat();
}

export function areGrammarTopicsLoaded(level: CEFRLevel) {
  return !lazyGrammarLoaders[level] || GRAMMAR_TOPICS_BY_LEVEL[level].length > 0;
}

export async function loadGrammarTopicsForLevel(level: CEFRLevel) {
  const loader = lazyGrammarLoaders[level];

  if (!loader) {
    return GRAMMAR_TOPICS_BY_LEVEL[level];
  }

  if (GRAMMAR_TOPICS_BY_LEVEL[level].length > 0) {
    return GRAMMAR_TOPICS_BY_LEVEL[level];
  }

  lazyGrammarTopicPromises[level] ??= loader().then((topics) => {
    const convertedTopics = topics.map(adaptBackendGrammarTopic);
    GRAMMAR_TOPICS_BY_LEVEL[level] = convertedTopics;
    refreshGrammarTopicFlat();
    return convertedTopics;
  });

  return lazyGrammarTopicPromises[level]!;
}

export function getGrammarTopicById(topicId: string) {
  return GRAMMAR_TOPIC_FLAT.find((topic) => topic.id === topicId) ?? null;
}

export async function getGrammarTopicByIdAsync(topicId: string) {
  const existingTopic = getGrammarTopicById(topicId);
  const lazyLevel = topicId.startsWith('b2-')
    ? 'B2'
    : topicId.startsWith('c1-')
      ? 'C1'
      : topicId.startsWith('c2-')
        ? 'C2'
        : null;

  if (existingTopic || !lazyLevel) {
    return existingTopic;
  }

  await loadGrammarTopicsForLevel(lazyLevel);
  return getGrammarTopicById(topicId);
}

export function getDailyGrammarBite(level: CEFRLevel, referenceDate = new Date()) {
  const topics = GRAMMAR_TOPICS_BY_LEVEL[level];
  if (!topics.length) {
    return null;
  }

  const dayIndex = Math.floor(referenceDate.getTime() / (1000 * 60 * 60 * 24));
  return topics[dayIndex % topics.length];
}

export async function getDailyGrammarBiteAsync(level: CEFRLevel, referenceDate = new Date()) {
  const topics = await loadGrammarTopicsForLevel(level);
  if (!topics.length) {
    return null;
  }

  const dayIndex = Math.floor(referenceDate.getTime() / (1000 * 60 * 60 * 24));
  return topics[dayIndex % topics.length];
}
