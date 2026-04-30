import { Trophy } from 'lucide-react';

import type { GrammarProgressRecord } from '../../hooks/useGrammarProgress';
import { cn } from '../../lib/utils';
import { RATING_COLORS, RATING_LABELS, getRating } from '../../lib/grammar/quizScoring';

interface QuizHistorySummaryProps {
  progress: GrammarProgressRecord | undefined;
  questionCount: number;
  onStartQuiz: () => void;
}

export function QuizHistorySummary({ progress, questionCount, onStartQuiz }: QuizHistorySummaryProps) {
  const hasAttempts = (progress?.quizAttemptsCount ?? 0) > 0;
  const bestScore = progress?.quizBestScore ?? null;
  const lastScore = progress?.lastQuizScore ?? null;
  const attempts = progress?.quizAttemptsCount ?? 0;

  return (
    <div className="rounded-[1.8rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
            Quiz
          </p>
          <h3 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
            Test your knowledge
          </h3>
          <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
            {questionCount} question{questionCount !== 1 ? 's' : ''} · all types
          </p>
        </div>
        <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
          <Trophy size={18} />
        </div>
      </div>

      {hasAttempts && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-slate-50 px-3 py-2.5 text-center dark:bg-slate-900">
            <p className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
              {bestScore !== null ? `${bestScore}%` : '—'}
            </p>
            <p className="mt-0.5 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              Best
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-3 py-2.5 text-center dark:bg-slate-900">
            <p className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
              {lastScore !== null ? `${lastScore}%` : '—'}
            </p>
            <p className="mt-0.5 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              Last
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-3 py-2.5 text-center dark:bg-slate-900">
            <p className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
              {attempts}
            </p>
            <p className="mt-0.5 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              Tries
            </p>
          </div>
        </div>
      )}

      {bestScore !== null && (
        <div className="mt-3">
          <span
            className={cn(
              'inline-block rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em]',
              RATING_COLORS[getRating(bestScore)],
            )}
          >
            {RATING_LABELS[getRating(bestScore)]}
          </span>
        </div>
      )}

      <button
        onClick={onStartQuiz}
        className="mt-4 w-full rounded-2xl bg-indigo-600 py-3 text-[10px] font-black uppercase tracking-[0.22em] text-white transition-colors hover:bg-indigo-700 dark:hover:bg-indigo-500"
      >
        {hasAttempts ? 'Retry Quiz' : 'Start Quiz →'}
      </button>
    </div>
  );
}
