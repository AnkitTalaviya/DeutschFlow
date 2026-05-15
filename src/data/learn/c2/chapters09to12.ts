import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 9 ──────────────────────────────────────────────────────────────────
export const c2Chapter09: LearningChapter = {
  id: 'c2-chapter-09-academic-discourse',
  level: 'C2',
  order: 9,
  title: 'Academic Discourse & Research Language',
  subtitle: 'Master the language of German scholarship — from abstract to peer review.',
  realLifeGoal: 'Read a German academic article cold and discuss its argument, methodology, and implications in German without preparation.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-08-reformulation-paraphrase',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Use C2-level citation and attribution language (Laut X zufolge, X vertritt die These, dass).',
    'Apply advanced academic hedging (Es ist nicht auszuschließen, dass; Unter Vorbehalt lässt sich festhalten).',
    'Synthesize arguments from multiple sources into a coherent academic paragraph.',
    'Produce peer-review-style commentary on a written argument.',
  ],
  grammarTopicIds: [
    'c2-citation-language-advanced',
    'c2-academic-hedging-complete',
    'c2-argument-synthesis',
    'c2-peer-review-discourse',
  ],
  vocabThemes: ['Academic Research Language', 'Citation & Synthesis Phrases'],
  pronunciationFocus: ['academic lecture fluency', 'citation formula delivery', 'formal conference register'],
  storyPrompt: {
    title: 'Die Forschungslücke',
    topic: 'the introduction and abstract of a German academic paper on a social science topic — annotated for genre conventions and research language',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-academic',
  },
  listeningPrompt: {
    title: 'A German academic conference presentation',
    task: 'Identify: thesis statement, evidence type, hedging language, citation formulas, and the moment where the speaker transitions from review to original contribution.',
  },
  writingPrompt: {
    title: 'Academic paragraph: synthesis and citation',
    prompt: 'Write a 150–180 word academic paragraph that synthesizes three imaginary sources on a topic of your choice. Use: three different citation formulas, two hedging expressions, one concession, and a clear sentence stating your own analytical conclusion.',
    minWords: 150,
  },
  activities: activities('c2-chapter-09-academic-discourse', {
    grammar: 'Citation language, academic hedging advanced, argument synthesis, peer review discourse',
    flashcards: 'Academic research vocabulary, citation formulas, and synthesis phrases',
    pronunciation: 'Academic lecture fluency and conference register delivery',
    story: 'Die Forschungslücke',
    quiz: 'Citation formula accuracy, hedging levels, and synthesis structure quiz',
    listening: 'Academic conference presentation with structure analysis',
    writing: 'Academic synthesis paragraph with citation and hedging',
    speaking: 'Present a one-minute research argument as if at an academic conference',
    reformulation: 'Reformulate informal source summaries into academic citations',
  }),
  completionRules: completionRules('c2-chapter-09-academic-discourse', 50),
};

// ── Chapter 10 ──────────────────────────────────────────────────────────────────
export const c2Chapter10: LearningChapter = {
  id: 'c2-chapter-10-critical-reading',
  level: 'C2',
  order: 10,
  title: 'Critical Reading & Interpretation',
  subtitle: 'Read between the lines — decode presupposition, inference, and authorial stance in complex German texts.',
  realLifeGoal: 'Read any German editorial, literary text, or academic piece and immediately identify what is stated, what is implied, and what is assumed.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-09-academic-discourse',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Identify inference markers and follow chains of implication in complex texts.',
    'Detect presuppositions — what the text assumes without saying.',
    'Analyse authorial stance using linguistic evidence (lexical choice, hedging, framing).',
    'Write a critical commentary that responds to a text at C2 analytical level.',
  ],
  grammarTopicIds: [
    'c2-inference-markers',
    'c2-presupposition-identification',
    'c2-authorial-stance-advanced',
    'c2-coherence-cohesion-analysis',
  ],
  vocabThemes: ['Critical Analysis Language', 'Inference & Interpretation Vocabulary'],
  pronunciationFocus: ['critical commentary delivery', 'stance and certainty intonation', 'question-raising prosody'],
  storyPrompt: {
    title: 'Der implizite Text',
    topic: 'a dense newspaper opinion piece annotated with analysis of its presuppositions, implied claims, and authorial stance — a model for critical reading',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-critical',
  },
  listeningPrompt: {
    title: 'A radio interview where the interviewer asks subtly challenging questions',
    task: 'Note what each question presupposes about the interviewee. How does the interviewee respond to implied criticism? What is never said but always present?',
  },
  writingPrompt: {
    title: 'Critical commentary',
    prompt: 'Choose a paragraph from any German-language newspaper or website. Write a 150–180 word critical commentary analyzing: the author\'s stance (with linguistic evidence), two presuppositions embedded in the text, and at least one inference the reader is expected to make.',
    minWords: 150,
  },
  activities: activities('c2-chapter-10-critical-reading', {
    grammar: 'Inference markers, presupposition detection, authorial stance analysis, coherence and cohesion',
    flashcards: 'Critical analysis vocabulary, stance language, and interpretation phrases',
    pronunciation: 'Critical commentary delivery and stance intonation',
    story: 'Der implizite Text',
    quiz: 'Presupposition detection, inference identification, and stance analysis quiz',
    listening: 'Subtly challenging interview with implied-meaning analysis',
    writing: 'Critical commentary on an authentic German text',
    speaking: 'Analyze a text aloud: state thesis, stance, presuppositions — 2 minutes',
    reformulation: 'Reformulate biased text to make presuppositions explicit',
  }),
  completionRules: completionRules('c2-chapter-10-critical-reading', 50),
};

// ── Chapter 11 ──────────────────────────────────────────────────────────────────
export const c2Chapter11: LearningChapter = {
  id: 'c2-chapter-11-listening-native-speed',
  level: 'C2',
  order: 11,
  title: 'Listening at Native Speed & in Complex Contexts',
  subtitle: 'Understand everything — fast speech, overlapping voices, regional colour, and implicit meaning.',
  realLifeGoal: 'Sit in a meeting, watch a documentary, or listen to a radio debate in German and understand 95% without any accommodation for your language level.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-10-critical-reading',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Understand reduced speech forms (assimilation, elision, liaison) in fast native German.',
    'Recognise regional accent features without loss of comprehension.',
    'Extract implied meaning, irony, and hedged claims from spoken German.',
    'Take notes in German during a lecture or complex spoken monologue.',
  ],
  grammarTopicIds: [
    'c2-reduced-speech-forms',
    'c2-dialect-recognition-features',
    'c2-fast-speech-comprehension',
    'c2-implied-meaning-listening',
  ],
  vocabThemes: ['Spoken Register Vocabulary', 'Listening Strategy Language'],
  pronunciationFocus: ['connected speech recognition', 'elision and assimilation patterns', 'regional feature identification'],
  storyPrompt: {
    title: 'Die Stimme',
    topic: 'a transcript of authentic unscripted native German speech — annotated for reduced forms, regional features, and implicit meaning markers',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-listening',
  },
  listeningPrompt: {
    title: 'An unscripted German podcast or debate at full native speed',
    task: 'After one listen: summarise the main argument in German. After a second listen: identify three implied claims, two examples of reduced speech, and one moment of irony or pragmatic implication.',
  },
  writingPrompt: {
    title: 'Spoken-language transcript analysis',
    prompt: 'Transcribe 60–80 seconds of authentic German speech (podcast, YouTube interview, radio). Mark every reduced form, hesitation, and repair. Write a 100-word analysis of the features that make it recognisably native and spontaneous.',
    minWords: 100,
  },
  activities: activities('c2-chapter-11-listening-native-speed', {
    grammar: 'Reduced speech forms, dialect recognition, fast speech comprehension, implied meaning in listening',
    flashcards: 'Spoken register vocabulary and listening strategy phrases',
    pronunciation: 'Connected speech production — elision, assimilation, liaison',
    story: 'Die Stimme',
    quiz: 'Fast speech comprehension, implied meaning, and dialect feature quiz',
    listening: 'Full native-speed unscripted content with multiple listening tasks',
    writing: 'Authentic speech transcript and native-feature analysis',
    speaking: 'Mirror a native speaker\'s rhythm and reduced forms — shadowing exercise',
    reformulation: 'Reformulate written transcript into natural spoken German',
  }),
  completionRules: completionRules('c2-chapter-11-listening-native-speed', 50),
};

// ── Chapter 12 ──────────────────────────────────────────────────────────────────
export const c2Chapter12: LearningChapter = {
  id: 'c2-chapter-12-speaking-debate-public',
  level: 'C2',
  order: 12,
  title: 'Speaking: Debate, Persuasion & Public Speaking',
  subtitle: 'Speak as confidently as a native — in debates, presentations, and unscripted high-stakes conversations.',
  realLifeGoal: 'Give a 5-minute structured presentation or hold your own in a formal German-language debate without preparation time.',
  estimatedMinutes: 125,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-11-listening-native-speed',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Structure and deliver an impromptu 3-minute speech on any topic.',
    'Use debate turn-taking strategies (interrupting, yielding, challenging) at native level.',
    'Deploy self-repair strategies to maintain fluency when a word fails.',
    'Present complex ideas accessibly to a mixed audience.',
  ],
  grammarTopicIds: [
    'c2-impromptu-speech-strategies',
    'c2-debate-turn-taking-advanced',
    'c2-monologue-structuring',
    'c2-self-repair-strategies',
  ],
  vocabThemes: ['Debate & Public Speaking Language', 'Fluency Maintenance Strategies'],
  pronunciationFocus: ['presentation intonation arc', 'debate challenge prosody', 'self-repair and pause strategies'],
  storyPrompt: {
    title: 'Das Podium',
    topic: 'a panel debate transcript with analysis — showing turn-taking strategies, interruption, self-repair, and persuasive delivery at native level',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-speaking',
  },
  listeningPrompt: {
    title: 'A German-language debate or panel discussion',
    task: 'Track one speaker throughout. Note every turn-taking move, self-repair, and persuasive phrase. When do they use short sentences for impact? When do they slow down or speed up?',
  },
  writingPrompt: {
    title: 'Debate preparation sheet',
    prompt: 'Choose a controversial proposition. Write a structured debate preparation sheet (130–160 words) for the side you would argue: thesis, three main arguments with supporting evidence, two anticipated counter-arguments with your rebuttals. Use full debate language throughout.',
    minWords: 130,
  },
  activities: activities('c2-chapter-12-speaking-debate-public', {
    grammar: 'Impromptu speech strategies, debate turn-taking, monologue structuring, self-repair strategies',
    flashcards: 'Debate language, public speaking phrases, and fluency maintenance vocabulary',
    pronunciation: 'Presentation intonation, debate prosody, and self-repair pacing',
    story: 'Das Podium',
    quiz: 'Turn-taking strategy identification, self-repair options, and debate language quiz',
    listening: 'Panel debate with speaker tracking analysis',
    writing: 'Structured debate preparation sheet',
    speaking: 'Deliver a 4-minute impromptu speech — topic revealed 2 minutes before',
    reformulation: 'Reformulate written argument into spoken debate language',
  }),
  completionRules: completionRules('c2-chapter-12-speaking-debate-public', 50),
};
