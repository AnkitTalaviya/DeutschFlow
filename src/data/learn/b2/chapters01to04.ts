import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 1 ──────────────────────────────────────────────────────────────────
export const b2Chapter01: LearningChapter = {
  id: 'b2-chapter-01-bridge-complex-ideas',
  level: 'B2',
  order: 1,
  title: 'B2 Bridge: Expressing Complex Ideas Clearly',
  subtitle: 'Move from correct German to fluent, structured, connected German.',
  realLifeGoal: 'Hold a full conversation or write a paragraph that flows naturally with linked, complex sentences.',
  estimatedMinutes: 90,
  difficulty: 'medium',
  outcomes: [
    'Build multi-clause sentences that feel natural, not mechanical.',
    'Use B2-level connectors (indem, sodass, weshalb, woraufhin) correctly.',
    'Control verb position across main and subordinate clauses.',
    'Write a structured paragraph expressing your opinion with supporting points.',
  ],
  grammarTopicIds: [
    'b2-complex-sentences-intro',
    'b2-sentence-connectors-advanced',
    'b2-word-order-complex',
    'b2-clause-linking-sodass-indem',
  ],
  vocabThemes: ['Opinions & Views', 'Abstract Ideas'],
  pronunciationFocus: ['clause boundary pausing', 'sentence stress in complex sentences', 'connector intonation'],
  storyPrompt: {
    title: 'Der erste Tag auf dem neuen Niveau',
    topic: 'reflecting on the jump from B1 to B2 German and the challenges of expressing complex thoughts',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-bridge',
  },
  listeningPrompt: {
    title: 'A radio discussion excerpt',
    task: 'Listen for complex connectors (indem, sodass, woraufhin) and notice how clauses chain together in fluent speech.',
  },
  writingPrompt: {
    title: 'Your opinion on learning German',
    prompt: 'Write 60–80 words explaining why you are learning German and what challenges you face. Use at least three different connectors and at least one sodass or indem construction.',
    minWords: 60,
  },
  activities: activities('b2-chapter-01-bridge-complex-ideas', {
    grammar: 'Complex sentence structures, clause linking, and advanced word order',
    flashcards: 'Opinions, abstract nouns, and B2 connector vocabulary',
    pronunciation: 'Clause boundary pausing and connector stress',
    story: 'Der erste Tag auf dem neuen Niveau',
    quiz: 'Complex sentences and connector quiz',
    listening: 'Radio discussion with chained clauses',
    writing: 'Structured opinion paragraph',
    speaking: 'Explain your opinion on one topic in three connected sentences',
  }),
  completionRules: completionRules('b2-chapter-01-bridge-complex-ideas', 25),
};

// ── Chapter 2 ──────────────────────────────────────────────────────────────────
export const b2Chapter02: LearningChapter = {
  id: 'b2-chapter-02-advanced-past-tenses',
  level: 'B2',
  order: 2,
  title: 'Advanced Past: Präteritum vs Perfekt vs Plusquamperfekt',
  subtitle: 'Master the three past tenses and know exactly when to use each.',
  realLifeGoal: 'Narrate a story with correct tense sequencing — switching naturally between spoken and written registers.',
  estimatedMinutes: 100,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-01-bridge-complex-ideas',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use Präteritum fluently for all verbs in written/formal narrative.',
    'Distinguish Perfekt (conversational spoken) vs Präteritum (formal/written).',
    'Form and use Plusquamperfekt for events prior to a past moment.',
    'Write a coherent narrative with all three past tenses in correct sequence.',
  ],
  grammarTopicIds: [
    'b2-praeteritum-all-verbs',
    'b2-perfekt-vs-praeteritum-register',
    'b2-plusquamperfekt',
    'b2-tense-sequence-narrative',
  ],
  vocabThemes: ['Storytelling', 'Life Events'],
  pronunciationFocus: ['Präteritum endings (-te, -te, -ten)', 'narrative tempo and pacing', 'war/hatte natural stress'],
  storyPrompt: {
    title: 'Eine Reise, die alles veränderte',
    topic: 'a journey that changed everything — narrated with full past tense variety',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-past',
  },
  listeningPrompt: {
    title: 'A news report about a historical event',
    task: 'Note which tense is used for background information (Plusquamperfekt) versus main events (Präteritum) versus reactions (Perfekt).',
  },
  writingPrompt: {
    title: 'A turning point',
    prompt: 'Describe a significant moment in your life or a story in 70–100 words. Use Präteritum for the main events, Plusquamperfekt for background, and Perfekt for immediate past spoken reactions.',
    minWords: 70,
  },
  activities: activities('b2-chapter-02-advanced-past-tenses', {
    grammar: 'Präteritum (all verbs), Plusquamperfekt, and register-aware tense choice',
    flashcards: 'Past tense irregular forms and narrative time expressions',
    pronunciation: 'Präteritum endings and narrative pacing',
    story: 'Eine Reise, die alles veränderte',
    quiz: 'Three-tense distinction and sequencing quiz',
    listening: 'News report with layered past tenses',
    writing: 'Life-turning-point narrative',
    speaking: 'Tell a 1-minute story using all three past tenses',
  }),
  completionRules: completionRules('b2-chapter-02-advanced-past-tenses', 30),
};

// ── Chapter 3 ──────────────────────────────────────────────────────────────────
export const b2Chapter03: LearningChapter = {
  id: 'b2-chapter-03-complex-connectors',
  level: 'B2',
  order: 3,
  title: 'Complex Sentence Structures & Connectors',
  subtitle: 'Combine ideas fluently using advanced subordinating and adverbial connectors.',
  realLifeGoal: 'Write and speak with multi-clause, logically structured sentences that flow without hesitation.',
  estimatedMinutes: 95,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-02-advanced-past-tenses',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use obwohl, während, sobald, indem, dadurch dass, ohne dass correctly.',
    'Distinguish formal from informal connectors.',
    'Build multi-clause sentences without breaking word order.',
    'Rewrite simple sentences into complex, logically connected structures.',
  ],
  grammarTopicIds: [
    'b2-subordinating-connectors-obwohl-waehrend',
    'b2-indem-dadurch-dass-ohne-dass',
    'b2-coordinating-vs-subordinating',
    'b2-adverbial-connectors-formal',
  ],
  vocabThemes: ['Formal Communication', 'Argumentation'],
  pronunciationFocus: ['multi-clause breath control', 'indem vs in dem disambiguation', 'formal connector tone'],
  storyPrompt: {
    title: 'Während die Stadt schläft',
    topic: 'a night-shift worker reflecting on life while the city sleeps — rich in while/although/as-soon-as clauses',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-connectors',
  },
  listeningPrompt: {
    title: 'A documentary narration excerpt',
    task: 'Identify each subordinating connector you hear and note which clause it introduces.',
  },
  writingPrompt: {
    title: 'Two sides of the same issue',
    prompt: 'Write 70–90 words describing two sides of a topic you care about. Use at least: obwohl (concession), indem (means), and dadurch dass (cause). Keep every sentence in correct word order.',
    minWords: 70,
  },
  activities: activities('b2-chapter-03-complex-connectors', {
    grammar: 'Subordinating connectors: obwohl, indem, während, sobald, dadurch dass, ohne dass',
    flashcards: 'Connectors, formal linking phrases, and multi-clause vocabulary',
    pronunciation: 'Multi-clause breath control and formal tone',
    story: 'Während die Stadt schläft',
    quiz: 'Advanced connector placement quiz',
    listening: 'Documentary narration with dense connector usage',
    writing: 'Two-sided argument with advanced connectors',
    speaking: 'Explain a decision using indem, dadurch dass, and obwohl',
  }),
  completionRules: completionRules('b2-chapter-03-complex-connectors', 30),
};

// ── Chapter 4 ──────────────────────────────────────────────────────────────────
export const b2Chapter04: LearningChapter = {
  id: 'b2-chapter-04-passive-advanced',
  level: 'B2',
  order: 4,
  title: 'Passive Voice — Advanced Usage',
  subtitle: 'Use passive in all tenses, with modal verbs, and know when to avoid it.',
  realLifeGoal: 'Read and write formal German — instructions, regulations, reports — using passive naturally.',
  estimatedMinutes: 95,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-03-complex-connectors',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Form Vorgangspassiv in all tenses (Präsens through Plusquamperfekt).',
    'Combine passive with modal verbs (muss gemacht werden).',
    'Use Zustandspassiv (sein + Partizip II) correctly.',
    'Recognize and apply passive alternatives (man, sich lassen, sein + zu).',
  ],
  grammarTopicIds: [
    'b2-passive-all-tenses',
    'b2-passive-modal-verbs',
    'b2-zustandspassiv',
    'b2-passive-alternatives-man-lassen',
  ],
  vocabThemes: ['Official Language', 'Instructions & Rules'],
  pronunciationFocus: ['werden stress in passive constructions', 'participial phrase rhythm', 'bureaucratic sentence cadence'],
  storyPrompt: {
    title: 'Das Formular',
    topic: 'navigating German bureaucracy — forms, rules, and passive-heavy official instructions',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-passive',
  },
  listeningPrompt: {
    title: 'Public announcement and workplace instructions',
    task: 'Identify passive constructions and note whether they are Vorgangs- or Zustandspassiv.',
  },
  writingPrompt: {
    title: 'A set of workplace rules',
    prompt: 'Write 5–7 workplace rules in 60–80 words using passive voice. Include at least two modal passives (e.g., muss eingehalten werden) and one Zustandspassiv.',
    minWords: 60,
  },
  activities: activities('b2-chapter-04-passive-advanced', {
    grammar: 'Passive in all tenses, modal passive, Zustandspassiv, and passive alternatives',
    flashcards: 'Formal verbs, participial forms, and official-language nouns',
    pronunciation: 'Passive sentence rhythm and participial phrases',
    story: 'Das Formular',
    quiz: 'Full passive transformation and modal passive quiz',
    listening: 'Workplace announcements with passive structures',
    writing: 'Workplace rules using passive voice',
    speaking: 'Explain three rules using passive — as if teaching a new colleague',
  }),
  completionRules: completionRules('b2-chapter-04-passive-advanced', 30),
};
