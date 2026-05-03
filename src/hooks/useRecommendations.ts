import { useLearningPath } from './useLearningPath';

export function useRecommendations() {
  const { recommendedChapter, weakTopics } = useLearningPath();
  return { recommendedChapter, weakTopics };
}

