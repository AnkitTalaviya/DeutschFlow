import type { LearningActivity } from '../learningPathTypes';

export function activities(
  chapterId: string,
  labels: {
    grammar: string;
    flashcards: string;
    pronunciation: string;
    story: string;
    quiz: string;
    listening: string;
    writing: string;
    speaking: string;
  },
): LearningActivity[] {
  return [
    {
      id: `${chapterId}-grammar`,
      type: 'grammar',
      title: labels.grammar,
      description: 'Open the C1 grammar lesson. Content loads on demand — nothing is fetched until you tap.',
      buttonLabel: 'Start Grammar',
      estimatedMinutes: 25,
      required: true,
    },
    {
      id: `${chapterId}-flashcards`,
      type: 'flashcards',
      title: labels.flashcards,
      description: 'Load the advanced vocabulary deck for this chapter. Tap to begin.',
      buttonLabel: 'Load Flashcards',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: `${chapterId}-pronunciation`,
      type: 'pronunciation',
      title: labels.pronunciation,
      description: 'Advanced pronunciation practice: register, intonation, and natural rhythm.',
      buttonLabel: 'Start Pronunciation',
      estimatedMinutes: 12,
      required: false,
    },
    {
      id: `${chapterId}-story`,
      type: 'story',
      title: labels.story,
      description: 'Read an advanced C1-level text, or generate a personalized version with AI.',
      buttonLabel: 'Load Reading',
      estimatedMinutes: 18,
      required: false,
    },
    {
      id: `${chapterId}-quiz`,
      type: 'quiz',
      title: labels.quiz,
      description: 'A challenging C1 quiz covering grammar, vocabulary, and usage.',
      buttonLabel: 'Start Quiz',
      estimatedMinutes: 15,
      required: true,
    },
    {
      id: `${chapterId}-listening`,
      type: 'listening',
      title: labels.listening,
      description: 'C1-level listening task: complex audio, fast speech, academic register.',
      buttonLabel: 'Start Listening',
      estimatedMinutes: 15,
      required: false,
    },
    {
      id: `${chapterId}-writing`,
      type: 'writing',
      title: labels.writing,
      description: 'Advanced writing task. AI essay correction available if configured.',
      buttonLabel: 'Start Writing',
      estimatedMinutes: 25,
      required: true,
    },
    {
      id: `${chapterId}-speaking`,
      type: 'speaking',
      title: labels.speaking,
      description: 'Structured speaking drill. AI debate simulation extends this offline version.',
      buttonLabel: 'Practice Speaking',
      estimatedMinutes: 15,
      required: false,
    },
  ];
}

export function completionRules(
  chapterId: string,
  minFlashcardsReviewed = 35,
  minQuizScore = 70,
) {
  return {
    requiredActivityIds: [
      `${chapterId}-grammar`,
      `${chapterId}-flashcards`,
      `${chapterId}-quiz`,
      `${chapterId}-writing`,
    ],
    minQuizScore,
    minFlashcardsReviewed,
  };
}
