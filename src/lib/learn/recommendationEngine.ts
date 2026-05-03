import type { LearningChapter, LearningChapterProgress } from '../../data/learn';
import type { GrammarProgressRecord } from '../../hooks/useGrammarProgress';
import type { SRSItem } from '../../types';

export interface WeakTopic {
  id: string;
  title: string;
  reason: string;
}

export function getNextRecommendedChapter(
  chapters: LearningChapter[],
  progressMap: Map<string, LearningChapterProgress>,
): LearningChapter | null {
  const inProgress = chapters.find((chapter) => progressMap.get(chapter.id)?.status === 'in_progress');
  if (inProgress) {
    return inProgress;
  }

  return chapters.find((chapter) => progressMap.get(chapter.id)?.status === 'ready') ?? null;
}

export function getWeakTopicsForLearningPath(
  grammarRecords: GrammarProgressRecord[],
  srsItems: SRSItem[],
): WeakTopic[] {
  const grammarWeakTopics = grammarRecords
    .filter((record) => record.difficult || (typeof record.quizBestScore === 'number' && record.quizBestScore < 70))
    .slice(0, 4)
    .map((record) => {
      return {
        id: record.id,
        title: record.id,
        reason: record.difficult ? 'Marked difficult' : `Quiz best ${record.quizBestScore}%`,
      };
    });

  if (grammarWeakTopics.length >= 4) {
    return grammarWeakTopics;
  }

  const weakWordThemes = new Map<string, number>();
  for (const item of srsItems) {
    if ((item.mistakeCount ?? 0) === 0 && item.status !== 'learn_again') {
      continue;
    }
    const theme = item.theme || 'Vocabulary Review';
    weakWordThemes.set(theme, (weakWordThemes.get(theme) ?? 0) + 1);
  }

  const vocabWeakTopics = [...weakWordThemes.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 4 - grammarWeakTopics.length)
    .map(([theme, count]) => ({
      id: theme,
      title: theme,
      reason: `${count} word${count === 1 ? '' : 's'} need review`,
    }));

  return [...grammarWeakTopics, ...vocabWeakTopics];
}
