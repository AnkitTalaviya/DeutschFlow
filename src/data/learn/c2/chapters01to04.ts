import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 1 ──────────────────────────────────────────────────────────────────
export const c2Chapter01: LearningChapter = {
  id: 'c2-chapter-01-bridge-c1-to-native',
  level: 'C2',
  order: 1,
  title: 'C2 Bridge: From Advanced to Near-Native Fluency',
  subtitle: 'Identify your remaining C1 gaps and take the leap to spontaneous native-level expression.',
  realLifeGoal: 'Communicate in German with the flexibility of a native speaker — no structural hesitation, no register errors, no learner markers.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  outcomes: [
    'Identify persistent C1-level weak areas (modal particles, register control, precision gaps).',
    'Produce German that a native speaker cannot identify as "learner language".',
    'Switch between registers spontaneously without cognitive load.',
    'Understand and reproduce the natural rhythm and prosody of authentic German.',
  ],
  grammarTopicIds: [
    'c2-c1-gap-analysis',
    'c2-native-sentence-flexibility',
    'c2-register-spontaneity',
    'c2-prosody-natural-speech',
  ],
  vocabThemes: ['C2 Bridge Vocabulary', 'Register & Spontaneous Expression'],
  pronunciationFocus: ['natural native prosody', 'register-appropriate rhythm', 'spontaneous speech fluency markers'],
  storyPrompt: {
    title: 'Der Übergang',
    topic: 'a reflection on the moment a learner stops translating and starts thinking in German — the experience of crossing into near-native fluency',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-bridge',
  },
  listeningPrompt: {
    title: 'Unscripted native conversation',
    task: 'Listen to an unscripted dialogue between native speakers. Count learner markers you would have produced (hesitation, overformality, register errors). Note any vocabulary or phrasing you did not immediately understand.',
  },
  writingPrompt: {
    title: 'C2 self-assessment',
    prompt: 'Write 100–130 words assessing your German at this point. Which skills feel near-native? Which still feel constructed? Which register feels most natural? Be precise — use examples from your own recent German use.',
    minWords: 100,
  },
  activities: activities('c2-chapter-01-bridge-c1-to-native', {
    grammar: 'C1 gap diagnosis: modal particles, register, prosody, sentence flexibility',
    flashcards: 'C2 bridge vocabulary — high-frequency native expressions and register markers',
    pronunciation: 'Natural native prosody and spontaneous speech rhythm',
    story: 'Der Übergang',
    quiz: 'C1/C2 boundary: register, particles, syntax, and native-level accuracy quiz',
    listening: 'Unscripted native conversation with learner-marker analysis',
    writing: 'C2 self-assessment: precise, register-appropriate, near-native',
    speaking: 'Introduce yourself at C2 level — zero learner markers, maximum naturalness',
    reformulation: 'Reformulate five C1-level sentences into near-native alternatives',
  }),
  completionRules: completionRules('c2-chapter-01-bridge-c1-to-native', 40),
};

// ── Chapter 2 ──────────────────────────────────────────────────────────────────
export const c2Chapter02: LearningChapter = {
  id: 'c2-chapter-02-style-register-control',
  level: 'C2',
  order: 2,
  title: 'Style & Register Control',
  subtitle: 'Command four registers — formal, informal, academic, and colloquial — and shift between them on demand.',
  realLifeGoal: 'Write the same content in four different registers without sounding unnatural in any of them.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-01-bridge-c1-to-native',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Identify the defining markers of formal, informal, academic, and colloquial German.',
    'Rewrite any text in any of the four registers without changing the core meaning.',
    'Detect register errors in a text and correct them.',
    'Produce spontaneous register switches in conversation without planning.',
  ],
  grammarTopicIds: [
    'c2-register-four-level-mastery',
    'c2-tone-shifting-written-spoken',
    'c2-code-switching-register',
    'c2-style-variation-same-content',
  ],
  vocabThemes: ['Register-Specific Vocabulary', 'Style Markers & Tone Words'],
  pronunciationFocus: ['colloquial reduction patterns', 'formal speech precision', 'code-switching prosody'],
  storyPrompt: {
    title: 'Vier Stimmen',
    topic: 'the same event described in four different registers by four different narrators — a model of style contrast and analysis',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-register',
  },
  listeningPrompt: {
    title: 'A conversation that shifts registers mid-flow',
    task: 'Note every register shift. What triggers the shift — topic, person, emotion? How does the speaker signal the change linguistically?',
  },
  writingPrompt: {
    title: 'Four-register rewrite',
    prompt: 'Take a 3–4 sentence description of a conflict at work. Rewrite it in all four registers: (1) formal business email, (2) casual message to a friend, (3) academic analysis, (4) heated colloquial argument. Each version 40–60 words.',
    minWords: 160,
  },
  activities: activities('c2-chapter-02-style-register-control', {
    grammar: 'Four-register system: markers, tone, syntax, vocabulary for each register',
    flashcards: 'Register-specific vocabulary sets and style marker collocations',
    pronunciation: 'Colloquial reduction, formal precision, and code-switching prosody',
    story: 'Vier Stimmen',
    quiz: 'Register identification, correction, and production quiz',
    listening: 'Register-shifting conversation with analysis',
    writing: 'Four-register parallel rewrite task',
    speaking: 'Describe the same situation in four registers back-to-back — 30 seconds each',
    reformulation: 'Reformulate academic text into colloquial German and back',
  }),
  completionRules: completionRules('c2-chapter-02-style-register-control', 40),
};

// ── Chapter 3 ──────────────────────────────────────────────────────────────────
export const c2Chapter03: LearningChapter = {
  id: 'c2-chapter-03-advanced-syntax-variation',
  level: 'C2',
  order: 3,
  title: 'Advanced Syntax & Sentence Variation',
  subtitle: 'Move beyond correct German — master the full range of syntactic structures for deliberate stylistic effect.',
  realLifeGoal: 'Write a paragraph where every sentence has a distinct, intentional structure — with no two sentences built the same way.',
  estimatedMinutes: 115,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-02-style-register-control',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Use advanced inversion (nicht nur…sondern auch, kaum…da, weder…noch) with all subject types.',
    'Construct parenthetical insertions (Einschübe) for elaboration and irony.',
    'Build apposition constructions that replace relative clauses elegantly.',
    'Vary sentence length and complexity rhythmically for stylistic effect.',
  ],
  grammarTopicIds: [
    'c2-inversion-advanced-all-fronted',
    'c2-parenthetical-constructions',
    'c2-apposition-elaboration',
    'c2-sentence-rhythm-variation',
  ],
  vocabThemes: ['Syntactic Connectors', 'Structural Variation Markers'],
  pronunciationFocus: ['parenthetical intonation drop', 'inversion emphasis patterns', 'sentence-length rhythm contrast'],
  storyPrompt: {
    title: 'Die Architektur des Satzes',
    topic: 'a literary essay on how sentence structure shapes meaning — itself written with deliberate, analyzed syntactic variety',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-syntax',
  },
  listeningPrompt: {
    title: 'A literary reading or essay spoken aloud',
    task: 'Map the syntactic variety: mark inversions, parentheticals, appositions, and sentence-length patterns. What is the effect of each choice?',
  },
  writingPrompt: {
    title: 'Syntactic showcase paragraph',
    prompt: 'Write a 130–160 word paragraph on any topic. Requirements: each of the eight sentences must use a different syntactic pattern. Include at least one inversion, one parenthetical, one apposition, one extremely short sentence (under 5 words), and one extended complex sentence.',
    minWords: 130,
  },
  activities: activities('c2-chapter-03-advanced-syntax-variation', {
    grammar: 'Advanced inversion, parentheticals, apposition, sentence-rhythm variation',
    flashcards: 'Syntactic connector vocabulary and structural variation phrases',
    pronunciation: 'Parenthetical intonation and sentence-length rhythm patterns',
    story: 'Die Architektur des Satzes',
    quiz: 'Advanced syntax construction and stylistic analysis quiz',
    listening: 'Literary reading with syntactic structure analysis',
    writing: 'Syntactic showcase paragraph with deliberate variety',
    speaking: 'Retell a story varying sentence structure deliberately — no repeated patterns',
    reformulation: 'Rewrite five monotonous paragraphs with syntactic variety',
  }),
  completionRules: completionRules('c2-chapter-03-advanced-syntax-variation', 40),
};

// ── Chapter 4 ──────────────────────────────────────────────────────────────────
export const c2Chapter04: LearningChapter = {
  id: 'c2-chapter-04-precision-nuance-expression',
  level: 'C2',
  order: 4,
  title: 'Precision & Nuance in Expression',
  subtitle: 'Say exactly what you mean — at the level of a native speaker who thinks carefully about words.',
  realLifeGoal: 'Choose between near-synonyms, modal particles, and subtle constructions with the same intuitive precision as a native speaker.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-03-advanced-syntax-variation',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Master modal particles (doch, halt, eigentlich, eben, wohl, schon) in natural spoken and written German.',
    'Distinguish near-synonyms by connotation, register, and semantic range.',
    'Identify and use presupposition and implication for nuanced meaning.',
    'Produce German that conveys not just meaning, but the right tone, stance, and relationship.',
  ],
  grammarTopicIds: [
    'c2-modal-particles-depth',
    'c2-near-synonym-semantic-fields',
    'c2-presupposition-implication',
    'c2-nuance-precision-collocations',
  ],
  vocabThemes: ['Modal Particles', 'Near-Synonyms & Semantic Nuance'],
  pronunciationFocus: ['modal particle stress and de-stress', 'implication through intonation', 'presupposition marking in spoken German'],
  storyPrompt: {
    title: 'Das richtige Wort',
    topic: 'a character who is a translator facing the impossible task of finding the exact German equivalent for a word that has no true equivalent — a meditation on nuance',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-precision',
  },
  listeningPrompt: {
    title: 'A native conversation rich with modal particles',
    task: 'Identify every modal particle. For each: what attitude or stance does the speaker signal? What would change if the particle were removed? Could you reproduce the sentence naturally?',
  },
  writingPrompt: {
    title: 'Precision rewrite',
    prompt: 'Take three sentences that use general, imprecise vocabulary. Rewrite each one three times with increasing precision — first with near-synonyms, then with modal particles, then with presupposition-carrying constructions. Annotate each version briefly.',
    minWords: 120,
  },
  activities: activities('c2-chapter-04-precision-nuance-expression', {
    grammar: 'Modal particles in depth, near-synonym semantic fields, presupposition and implication',
    flashcards: 'Modal particles, connotation-annotated near-synonyms, and nuance vocabulary',
    pronunciation: 'Modal particle stress, implication through intonation, presupposition markers',
    story: 'Das richtige Wort',
    quiz: 'Modal particle usage, near-synonym selection, and nuance precision quiz',
    listening: 'Native conversation with modal particle analysis',
    writing: 'Precision rewrite with near-synonyms, particles, and presupposition',
    speaking: 'Use five different modal particles in five consecutive sentences — naturally',
    reformulation: 'Reformulate imprecise sentences into nuanced, particle-rich equivalents',
  }),
  completionRules: completionRules('c2-chapter-04-precision-nuance-expression', 40),
};
