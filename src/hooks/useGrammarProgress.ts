import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useAuth } from './useAuth';
import { grammarApi } from '../lib/api/index';

export interface GrammarProgressRecord {
  id: string;
  completed: boolean;
  difficult: boolean;
  lastScore: number | null;
  updatedAt: string | null;
  completedAt: string | null;
  quizBestScore: number | null;
  quizAttemptsCount: number;
  lastQuizScore: number | null;
  lastQuizAt: string | null;
  completedQuiz: boolean;
}

function normalizeProgressDoc(doc: Record<string, unknown>): GrammarProgressRecord {
  return {
    id:                doc.topicId as string ?? doc.id as string,
    completed:         Boolean(doc.completed),
    difficult:         Boolean(doc.difficult),
    lastScore:         typeof doc.lastScore === 'number' ? doc.lastScore : null,
    updatedAt:         typeof doc.updatedAt === 'string' ? doc.updatedAt : null,
    completedAt:       typeof doc.completedAt === 'string' ? doc.completedAt : null,
    quizBestScore:     typeof doc.quizBestScore === 'number' ? doc.quizBestScore : null,
    quizAttemptsCount: typeof doc.quizAttemptsCount === 'number' ? doc.quizAttemptsCount : 0,
    lastQuizScore:     typeof doc.lastQuizScore === 'number' ? doc.lastQuizScore : null,
    lastQuizAt:        typeof doc.lastQuizAt === 'string' ? doc.lastQuizAt : null,
    completedQuiz:     Boolean(doc.completedQuiz),
  };
}

export function useGrammarProgress() {
  const { user } = useAuth();
  const [records, setRecords] = useState<GrammarProgressRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadProgress = useCallback(async () => {
    if (!user) return;
    try {
      const rows = await grammarApi.progress();
      setRecords((rows as Record<string, unknown>[]).map(normalizeProgressDoc));
    } catch {
      // silent — stale data is fine
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      setRecords([]);
      setLoading(false);
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
      return;
    }

    setLoading(true);
    let cancelled = false;

    void grammarApi.progress().then((rows) => {
      if (cancelled) return;
      setRecords((rows as Record<string, unknown>[]).map(normalizeProgressDoc));
      setLoading(false);
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });

    pollRef.current = setInterval(() => { void loadProgress(); }, 60_000);

    return () => {
      cancelled = true;
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    };
  }, [user, loadProgress]);

  const recordMap = useMemo(() => new Map(records.map((r) => [r.id, r])), [records]);

  const saveProgress = useCallback(
    async (topicId: string, patch: Partial<GrammarProgressRecord>) => {
      if (!user) return;

      const current = recordMap.get(topicId);
      const completed  = patch.completed  ?? current?.completed  ?? false;
      const difficult  = patch.difficult  ?? current?.difficult  ?? false;
      const lastScore  = typeof patch.lastScore === 'number' ? patch.lastScore : current?.lastScore ?? null;
      const now        = new Date().toISOString();

      const data = {
        topicId,
        completed,
        difficult,
        lastScore,
        updatedAt:   now,
        completedAt: completed ? patch.completedAt ?? current?.completedAt ?? now : '',
      };

      await grammarApi.updateProgress(data);

      // Optimistic update
      setRecords((prev) => {
        const idx = prev.findIndex((r) => r.id === topicId);
        const next = normalizeProgressDoc({ ...data });
        return idx >= 0
          ? prev.map((r, i) => (i === idx ? next : r))
          : [...prev, next];
      });
    },
    [recordMap, user],
  );

  return { loading, records, recordMap, saveProgress };
}
