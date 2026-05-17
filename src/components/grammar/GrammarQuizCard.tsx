import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, RotateCcw } from 'lucide-react';

import { cn } from '../../lib/utils';
import type { GrammarQuizQuestionDefinition } from '../../data/grammarTopics';

function normalizeAnswer(value: string) {
  return value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('de-DE');
}

export function GrammarQuizCard({
  question,
  onScored,
}: {
  question: GrammarQuizQuestionDefinition;
  onScored: (questionId: string, score: number) => void;
}) {
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState('');
  const [typedAnswer, setTypedAnswer] = useState('');
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const availableTokens = useMemo(() => {
    if (!question.tokens) {
      return [];
    }

    return question.tokens.filter((token, index) => {
      const usedCount = orderedTokens.filter((ordered) => ordered === token).length;
      return usedCount < question.tokens!.slice(0, index + 1).filter((current) => current === token).length;
    });
  }, [orderedTokens, question.tokens]);

  const resolvedAnswer = useMemo(() => {
    if (question.type === 'multiple_choice') {
      return selectedOption;
    }

    if (question.type === 'fill_blank') {
      return typedAnswer;
    }

    return orderedTokens.join(' ');
  }, [orderedTokens, question.type, selectedOption, typedAnswer]);

  const isCorrect = useMemo(() => {
    if (!submitted) {
      return false;
    }

    if (Array.isArray(question.correctAnswer)) {
      return normalizeAnswer(resolvedAnswer) === normalizeAnswer(question.correctAnswer.join(' '));
    }

    return normalizeAnswer(resolvedAnswer) === normalizeAnswer(question.correctAnswer);
  }, [question.correctAnswer, resolvedAnswer, submitted]);

  const submitAnswer = () => {
    const score = (() => {
      if (Array.isArray(question.correctAnswer)) {
        return normalizeAnswer(resolvedAnswer) === normalizeAnswer(question.correctAnswer.join(' ')) ? 100 : 0;
      }

      return normalizeAnswer(resolvedAnswer) === normalizeAnswer(question.correctAnswer) ? 100 : 0;
    })();

    setSubmitted(true);
    onScored(question.id, score);
  };

  const reset = () => {
    setSelectedOption('');
    setTypedAnswer('');
    setOrderedTokens([]);
    setSubmitted(false);
    onScored(question.id, 0);
  };

  return (
    <div className="space-y-4 rounded-[1.6rem] border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">{t(`grammarQuiz.type_${question.type}`, { defaultValue: question.type.replace('_', ' ') })}</p>
        <p className="wrap-anywhere mt-2 text-sm font-black leading-relaxed text-slate-950 dark:text-white">{question.prompt}</p>
      </div>

      {question.type === 'multiple_choice' && (
        <div className="grid gap-2">
          {question.options?.map((option) => (
            <button
              key={option}
              onClick={() => setSelectedOption(option)}
              className={cn(
                'wrap-anywhere rounded-2xl border px-4 py-3 text-left text-sm font-bold transition-colors',
                selectedOption === option
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/40 dark:text-indigo-200'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
              )}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {question.type === 'fill_blank' && (
        <input
          value={typedAnswer}
          onChange={(event) => setTypedAnswer(event.target.value)}
          placeholder={t('grammarQuiz.typeAnswer')}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        />
      )}

      {question.type === 'sentence_order' && (
        <div className="space-y-3">
          <div className="min-h-14 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900">
            {orderedTokens.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {orderedTokens.map((token, index) => (
                  <button
                    key={`${token}-${index}`}
                    onClick={() =>
                      setOrderedTokens((current) => current.filter((_, currentIndex) => currentIndex !== index))
                    }
                    className="wrap-anywhere rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-black text-white"
                  >
                    {token}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm font-medium text-slate-400 dark:text-slate-500">{t('grammarQuiz.tapWords')}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {availableTokens.map((token, index) => (
              <button
                key={`${token}-${index}`}
                onClick={() => setOrderedTokens((current) => [...current, token])}
                className="wrap-anywhere rounded-full bg-white px-3 py-1.5 text-xs font-black text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
              >
                {token}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          onClick={submitAnswer}
          disabled={!resolvedAnswer}
          className="rounded-full bg-slate-950 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white disabled:bg-slate-300 dark:bg-indigo-500 dark:disabled:bg-slate-700"
        >
          {t('grammarQuiz.checkAnswer')}
        </button>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
        >
          <RotateCcw size={12} />
          {t('srs.resetFilters')}
        </button>
      </div>

      {submitted && (
        <div
          className={cn(
            'rounded-2xl border px-4 py-3 text-sm font-medium',
            isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-300'
              : 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300',
          )}
        >
          <div className="flex items-center gap-2 font-black">
            <CheckCircle2 size={16} />
            {isCorrect ? t('grammarQuiz.correctCount') : t('grammarQuiz.tryAgain')}
          </div>
          <p className="wrap-anywhere mt-2">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
