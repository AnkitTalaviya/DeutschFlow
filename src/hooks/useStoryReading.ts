import { useEffect, useState } from 'react';

import { storyRepository, type StaticReading } from '../lib/content/storyRepository';

export function useStoryReading(storyId?: string, chapterId?: string) {
  const [story, setStory] = useState<StaticReading | null>(null);
  const [loading, setLoading] = useState(Boolean(storyId || chapterId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!storyId && !chapterId) {
      setStory(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    const request = storyId
      ? storyRepository.getReadingById(storyId)
      : storyRepository.getReadingForChapter(chapterId!);

    void request
      .then((result) => {
        if (!cancelled) setStory(result);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load story');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [storyId, chapterId]);

  return { story, loading, error };
}
