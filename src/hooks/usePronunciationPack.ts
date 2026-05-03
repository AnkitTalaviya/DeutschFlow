import { useEffect, useState } from 'react';

import { getPronunciationPack, type PronunciationPhrase } from '../lib/content/pronunciationApi';

export function usePronunciationPack(chapterId?: string) {
  const [phrases, setPhrases] = useState<PronunciationPhrase[]>([]);
  const [loading, setLoading] = useState(Boolean(chapterId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!chapterId) {
      setPhrases([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    void getPronunciationPack(chapterId)
      .then((result) => {
        if (!cancelled) setPhrases(result);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load pronunciation');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [chapterId]);

  return { phrases, loading, error };
}
