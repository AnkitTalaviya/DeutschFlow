import type { LearningChapterProgress } from '../data/learn';
import { useLearningPath } from './useLearningPath';

export function useUnitProgress(chapterId: string): LearningChapterProgress | null {
  const { progressMap } = useLearningPath();

  return progressMap.get(chapterId) ?? null;
}
