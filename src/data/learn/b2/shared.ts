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
      description: 'Open the static grammar lessons for this chapter only when you are ready.',
      buttonLabel: 'Start Grammar',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: `${chapterId}-flashcards`,
      type: 'flashcards',
      title: labels.flashcards,
      description: 'Load a focused vocabulary deck for this chapter. Nothing is generated until you tap.',
      buttonLabel: 'Load Flashcards',
      estimatedMinutes: 15,
      required: true,
    },
    {
      id: `${chapterId}-pronunciation`,
      type: 'pronunciation',
      title: labels.pronunciation,
      description: 'Practice the sounds and phrases that make this chapter usable in real speech.',
      buttonLabel: 'Start Pronunciation',
      estimatedMinutes: 10,
      required: false,
    },
    {
      id: `${chapterId}-story`,
      type: 'story',
      title: labels.story,
      description: 'Read a sample text, or generate a personalized story if AI is configured.',
      buttonLabel: 'Load Story',
      estimatedMinutes: 15,
      required: false,
    },
    {
      id: `${chapterId}-quiz`,
      type: 'quiz',
      title: labels.quiz,
      description: 'Test the grammar and vocabulary from this chapter.',
      buttonLabel: 'Start Quiz',
      estimatedMinutes: 12,
      required: true,
    },
    {
      id: `${chapterId}-listening`,
      type: 'listening',
      title: labels.listening,
      description: 'Load a listening task with authentic B2-level German audio prompts.',
      buttonLabel: 'Start Listening',
      estimatedMinutes: 10,
      required: false,
    },
    {
      id: `${chapterId}-writing`,
      type: 'writing',
      title: labels.writing,
      description: 'Write a structured response. AI correction is optional; the prompt works offline.',
      buttonLabel: 'Start Writing',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: `${chapterId}-speaking`,
      type: 'speaking',
      title: labels.speaking,
      description: 'Use the prompt as a speaking drill. AI roleplay extends this offline version.',
      buttonLabel: 'Practice Speaking',
      estimatedMinutes: 10,
      required: false,
    },
  ];
}

export function completionRules(
  chapterId: string,
  minFlashcardsReviewed = 30,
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
