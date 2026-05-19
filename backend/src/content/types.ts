// ─────────────────────────────────────────────────────────────────────────────
// DeutschFlow — Backend Content Types
//
// All learning content lives in this content/ directory as plain TypeScript.
// To add a new grammar topic, flashcard, or phrasebook phrase, edit the
// corresponding file below and restart the backend.
// ─────────────────────────────────────────────────────────────────────────────

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

// ── Grammar ───────────────────────────────────────────────────────────────────

export interface GrammarTopic {
  id: string;
  level: CEFRLevel;
  category: string;
  title: string;
  shortDescription: string;
  whyItMatters: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedMinutes: number;
  prerequisites?: string[];
  lesson: {
    overview: string;
    coreRule: string;
    detailedExplanation: string[];
    structurePatterns?: string[];
    memoryTips?: string[];
    commonMistakes?: { mistake: string; whyWrong: string; correctForm: string }[];
    examples: { german: string; english: string; breakdown?: string }[];
    comparisons?: { concept: string; explanation: string }[];
    quickSummary: string[];
  };
  practice: {
    quickChecks: { question: string; answer: string; explanation?: string }[];
    fillInTheBlank?: { sentence: string; answer: string; explanation?: string }[];
    multipleChoice?: { question: string; options: string[]; correctIndex: number; explanation?: string }[];
    sentenceBuild?: { prompt: string; correctAnswer: string; explanation?: string }[];
  };
  reviewCards?: { front: string; back: string }[];
  relatedTopics?: string[];
  tags?: string[];
}

// ── Flashcards ────────────────────────────────────────────────────────────────

export interface Flashcard {
  id: string;
  level: CEFRLevel;
  theme: string;
  word: string;
  translation: string;
  article?: string;
  gender?: string;
  plural?: string;
  partOfSpeech: string;
  pronunciation?: string;
  examples: { de: string; en: string }[];
  tags: string[];
  source: 'static';
}

// ── Phrasebook ────────────────────────────────────────────────────────────────

export interface PhrasebookPhrase {
  id: string;
  german: string;
  english: string;
  level: CEFRLevel;
  pronunciation?: string;
  tags?: string[];
  example?: { de: string; en: string };
}

export interface PhrasebookScenario {
  id: string;
  label: string;
  description: string;
  phrases: PhrasebookPhrase[];
}

// ── Learning Chapters ─────────────────────────────────────────────────────────

export type LearningActivityType =
  | 'grammar' | 'flashcards' | 'pronunciation' | 'story'
  | 'quiz' | 'listening' | 'writing' | 'speaking';

export interface LearningActivity {
  id: string;
  type: LearningActivityType;
  title: string;
  description: string;
  buttonLabel: string;
  estimatedMinutes: number;
  required: boolean;
  payload?: Record<string, unknown>;
}

export interface LearningChapter {
  id: string;
  level: CEFRLevel;
  order: number;
  title: string;
  subtitle: string;
  realLifeGoal: string;
  estimatedMinutes: number;
  difficulty: 'easy' | 'medium' | 'hard';
  unlockRequirement?: {
    previousChapterId?: string;
    minCompletionPercent?: number;
    minQuizScore?: number;
  };
  outcomes: string[];
  grammarTopicIds: string[];
  vocabThemes: string[];
  pronunciationFocus: string[];
  storyPrompt: { title: string; topic: string; level: string; fallbackStaticReadingId?: string };
  listeningPrompt: { title: string; task: string; script?: string; translation?: string };
  writingPrompt: { title: string; prompt: string; minWords: number };
  activities: LearningActivity[];
  completionRules: {
    requiredActivityIds: string[];
    minQuizScore: number;
    minFlashcardsReviewed: number;
  };
}

// ── Achievements ──────────────────────────────────────────────────────────────

export interface Achievement {
  id: string;
  name: string;
  description: string;
  milestone: string;
  icon?: string;
  xpReward?: number;
}

// ── Daily Tips ────────────────────────────────────────────────────────────────

export type TipCategory =
  | 'grammar' | 'vocabulary' | 'idioms' | 'pronunciation'
  | 'sentence-patterns' | 'daily-expressions' | 'common-mistakes'
  | 'cultural-context' | 'memory-tricks' | 'word-differences'
  | 'speaking' | 'listening' | 'writing';
