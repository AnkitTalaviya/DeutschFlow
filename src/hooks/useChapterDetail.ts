import { useEffect, useState } from 'react';

import type { LearningChapter } from '../data/learn';
import { learningPathRepository } from '../lib/content/learningPathRepository';

export function useChapterDetail(chapterId?: string) {
  const [chapter, setChapter] = useState<LearningChapter | null>(null);
  const [loading, setLoading] = useState(Boolean(chapterId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!chapterId) {
      setChapter(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    void learningPathRepository.getChapterById(chapterId)
      .then((result) => {
        if (!cancelled) setChapter(result);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load chapter');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [chapterId]);

  return { chapter, loading, error };
}
