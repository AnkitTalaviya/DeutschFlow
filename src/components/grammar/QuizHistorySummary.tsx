import { useTranslation } from 'react-i18next';
import { Trophy } from 'lucide-react';

import type { GrammarProgressRecord } from '../../hooks/useGrammarProgress';
import { cn } from '../../lib/utils';
import { RATING_COLORS, getRating } from '../../lib/grammar/quizScoring';

interface QuizHistorySummaryProps {
  progress: GrammarProgressRecord | undefined;
  questionCount: number;
  onStartQuiz: () => void;
}

export function QuizHistorySummary({ progress, questionCount, onStartQuiz }: QuizHistorySummaryProps) {
  const { t } = useTranslation();
  const hasAttempts = (progress?.quizAttemptsCount ?? 0) > 0;
  const bestScore = progress?.quizBestScore ?? null;
  const lastScore = progress?.lastQuizScore ?? null;
  const attempts = progress?.quizAttemptsCount ?? 0;

  return (
    <div className="rounded-[1.8rem] border border-df-line p-5 bg-df-bg">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-df-tx4">
            {t('grammarTopic.quizLabel')}
          </p>
          <h3 className="mt-1 text-xl font-black tracking-tight text-df-tx">
            {t('grammarTopic.testKnowledge')}
          </h3>
          <p className="mt-1 text-sm font-medium text-df-tx3">
            {t('grammarTopic.questionsFull', { count: questionCount })}
          </p>
        </div>
        <div className="rounded-2xl bg-df-coral/10 p-3 text-df-coral dark:text-df-coral">
          <Trophy size={18} />
        </div>
      </div>

      {hasAttempts && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-df-s2 px-3 py-2.5 text-center bg-df-s1">
            <p className="text-xl font-black tracking-tight text-df-tx">
              {bestScore !== null ? `${bestScore}%` : '—'}
            </p>
            <p className="mt-0.5 text-[10px] font-black uppercase tracking-[0.18em] text-df-tx4">
              {t('grammarTopic.best')}
            </p>
          </div>
          <div className="rounded-2xl bg-df-s2 px-3 py-2.5 text-center bg-df-s1">
            <p className="text-xl font-black tracking-tight text-df-tx">
              {lastScore !== null ? `${lastScore}%` : '—'}
            </p>
            <p className="mt-0.5 text-[10px] font-black uppercase tracking-[0.18em] text-df-tx4">
              {t('grammarTopic.last')}
            </p>
          </div>
          <div className="rounded-2xl bg-df-s2 px-3 py-2.5 text-center bg-df-s1">
            <p className="text-xl font-black tracking-tight text-df-tx">
              {attempts}
            </p>
            <p className="mt-0.5 text-[10px] font-black uppercase tracking-[0.18em] text-df-tx4">
              {t('grammarTopic.tries')}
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
            {t(`grammarTopic.rating_${getRating(bestScore)}`, { defaultValue: getRating(bestScore) })}
          </span>
        </div>
      )}

      <button
        onClick={onStartQuiz}
        className="mt-4 w-full rounded-2xl bg-df-coral py-3 text-[10px] font-black uppercase tracking-[0.22em] text-white transition-colors hover:bg-df-coral-dim dark:hover:bg-df-coral/10"
      >
        {hasAttempts ? t('grammarQuiz.retakeQuiz') : t('grammarTopic.startQuiz')}
      </button>
    </div>
  );
}
