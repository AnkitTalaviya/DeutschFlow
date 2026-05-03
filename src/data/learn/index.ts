import type { CEFRLevel } from '../../types';
import { A1_LEARNING_CHAPTERS } from './a1LearningPath';
import { A2_LEARNING_CHAPTERS } from './a2LearningPath';
import { B1_LEARNING_CHAPTERS } from './b1LearningPath';
import type { LearningChapter } from './learningPathTypes';

function placeholderChapter(level: Exclude<CEFRLevel, 'A1'>, order: number, title: string): LearningChapter {
  const id = `${level.toLowerCase()}-chapter-${String(order).padStart(2, '0')}`;
  return {
    id,
    level,
    order,
    title,
    subtitle: 'Structured course content is coming next.',
    realLifeGoal: `${level} guided chapters will unlock after the A1 course model is expanded.`,
    estimatedMinutes: 0,
    difficulty: 'medium',
    outcomes: [
      'This level is visible in the roadmap without showing broken content.',
      'Grammar browser still contains static lessons for this level where available.',
    ],
    grammarTopicIds: [],
    vocabThemes: [],
    pronunciationFocus: [],
    storyPrompt: { title: `${level} sample story`, topic: `${level} practice`, level },
    listeningPrompt: { title: `${level} listening`, task: 'Practice activity coming soon.' },
    writingPrompt: { title: `${level} writing`, prompt: 'Practice activity coming soon.', minWords: 0 },
    activities: [],
    completionRules: { requiredActivityIds: [], minQuizScore: 70, minFlashcardsReviewed: 0 },
  };
}

export const LEARNING_CHAPTERS_BY_LEVEL: Record<CEFRLevel, LearningChapter[]> = {
  A1: A1_LEARNING_CHAPTERS,
  A2: A2_LEARNING_CHAPTERS,
  B1: B1_LEARNING_CHAPTERS,
  B2: [
    placeholderChapter('B2', 1, 'B2 Complex Arguments'),
    placeholderChapter('B2', 2, 'B2 Professional Fluency'),
  ],
  C1: [
    placeholderChapter('C1', 1, 'C1 Academic & Professional German'),
    placeholderChapter('C1', 2, 'C1 Nuance, Register & Precision'),
  ],
  C2: [
    placeholderChapter('C2', 1, 'C2 Near-Native Mastery'),
    placeholderChapter('C2', 2, 'C2 Style, Idiom & Literature'),
  ],
};

export const ALL_LEARNING_CHAPTERS = Object.values(LEARNING_CHAPTERS_BY_LEVEL)
  .flat()
  .sort((left, right) => {
    const levelOrder: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const levelDelta = levelOrder.indexOf(left.level) - levelOrder.indexOf(right.level);
    return levelDelta || left.order - right.order;
  });

export function getLearningChaptersForLevel(level: CEFRLevel) {
  return LEARNING_CHAPTERS_BY_LEVEL[level] ?? [];
}

export function getLearningChapter(chapterId: string) {
  return ALL_LEARNING_CHAPTERS.find((chapter) => chapter.id === chapterId);
}

export * from './a1LearningPath';
export * from './a2LearningPath';
export * from './b1LearningPath';
export * from './learningPathTypes';

