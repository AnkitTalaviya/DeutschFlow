// ─────────────────────────────────────────────────────────────────────────────
// Grammar Topics — Backend Source of Truth
//
// HOW TO ADD A NEW TOPIC:
//   1. Copy one of the examples below
//   2. Give it a unique id (e.g. 'a1-my-new-topic')
//   3. Set the correct level, category, difficulty
//   4. Fill in lesson and practice sections
//   5. Restart the backend — it appears in the app immediately
//
// Topics here are MERGED with the frontend static grammar data.
// Backend topics take priority if they share the same id.
// ─────────────────────────────────────────────────────────────────────────────

import type { GrammarTopic, CEFRLevel } from '../types.js';

// ── A1 Topics ─────────────────────────────────────────────────────────────────

const a1Topics: GrammarTopic[] = [
  {
    id: 'a1-sentence-structure',
    level: 'A1',
    category: 'Word Order',
    title: 'Basic German Sentence Structure',
    shortDescription: 'Subject–Verb–Object: the foundation of every German sentence.',
    whyItMatters: 'Without understanding where the verb goes, every sentence will feel wrong.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    lesson: {
      overview: 'In a simple German main clause, the verb is always in second position.',
      coreRule: 'Subject + Verb + Rest. The verb is ALWAYS in position 2.',
      detailedExplanation: [
        'German uses Subject–Verb–Object (SVO) order in basic sentences, just like English.',
        'However, German is stricter: the conjugated verb must be the SECOND element.',
        'If you move something to the front (like a time word), the verb still stays in position 2, so the subject moves to position 3.',
        'This is called the V2 rule (Verb-second rule).',
      ],
      memoryTips: ['Think of position 2 as a slot that the verb can never leave in a main clause.'],
      commonMistakes: [
        { mistake: 'Heute ich gehe zur Schule.', whyWrong: 'Verb (gehe) is in position 3, not 2.', correctForm: 'Heute gehe ich zur Schule.' },
        { mistake: 'Ich gehe heute nicht zur Schule nicht.', whyWrong: 'Nicht should come at the end or before the word being negated.', correctForm: 'Ich gehe heute nicht zur Schule.' },
      ],
      examples: [
        { german: 'Ich trinke Kaffee.', english: 'I drink coffee.', breakdown: 'Subj + Verb + Obj' },
        { german: 'Heute trinke ich Kaffee.', english: 'Today I drink coffee.', breakdown: 'Time + Verb + Subj + Obj (V2 inversion)' },
        { german: 'Er liest ein Buch.', english: 'He reads a book.', breakdown: 'Subj + Verb + Obj' },
      ],
      quickSummary: ['Verb is always in position 2.', 'SVO in basic sentences.', 'Time-first triggers inversion (V2).'],
    },
    practice: {
      quickChecks: [
        { question: 'Where does the verb go in a German main clause?', answer: 'Always in second position.' },
        { question: 'What happens when a time expression starts the sentence?', answer: 'The subject and verb swap (inversion): Time + Verb + Subject.' },
      ],
      multipleChoice: [
        { question: 'Which sentence is correct?', options: ['Heute ich lerne Deutsch.', 'Heute lerne ich Deutsch.', 'Heute Deutsch ich lerne.'], correctIndex: 1, explanation: 'The verb must be in position 2, so after "Heute" comes "lerne".' },
      ],
    },
    reviewCards: [{ front: 'V2 rule', back: 'The conjugated verb must always be in second position in a German main clause.' }],
    tags: ['word-order', 'basics', 'v2'],
  },
  {
    id: 'a1-personal-pronouns',
    level: 'A1',
    category: 'Pronouns',
    title: 'Personal Pronouns (Nominative)',
    shortDescription: 'ich, du, er, sie, es, wir, ihr, Sie — the subject pronouns.',
    whyItMatters: 'You need these to talk about yourself and others. Every verb conjugation depends on them.',
    difficulty: 'easy',
    estimatedMinutes: 8,
    lesson: {
      overview: 'German has eight nominative personal pronouns used as sentence subjects.',
      coreRule: 'Each pronoun triggers a specific verb ending. Learn the pronoun + ending together.',
      detailedExplanation: [
        'ich = I (1st person singular)',
        'du = you (informal singular)',
        'er/sie/es = he/she/it',
        'wir = we',
        'ihr = you (informal plural)',
        'sie = they | Sie = You (formal)',
        'Note: sie (she/they) and Sie (formal you) look identical — context and capitalization tell them apart.',
      ],
      memoryTips: ['Sie (capital S) is always formal/polite, regardless of singular or plural.'],
      examples: [
        { german: 'Ich heiße Ankit.', english: 'My name is Ankit.' },
        { german: 'Er kommt aus Deutschland.', english: 'He comes from Germany.' },
        { german: 'Wir lernen Deutsch.', english: 'We are learning German.' },
        { german: 'Wie heißen Sie?', english: 'What is your name? (formal)' },
      ],
      quickSummary: ['8 nominative pronouns.', 'sie vs. Sie: lowercase=she/they, uppercase=formal you.', 'Each pronoun has its own verb ending.'],
    },
    practice: {
      quickChecks: [
        { question: 'What is the difference between "sie" and "Sie"?', answer: 'Lowercase "sie" means she or they. Uppercase "Sie" is formal you.' },
        { question: 'Which pronoun do you use to address a professor politely?', answer: 'Sie (formal you).' },
      ],
      fillInTheBlank: [
        { sentence: '___ komme aus Indien. (I)', answer: 'Ich', explanation: 'First person singular.' },
        { sentence: '___ sind meine Freunde. (They)', answer: 'Sie', explanation: 'Third person plural.' },
      ],
    },
    reviewCards: [
      { front: 'ich / du / er / sie / es', back: 'I / you (informal) / he / she / it' },
      { front: 'wir / ihr / sie / Sie', back: 'we / you-plural / they / You (formal)' },
    ],
    tags: ['pronouns', 'basics', 'nominative'],
  },
  {
    id: 'a1-sein',
    level: 'A1',
    category: 'Verbs',
    title: 'The Verb "sein" (to be)',
    shortDescription: 'sein is irregular and used constantly — for names, origins, and descriptions.',
    whyItMatters: 'sein is the most important German verb. You need it in every conversation.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    lesson: {
      overview: 'sein is the German verb "to be". It is highly irregular and must be memorized.',
      coreRule: 'Memorize the full conjugation: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.',
      detailedExplanation: [
        'sein is used to state identity (Ich bin Ankit), nationality (Ich bin Inder), and attributes (Er ist groß).',
        'Unlike regular verbs, sein does not follow the standard -en ending pattern.',
        'In the V2 rule, sein follows the same word-order rules as all other verbs.',
      ],
      examples: [
        { german: 'Ich bin Student.', english: 'I am a student.' },
        { german: 'Sie ist müde.', english: 'She is tired.' },
        { german: 'Wir sind in Berlin.', english: 'We are in Berlin.' },
        { german: 'Sind Sie Herr Müller?', english: 'Are you Mr. Müller? (formal)' },
      ],
      quickSummary: ['bin / bist / ist / sind / seid / sind', 'Irregular — must memorize.', 'Used for identity, origin, and description.'],
    },
    practice: {
      quickChecks: [
        { question: 'Conjugate "sein" for "ich"', answer: 'ich bin' },
        { question: 'Conjugate "sein" for "wir"', answer: 'wir sind' },
        { question: 'Conjugate "sein" for "er/sie/es"', answer: 'er/sie/es ist' },
      ],
      fillInTheBlank: [
        { sentence: 'Du ___ mein Freund.', answer: 'bist' },
        { sentence: 'Ihr ___ sehr nett.', answer: 'seid' },
      ],
    },
    reviewCards: [
      { front: 'sein conjugation (singular)', back: 'ich bin / du bist / er–sie–es ist' },
      { front: 'sein conjugation (plural)', back: 'wir sind / ihr seid / sie–Sie sind' },
    ],
    tags: ['verbs', 'sein', 'basics', 'irregular'],
  },
];

// ── A2 Topics ─────────────────────────────────────────────────────────────────
// Add your A2 grammar topics here following the same pattern as A1 above.

const a2Topics: GrammarTopic[] = [
  // Example:
  // {
  //   id: 'a2-perfekt-haben',
  //   level: 'A2',
  //   category: 'Tense',
  //   title: 'Perfekt with haben',
  //   ...
  // },
];

// ── B1 Topics ─────────────────────────────────────────────────────────────────

const b1Topics: GrammarTopic[] = [];

// ── B2 Topics ─────────────────────────────────────────────────────────────────

const b2Topics: GrammarTopic[] = [];

// ── C1 Topics ─────────────────────────────────────────────────────────────────

const c1Topics: GrammarTopic[] = [];

// ── C2 Topics ─────────────────────────────────────────────────────────────────

const c2Topics: GrammarTopic[] = [];

// ── Aggregated export ─────────────────────────────────────────────────────────

export const ALL_GRAMMAR_TOPICS: GrammarTopic[] = [
  ...a1Topics,
  ...a2Topics,
  ...b1Topics,
  ...b2Topics,
  ...c1Topics,
  ...c2Topics,
];

export function getGrammarTopicsByLevel(level: CEFRLevel): GrammarTopic[] {
  return ALL_GRAMMAR_TOPICS.filter((t) => t.level === level);
}

export function getGrammarTopicById(id: string): GrammarTopic | undefined {
  return ALL_GRAMMAR_TOPICS.find((t) => t.id === id);
}
