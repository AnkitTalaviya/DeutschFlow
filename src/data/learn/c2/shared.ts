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
    reformulation: string;
  },
): LearningActivity[] {
  return [
    {
      id: `${chapterId}-grammar`,
      type: 'grammar',
      title: labels.grammar,
      description: 'Open the C2 grammar lesson. Content loads on demand — nothing is fetched until you tap.',
      buttonLabel: 'Start Grammar',
      estimatedMinutes: 30,
      required: true,
    },
    {
      id: `${chapterId}-flashcards`,
      type: 'flashcards',
      title: labels.flashcards,
      description: 'Load the near-native vocabulary deck for this chapter. Tap to begin.',
      buttonLabel: 'Load Flashcards',
      estimatedMinutes: 25,
      required: true,
    },
    {
      id: `${chapterId}-pronunciation`,
      type: 'pronunciation',
      title: labels.pronunciation,
      description: 'Near-native pronunciation: intonation, stress, and natural rhythm at C2 level.',
      buttonLabel: 'Start Pronunciation',
      estimatedMinutes: 15,
      required: false,
    },
    {
      id: `${chapterId}-story`,
      type: 'story',
      title: labels.story,
      description: 'Read an authentic C2-level text, or generate a personalized version with AI.',
      buttonLabel: 'Load Reading',
      estimatedMinutes: 20,
      required: false,
    },
    {
      id: `${chapterId}-quiz`,
      type: 'quiz',
      title: labels.quiz,
      description: 'A demanding C2 quiz covering mastery-level grammar, vocabulary, and usage.',
      buttonLabel: 'Start Quiz',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: `${chapterId}-listening`,
      type: 'listening',
      title: labels.listening,
      description: 'C2-level listening: native speed, complex topics, implicit meaning.',
      buttonLabel: 'Start Listening',
      estimatedMinutes: 20,
      required: false,
    },
    {
      id: `${chapterId}-writing`,
      type: 'writing',
      title: labels.writing,
      description: 'Advanced writing task. AI essay correction and feedback available.',
      buttonLabel: 'Start Writing',
      estimatedMinutes: 30,
      required: true,
    },
    {
      id: `${chapterId}-speaking`,
      type: 'speaking',
      title: labels.speaking,
      description: 'C2 speaking drill. AI debate simulation and extended feedback available.',
      buttonLabel: 'Practice Speaking',
      estimatedMinutes: 20,
      required: false,
    },
    {
      id: `${chapterId}-reformulation`,
      type: 'writing',
      title: labels.reformulation,
      description: 'Reformulation and paraphrase task: rephrase, transform, and refine at C2 level.',
      buttonLabel: 'Start Reformulation',
      estimatedMinutes: 20,
      required: false,
    },
  ];
}

export function completionRules(
  chapterId: string,
  minFlashcardsReviewed = 40,
  minQuizScore = 75,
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
