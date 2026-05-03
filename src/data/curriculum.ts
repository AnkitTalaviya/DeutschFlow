import type { CEFRLevel } from '../types';

export interface LearningUnit {
  id: string;
  level: CEFRLevel;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: number;
  icon: string;
  color: 'indigo' | 'violet' | 'purple' | 'pink' | 'rose' | 'amber';
  content: {
    grammarTopicIds: string[];
    vocabThemes: string[];
  };
  requirements: {
    requiredUnitIds: string[];
    minGrammarTopics: number;
  };
}

const UNITS: LearningUnit[] = [
  // ── A1 ────────────────────────────────────────────────────────────────────
  {
    id: 'a1-1',
    level: 'A1', order: 1, color: 'indigo',
    icon: '👋',
    title: 'Hello, Germany!',
    subtitle: 'Greetings & Sentence Basics',
    description: 'Say hello, introduce yourself, and build your very first German sentences.',
    estimatedMinutes: 50,
    content: {
      grammarTopicIds: ['a1-sentence-basics', 'a1-personal-pronouns', 'a1-formal-informal-you', 'a1-yes-no-questions'],
      vocabThemes: ['Greetings', 'Daily Conversation'],
    },
    requirements: { requiredUnitIds: [], minGrammarTopics: 2 },
  },
  {
    id: 'a1-2',
    level: 'A1', order: 2, color: 'indigo',
    icon: '📚',
    title: 'Words Have Gender',
    subtitle: 'Nouns, Articles & Plurals',
    description: 'Every German noun has a gender. Master der/die/das and plurals to talk about the world around you.',
    estimatedMinutes: 60,
    content: {
      grammarTopicIds: ['a1-definite-articles', 'a1-indefinite-articles', 'a1-noun-gender', 'a1-plural-basics', 'a1-noun-capitalization'],
      vocabThemes: ['Family', 'Common Nouns'],
    },
    requirements: { requiredUnitIds: ['a1-1'], minGrammarTopics: 3 },
  },
  {
    id: 'a1-3',
    level: 'A1', order: 3, color: 'indigo',
    icon: '⚡',
    title: 'Action & Being',
    subtitle: 'Core Verbs & Present Tense',
    description: 'Learn sein, haben, and how to conjugate regular and irregular verbs in the present.',
    estimatedMinutes: 65,
    content: {
      grammarTopicIds: ['a1-sein-haben-werden', 'a1-regular-present-verbs', 'a1-irregular-present-verbs', 'a1-v2-rule', 'a1-modal-verbs-basics'],
      vocabThemes: ['Verbs', 'Work'],
    },
    requirements: { requiredUnitIds: ['a1-2'], minGrammarTopics: 3 },
  },
  {
    id: 'a1-4',
    level: 'A1', order: 4, color: 'indigo',
    icon: '❓',
    title: 'Questions & Objects',
    subtitle: 'W-Questions & Accusative Case',
    description: 'Ask who, what, where, when — and learn how the accusative case changes articles.',
    estimatedMinutes: 60,
    content: {
      grammarTopicIds: ['a1-w-questions', 'a1-nominative-case', 'a1-accusative-case', 'a1-accusative-article-changes', 'a1-personal-pronouns-accusative'],
      vocabThemes: ['Questions', 'City & Directions'],
    },
    requirements: { requiredUnitIds: ['a1-3'], minGrammarTopics: 3 },
  },
  {
    id: 'a1-5',
    level: 'A1', order: 5, color: 'indigo',
    icon: '🏠',
    title: 'Real-Life German',
    subtitle: 'Negation, Possession & Dative',
    description: 'Say no, talk about your things, and introduce the dative — the case for giving and receiving.',
    estimatedMinutes: 65,
    content: {
      grammarTopicIds: ['a1-negation-nicht', 'a1-negation-kein', 'a1-possessive-determiners', 'a1-dative-case-intro', 'a1-dative-articles'],
      vocabThemes: ['Food & Drinks', 'Housing / Apartment', 'Shopping'],
    },
    requirements: { requiredUnitIds: ['a1-4'], minGrammarTopics: 3 },
  },
  {
    id: 'a1-6',
    level: 'A1', order: 6, color: 'indigo',
    icon: '🎓',
    title: 'A1 Checkpoint',
    subtitle: 'Separable Verbs, Past & Connectors',
    description: 'Wrap up A1 by learning separable verbs, the Perfekt tense, and how to link clauses.',
    estimatedMinutes: 70,
    content: {
      grammarTopicIds: ['a1-separable-verbs', 'a1-perfekt-intro', 'a1-perfekt-haben', 'a1-subordinate-clauses-weil', 'a1-main-clause-connectors'],
      vocabThemes: ['Travel & Train Station', 'Hobbies', 'Numbers & Time'],
    },
    requirements: { requiredUnitIds: ['a1-5'], minGrammarTopics: 3 },
  },

  // ── A2 ────────────────────────────────────────────────────────────────────
  {
    id: 'a2-1',
    level: 'A2', order: 1, color: 'violet',
    icon: '⏪',
    title: 'The Past Tense',
    subtitle: 'Perfekt & Präteritum',
    description: 'Tell stories about what happened. Learn both past tenses and when to use each.',
    estimatedMinutes: 65,
    content: {
      grammarTopicIds: ['a2-perfekt-review', 'a2-praeteritum-regular', 'a2-praeteritum-irregular', 'a2-haben-sein-auxiliary'],
      vocabThemes: ['Daily Conversation'],
    },
    requirements: { requiredUnitIds: ['a1-6'], minGrammarTopics: 2 },
  },
  {
    id: 'a2-2',
    level: 'A2', order: 2, color: 'violet',
    icon: '🤝',
    title: 'Social & Daily Life',
    subtitle: 'Dative Advanced & Reflexive Verbs',
    description: 'Navigate daily situations: at the doctor, in a restaurant, talking about routines.',
    estimatedMinutes: 70,
    content: {
      grammarTopicIds: ['a2-dative-advanced', 'a2-reflexive-verbs', 'a2-separable-verbs-past', 'a2-two-way-prepositions'],
      vocabThemes: ['Doctor Appointment', 'Body & Health', 'Restaurant & Café'],
    },
    requirements: { requiredUnitIds: ['a2-1'], minGrammarTopics: 2 },
  },
  {
    id: 'a2-3',
    level: 'A2', order: 3, color: 'violet',
    icon: '🔍',
    title: 'Describing & Comparing',
    subtitle: 'Comparatives, Superlatives & Adjective Endings',
    description: 'Express that something is bigger, better, or the best — and add adjectives to nouns correctly.',
    estimatedMinutes: 65,
    content: {
      grammarTopicIds: ['a2-comparative-adjectives', 'a2-superlative-adjectives', 'a2-adjective-endings-dative', 'a2-adverbs'],
      vocabThemes: ['Clothing', 'Shopping'],
    },
    requirements: { requiredUnitIds: ['a2-2'], minGrammarTopics: 2 },
  },
  {
    id: 'a2-4',
    level: 'A2', order: 4, color: 'violet',
    icon: '🔗',
    title: 'Complex Sentences',
    subtitle: 'Subordinate Clauses & Temporal Conjunctions',
    description: 'Link ideas together with weil, dass, wenn, and als to express reason, time, and conditions.',
    estimatedMinutes: 70,
    content: {
      grammarTopicIds: ['a2-subordinate-clauses-weil', 'a2-subordinate-clauses-dass', 'a2-wenn-temporal', 'a2-als-temporal'],
      vocabThemes: ['University', 'Work'],
    },
    requirements: { requiredUnitIds: ['a2-3'], minGrammarTopics: 2 },
  },
  {
    id: 'a2-5',
    level: 'A2', order: 5, color: 'violet',
    icon: '🎓',
    title: 'A2 Checkpoint',
    subtitle: 'Politeness, Future & Genitive',
    description: 'Polish your A2 German: polite requests with Konjunktiv II, talking about the future, and possession.',
    estimatedMinutes: 70,
    content: {
      grammarTopicIds: ['a2-konjunktiv-ii-basics', 'a2-werden-future', 'a2-genitive-intro', 'a2-relative-pronouns'],
      vocabThemes: ['German Bureaucracy', 'Ausländerbehörde / Visa'],
    },
    requirements: { requiredUnitIds: ['a2-4'], minGrammarTopics: 2 },
  },

  // ── B1 ────────────────────────────────────────────────────────────────────
  {
    id: 'b1-1',
    level: 'B1', order: 1, color: 'purple',
    icon: '🔄',
    title: 'Passive Voice',
    subtitle: 'Passive Present & Past',
    description: 'Describe processes and events where the actor is unknown or unimportant.',
    estimatedMinutes: 70,
    content: {
      grammarTopicIds: ['b1-passive-present', 'b1-passive-past', 'b1-passive-modal', 'b1-passive-alternatives'],
      vocabThemes: ['Work'],
    },
    requirements: { requiredUnitIds: ['a2-5'], minGrammarTopics: 2 },
  },
  {
    id: 'b1-2',
    level: 'B1', order: 2, color: 'purple',
    icon: '💬',
    title: 'Indirect Speech',
    subtitle: 'Konjunktiv I & Reported Speech',
    description: 'Report what others said — essential for news, formal writing, and advanced conversation.',
    estimatedMinutes: 75,
    content: {
      grammarTopicIds: ['b1-konjunktiv-i', 'b1-reported-speech', 'b1-konjunktiv-ii-advanced'],
      vocabThemes: ['Daily Conversation'],
    },
    requirements: { requiredUnitIds: ['b1-1'], minGrammarTopics: 2 },
  },
  {
    id: 'b1-3',
    level: 'B1', order: 3, color: 'purple',
    icon: '🏗️',
    title: 'Complex Sentences',
    subtitle: 'Relative Clauses & da-Compounds',
    description: 'Build rich, layered sentences with relative clauses and da/wo-compounds.',
    estimatedMinutes: 80,
    content: {
      grammarTopicIds: ['b1-relative-clauses', 'b1-da-compounds', 'b1-infinitive-constructions', 'b1-temporal-clauses'],
      vocabThemes: ['University'],
    },
    requirements: { requiredUnitIds: ['b1-2'], minGrammarTopics: 2 },
  },
  {
    id: 'b1-4',
    level: 'B1', order: 4, color: 'purple',
    icon: '📐',
    title: 'Advanced Cases',
    subtitle: 'Genitive & Advanced Prepositions',
    description: 'Master the genitive case and tricky prepositions that take specific cases.',
    estimatedMinutes: 75,
    content: {
      grammarTopicIds: ['b1-genitive-case', 'b1-genitive-prepositions', 'b1-dative-genitive-prepositions'],
      vocabThemes: ['Work'],
    },
    requirements: { requiredUnitIds: ['b1-3'], minGrammarTopics: 2 },
  },
  {
    id: 'b1-5',
    level: 'B1', order: 5, color: 'purple',
    icon: '🎓',
    title: 'B1 Checkpoint',
    subtitle: 'Participial Phrases & Modal Nuances',
    description: 'Reach B1 mastery with extended participial phrases and subtle uses of modal verbs.',
    estimatedMinutes: 80,
    content: {
      grammarTopicIds: ['b1-extended-adjective', 'b1-modal-subjective-meaning', 'b1-complex-word-order'],
      vocabThemes: ['Work'],
    },
    requirements: { requiredUnitIds: ['b1-4'], minGrammarTopics: 2 },
  },

  // ── B2 ────────────────────────────────────────────────────────────────────
  {
    id: 'b2-1',
    level: 'B2', order: 1, color: 'pink',
    icon: '🔀',
    title: 'Advanced Passive',
    subtitle: 'Passive with Modals & Alternatives',
    description: 'Use passive constructions with modal verbs and discover elegant passive alternatives.',
    estimatedMinutes: 80,
    content: {
      grammarTopicIds: ['b2-passive-modal', 'b2-passive-alternatives', 'b2-zustandspassiv'],
      vocabThemes: ['Work'],
    },
    requirements: { requiredUnitIds: ['b1-5'], minGrammarTopics: 2 },
  },
  {
    id: 'b2-2',
    level: 'B2', order: 2, color: 'pink',
    icon: '✍️',
    title: 'Participial Phrases',
    subtitle: 'Extended Attributes & Nominalization',
    description: 'Write and read complex noun phrases — a hallmark of written German.',
    estimatedMinutes: 85,
    content: {
      grammarTopicIds: ['b2-participial-phrases', 'b2-nominalization', 'b2-extended-adjective-advanced'],
      vocabThemes: ['University'],
    },
    requirements: { requiredUnitIds: ['b2-1'], minGrammarTopics: 2 },
  },
  {
    id: 'b2-3',
    level: 'B2', order: 3, color: 'pink',
    icon: '🎭',
    title: 'Modal Particles & Register',
    subtitle: 'Advanced Conjunctions & Discourse Markers',
    description: 'Sound authentically German with modal particles (doch, ja, mal) and formal discourse.',
    estimatedMinutes: 85,
    content: {
      grammarTopicIds: ['b2-modal-particles', 'b2-advanced-conjunctions', 'b2-konjunktiv-subjunctive'],
      vocabThemes: ['Daily Conversation'],
    },
    requirements: { requiredUnitIds: ['b2-2'], minGrammarTopics: 2 },
  },
  {
    id: 'b2-4',
    level: 'B2', order: 4, color: 'pink',
    icon: '🎓',
    title: 'B2 Checkpoint',
    subtitle: 'Stylistic Variation & Complex Structures',
    description: 'Consolidate B2 with stylistic choices, subjunctive, and advanced sentence architecture.',
    estimatedMinutes: 90,
    content: {
      grammarTopicIds: ['b2-stylistic-variation', 'b2-complex-clauses', 'b2-register-formal'],
      vocabThemes: ['Work', 'University'],
    },
    requirements: { requiredUnitIds: ['b2-3'], minGrammarTopics: 2 },
  },

  // ── C1 ────────────────────────────────────────────────────────────────────
  {
    id: 'c1-1',
    level: 'C1', order: 1, color: 'rose',
    icon: '🎓',
    title: 'Academic German',
    subtitle: 'Formal Structures & Complex Syntax',
    description: 'Write and speak at university level — formal language, complex connectors, academic tone.',
    estimatedMinutes: 90,
    content: {
      grammarTopicIds: ['c1-academic-structures', 'c1-complex-connectors', 'c1-formal-register'],
      vocabThemes: ['University', 'Work'],
    },
    requirements: { requiredUnitIds: ['b2-4'], minGrammarTopics: 2 },
  },
  {
    id: 'c1-2',
    level: 'C1', order: 2, color: 'rose',
    icon: '💡',
    title: 'Advanced Subjunctive',
    subtitle: 'Konjunktiv II & Modality',
    description: 'Express hypothesis, doubt, and nuanced politeness with advanced subjunctive forms.',
    estimatedMinutes: 90,
    content: {
      grammarTopicIds: ['c1-konjunktiv-ii-advanced', 'c1-modal-verbs-subjective', 'c1-conditional-clauses'],
      vocabThemes: ['Daily Conversation'],
    },
    requirements: { requiredUnitIds: ['c1-1'], minGrammarTopics: 2 },
  },
  {
    id: 'c1-3',
    level: 'C1', order: 3, color: 'rose',
    icon: '🖋️',
    title: 'Stylistics & Variation',
    subtitle: 'Extended Participials & Register Shifts',
    description: 'Vary your style between formal, academic, and colloquial registers with precision.',
    estimatedMinutes: 95,
    content: {
      grammarTopicIds: ['c1-extended-participial', 'c1-register-variation', 'c1-advanced-nominalization'],
      vocabThemes: ['Work'],
    },
    requirements: { requiredUnitIds: ['c1-2'], minGrammarTopics: 2 },
  },
  {
    id: 'c1-4',
    level: 'C1', order: 4, color: 'rose',
    icon: '🏆',
    title: 'C1 Checkpoint',
    subtitle: 'Modal Particles & Official Language',
    description: 'Reach C1 mastery: subtle modal particles, official language patterns, and expressive nuance.',
    estimatedMinutes: 90,
    content: {
      grammarTopicIds: ['c1-modal-particles-advanced', 'c1-official-language', 'c1-complex-word-order'],
      vocabThemes: ['Work', 'University'],
    },
    requirements: { requiredUnitIds: ['c1-3'], minGrammarTopics: 2 },
  },

  // ── C2 ────────────────────────────────────────────────────────────────────
  {
    id: 'c2-1',
    level: 'C2', order: 1, color: 'amber',
    icon: '📖',
    title: 'Literary & Idiomatic',
    subtitle: 'Literary Structures & Idioms',
    description: 'Read and write literary German. Understand idioms, figurative language, and high-register expression.',
    estimatedMinutes: 100,
    content: {
      grammarTopicIds: ['c2-literary-structures', 'c2-idiomatic-expressions', 'c2-figurative-language'],
      vocabThemes: ['Daily Conversation'],
    },
    requirements: { requiredUnitIds: ['c1-4'], minGrammarTopics: 2 },
  },
  {
    id: 'c2-2',
    level: 'C2', order: 2, color: 'amber',
    icon: '🌟',
    title: 'Near-Native Fluency',
    subtitle: 'Colloquial, Regional & Stylistic Mastery',
    description: 'Polish colloquial speech, regional nuances, and stylistic range to approach native fluency.',
    estimatedMinutes: 100,
    content: {
      grammarTopicIds: ['c2-colloquial-grammar', 'c2-regional-variation', 'c2-style-mastery'],
      vocabThemes: ['Daily Conversation'],
    },
    requirements: { requiredUnitIds: ['c2-1'], minGrammarTopics: 2 },
  },
  {
    id: 'c2-3',
    level: 'C2', order: 3, color: 'amber',
    icon: '🎓',
    title: 'C2 Mastery',
    subtitle: 'Advanced Discourse & Full Proficiency',
    description: 'Complete your German journey. Complex argumentation, advanced discourse, and full written proficiency.',
    estimatedMinutes: 100,
    content: {
      grammarTopicIds: ['c2-advanced-discourse', 'c2-full-proficiency', 'c2-written-mastery'],
      vocabThemes: ['Work', 'University'],
    },
    requirements: { requiredUnitIds: ['c2-2'], minGrammarTopics: 2 },
  },
];

export const CURRICULUM_BY_LEVEL: Record<CEFRLevel, LearningUnit[]> = {
  A1: UNITS.filter((u) => u.level === 'A1'),
  A2: UNITS.filter((u) => u.level === 'A2'),
  B1: UNITS.filter((u) => u.level === 'B1'),
  B2: UNITS.filter((u) => u.level === 'B2'),
  C1: UNITS.filter((u) => u.level === 'C1'),
  C2: UNITS.filter((u) => u.level === 'C2'),
};

export function getAllUnits(): LearningUnit[] {
  return UNITS;
}

export function getUnit(id: string): LearningUnit | undefined {
  return UNITS.find((u) => u.id === id);
}
