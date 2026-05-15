import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 5 ──────────────────────────────────────────────────────────────────
export const b2Chapter05: LearningChapter = {
  id: 'b2-chapter-05-relative-clauses',
  level: 'B2',
  order: 5,
  title: 'Relative Clauses — Deep Dive',
  subtitle: 'Master relative pronouns with prepositions, genitive, and nested clauses.',
  realLifeGoal: 'Describe people, objects, and situations with precise relative clauses instead of multiple short sentences.',
  estimatedMinutes: 90,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-04-passive-advanced',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use relative pronouns after prepositions (mit dem, auf die, für den).',
    'Form genitive relative clauses (dessen/deren).',
    'Build and read nested relative clause structures.',
    'Use wo-compounds in relative clauses (womit, worüber, wofür).',
  ],
  grammarTopicIds: [
    'b2-relative-clauses-preposition',
    'b2-relative-clauses-genitive-dessen-deren',
    'b2-nested-relative-clauses',
    'b2-wo-compounds-relative',
  ],
  vocabThemes: ['Descriptions', 'People & Personalities'],
  pronunciationFocus: ['relative clause subordination drop', 'dessen/deren disambiguation', 'nested clause pacing'],
  storyPrompt: {
    title: 'Die Person, die alles verändert hat',
    topic: 'a person who changed everything — described through layered relative clauses',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-relative',
  },
  listeningPrompt: {
    title: 'An interview with a person describing their work',
    task: 'Count the relative clauses and identify which use prepositions and which use genitive (dessen/deren).',
  },
  writingPrompt: {
    title: 'Describe someone who inspires you',
    prompt: 'Write 60–80 words describing a person who inspires you. Include at least one genitive relative clause (dessen/deren), one relative clause with a preposition, and one wo-compound.',
    minWords: 60,
  },
  activities: activities('b2-chapter-05-relative-clauses', {
    grammar: 'Relative pronouns with prepositions, genitive relative clauses, and wo-compounds',
    flashcards: 'Descriptive adjectives and personality vocabulary',
    pronunciation: 'Relative clause intonation and dessen/deren stress',
    story: 'Die Person, die alles verändert hat',
    quiz: 'Relative clause construction and pronoun choice quiz',
    listening: 'Interview with dense relative clause usage',
    writing: 'Inspirational person description with complex relative clauses',
    speaking: 'Describe your ideal workplace using relative clauses',
  }),
  completionRules: completionRules('b2-chapter-05-relative-clauses', 25),
};

// ── Chapter 6 ──────────────────────────────────────────────────────────────────
export const b2Chapter06: LearningChapter = {
  id: 'b2-chapter-06-advanced-modal-verbs',
  level: 'B2',
  order: 6,
  title: 'Advanced Modal Verbs & Subtle Meanings',
  subtitle: 'Go beyond basic modals — master nuance, modal perfect, and ambiguity.',
  realLifeGoal: 'Understand and use the subtle differences between sollen/müssen, dürfen/können, and modal + Perfekt constructions.',
  estimatedMinutes: 90,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-05-relative-clauses',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Distinguish sollen (external obligation) vs müssen (internal/logical necessity).',
    'Use dürfen for permission versus prohibition.',
    'Form and interpret modal + Perfekt (muss gemacht haben, soll gesagt haben).',
    'Identify modal ambiguity (kann can mean "may" or "is able to") in context.',
  ],
  grammarTopicIds: [
    'b2-modal-nuance-sollen-muessen',
    'b2-modal-nuance-duerfen-koennen',
    'b2-modal-perfect-epistemic',
    'b2-modal-ambiguity-context',
  ],
  vocabThemes: ['Workplace Obligations', 'Permissions & Rules'],
  pronunciationFocus: ['modal stress for epistemic vs deontic meaning', 'modal + haben/sein rhythm', 'sollen vs soll\'n contraction'],
  storyPrompt: {
    title: 'Er soll es gewusst haben',
    topic: 'a workplace mystery — what did the manager know, and what was he supposed to do?',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-modals',
  },
  listeningPrompt: {
    title: 'Office conversation with obligation and speculation',
    task: 'Listen for modal verbs and decide for each: is the speaker expressing obligation, speculation, permission, or ability?',
  },
  writingPrompt: {
    title: 'Rules and speculation at work',
    prompt: 'Write 60–80 words about a workplace situation. Include: one müssen (logical necessity), one sollen (external instruction), one modal + Perfekt (speculation about past), and one dürfen.',
    minWords: 60,
  },
  activities: activities('b2-chapter-06-advanced-modal-verbs', {
    grammar: 'Modal nuance (sollen/müssen/dürfen/können), modal + Perfekt, and epistemic modals',
    flashcards: 'Obligation, permission, and speculation vocabulary',
    pronunciation: 'Modal stress and epistemic vs deontic distinction',
    story: 'Er soll es gewusst haben',
    quiz: 'Modal meaning disambiguation quiz',
    listening: 'Office dialogue with modal verbs in context',
    writing: 'Workplace scenario using modal variety',
    speaking: 'Speculate about what might have happened using modal + Perfekt',
  }),
  completionRules: completionRules('b2-chapter-06-advanced-modal-verbs', 25),
};

// ── Chapter 7 ──────────────────────────────────────────────────────────────────
export const b2Chapter07: LearningChapter = {
  id: 'b2-chapter-07-formal-communication',
  level: 'B2',
  order: 7,
  title: 'Formal Communication & Professional Emails',
  subtitle: 'Write and speak professionally — from emails to formal requests.',
  realLifeGoal: 'Write a formal email in German that is polite, clear, and indistinguishable from a native speaker\'s.',
  estimatedMinutes: 100,
  difficulty: 'medium',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-06-advanced-modal-verbs',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Structure a formal email with correct opening, body, and closing.',
    'Use indirect language and softeners (Ich würde mich freuen, Wäre es möglich).',
    'Distinguish formal from informal register consistently.',
    'Write a polite complaint or request without sounding aggressive.',
  ],
  grammarTopicIds: [
    'b2-formal-email-structure',
    'b2-indirect-requests-konjunktiv',
    'b2-formal-register-phrases',
    'b2-polite-complaint-structure',
  ],
  vocabThemes: ['Professional Communication', 'Office Language'],
  pronunciationFocus: ['formal telephone phrases', 'polite rising intonation', 'Konjunktiv II politeness markers'],
  storyPrompt: {
    title: 'Die wichtige E-Mail',
    topic: 'an employee writing a critical formal email that could decide a promotion',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-formal-email',
  },
  listeningPrompt: {
    title: 'A formal phone call at work',
    task: 'Note the formal phrases used when making a request and how the speaker softens potentially demanding statements.',
  },
  writingPrompt: {
    title: 'A formal request email',
    prompt: 'Write a formal email (70–100 words) requesting a meeting with a professor or manager. Include: a formal greeting, an indirect request using Ich würde mich freuen or Wäre es möglich, and a formal closing.',
    minWords: 70,
  },
  activities: activities('b2-chapter-07-formal-communication', {
    grammar: 'Email structure, indirect language, Konjunktiv II for politeness, formal phrases',
    flashcards: 'Professional email vocabulary and formal register expressions',
    pronunciation: 'Formal phone phrases and polite intonation patterns',
    story: 'Die wichtige E-Mail',
    quiz: 'Formal vs informal register quiz and email structure quiz',
    listening: 'Formal phone call with softened requests',
    writing: 'Formal request or complaint email',
    speaking: 'Make a polite formal request as if on a phone call',
  }),
  completionRules: completionRules('b2-chapter-07-formal-communication', 30),
};

// ── Chapter 8 ──────────────────────────────────────────────────────────────────
export const b2Chapter08: LearningChapter = {
  id: 'b2-chapter-08-argumentation',
  level: 'B2',
  order: 8,
  title: 'Argumentation & Structured Opinions',
  subtitle: 'Build clear, logical arguments in German — for discussions, essays, and debates.',
  realLifeGoal: 'Give a structured opinion in a discussion or write an argumentative paragraph that sounds convincing and well-organized.',
  estimatedMinutes: 100,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-07-formal-communication',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Structure an argument: thesis → argument → example → conclusion.',
    'Use pro/con connectors (einerseits/andererseits, zwar…aber, jedoch).',
    'Open and close a discussion contribution politely.',
    'Express partial agreement and concession naturally.',
  ],
  grammarTopicIds: [
    'b2-argument-structure-thesis',
    'b2-concession-connectors-zwar-jedoch',
    'b2-discussion-phrases-agreement',
    'b2-pro-contra-framework',
  ],
  vocabThemes: ['Argumentation', 'Discussion Phrases'],
  pronunciationFocus: ['emphasis on contrast words (einerseits, zwar, jedoch)', 'rising tone for open points', 'measured debate pacing'],
  storyPrompt: {
    title: 'Das Streitgespräch',
    topic: 'two colleagues debating remote work policy — structured argument, counter-argument, concession',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-argumentation',
  },
  listeningPrompt: {
    title: 'A radio debate panel excerpt',
    task: 'Map the argument structure: find the thesis, supporting points, counter-arguments, and conclusion.',
  },
  writingPrompt: {
    title: 'For and against: a topical question',
    prompt: 'Write a structured argument (80–110 words) for or against one position on a current topic (social media, remote work, AI, etc.). Use: einerseits/andererseits, zwar…aber or jedoch, and one concession phrase (auch wenn, trotzdem).',
    minWords: 80,
  },
  activities: activities('b2-chapter-08-argumentation', {
    grammar: 'Argument structure, concession connectors, pro/contra framework, discussion phrases',
    flashcards: 'Argumentation vocabulary and discussion idioms',
    pronunciation: 'Contrast word emphasis and debate pacing',
    story: 'Das Streitgespräch',
    quiz: 'Argumentation structure and connector quiz',
    listening: 'Radio debate with structured arguments',
    writing: 'Structured for/against argument paragraph',
    speaking: 'Give a 90-second structured opinion on a topic of your choice',
  }),
  completionRules: completionRules('b2-chapter-08-argumentation', 30),
};
