export interface GrammarTopic {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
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
    commonMistakes?: {
      mistake: string;
      whyWrong: string;
      correctForm: string;
    }[];
    examples: {
      german: string;
      english: string;
      breakdown?: string;
    }[];
    comparisons?: {
      concept: string;
      explanation: string;
    }[];
    quickSummary: string[];
  };
  practice: {
    quickChecks: {
      question: string;
      answer: string;
      explanation?: string;
    }[];
    fillInTheBlank?: {
      sentence: string;
      answer: string;
      explanation?: string;
    }[];
    multipleChoice?: {
      question: string;
      options: string[];
      correctIndex: number;
      explanation?: string;
    }[];
    sentenceBuild?: {
      prompt: string;
      correctAnswer: string;
      explanation?: string;
    }[];
  };
  reviewCards?: {
    front: string;
    back: string;
  }[];
  relatedTopics?: string[];
  /**
   * Flashcard decks that drill this topic, by theme label. Offered at the end
   * of the lesson so a rule the learner just read has somewhere to go.
   * Labels must match FLASHCARD_THEMES exactly — a test enforces it, because
   * a typo here would render as a button that opens nothing.
   */
  practiceDecks?: string[];
  tags?: string[];
}

export interface GrammarTopicMeta extends Omit<GrammarTopic, 'lesson' | 'practice' | 'reviewCards'> {
  // Metadata only version for indexing
}

export interface GrammarIndex {
  learningOrder: string[]; // Ordered list of topic IDs
  categories: string[];
}

export interface QuickRevisionCard {
  id: string;
  topicId: string;
  front: string;
  back: string;
  dangerZone?: string;
}

export interface CommonMistake {
  id: string;
  topicId?: string;
  wrongSentence: string;
  correctSentence: string;
  explanation: string;
}

export interface SurvivalTopic {
  id: string;
  topicId: string;
  title: string;
  importance: string;
  survivalPhrase: {
    german: string;
    english: string;
  };
}
