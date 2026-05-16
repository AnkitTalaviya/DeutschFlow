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
    <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            Quiz
          </p>
          <h3 className="mt-1 font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
            Test your knowledge
          </h3>
          <p className="mt-1 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            {questionCount} question{questionCount !== 1 ? 's' : ''} · all types
          </p>
        </div>
        <div className="rounded-full border border-[rgba(201,162,78,0.30)] w-10 h-10 flex items-center justify-center text-[#C9A24E]">
          <Trophy size={18} />
        </div>
      </div>

      {hasAttempts && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-[#FAF6EC] px-3 py-2.5 text-center dark:bg-[rgba(250,246,236,0.05)]">
            <p className="font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
              {bestScore !== null ? `${bestScore}%` : '—'}
            </p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              Best
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF6EC] px-3 py-2.5 text-center dark:bg-[rgba(250,246,236,0.05)]">
            <p className="font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
              {lastScore !== null ? `${lastScore}%` : '—'}
            </p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              Last
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF6EC] px-3 py-2.5 text-center dark:bg-[rgba(250,246,236,0.05)]">
            <p className="font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
              {attempts}
            </p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              Tries
            </p>
          </div>
        </div>
      )}

      {bestScore !== null && (
        <div className="mt-3">
          <span
            className={cn(
              'inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]',
              RATING_COLORS[getRating(bestScore)],
            )}
          >
            {RATING_LABELS[getRating(bestScore)]}
          </span>
        </div>
      )}

      <button
        onClick={onStartQuiz}
        className="mt-4 w-full rounded-full bg-[#0E2547] py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#FAF6EC] transition-colors hover:opacity-90 dark:bg-[#C9A24E] dark:text-[#0E2547]"
      >
        {hasAttempts ? 'Retry Quiz' : 'Start Quiz →'}
      </button>
    </div>
  );
}
