import { useMemo, useState } from 'react';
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
    <div className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">{question.type.replace('_', ' ')}</p>
        <p className="wrap-anywhere mt-2 text-sm font-semibold leading-relaxed text-[#0E2547] dark:text-[#FAF6EC]">{question.prompt}</p>
      </div>

      {question.type === 'multiple_choice' && (
        <div className="grid gap-2">
          {question.options?.map((option) => (
            <button
              key={option}
              onClick={() => setSelectedOption(option)}
              className={cn(
                'wrap-anywhere rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors',
                selectedOption === option
                  ? 'border-[#C9A24E] bg-[rgba(201,162,78,0.12)] text-[#0E2547] dark:border-[#C9A24E] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#FAF6EC]'
                  : 'border-[rgba(14,37,71,0.10)] bg-white text-[rgba(14,37,71,0.80)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.80)]',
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
          placeholder="Type your answer"
          className="w-full rounded-xl border border-[rgba(14,37,71,0.15)] bg-white px-4 py-3 text-sm font-medium text-[#0E2547] outline-none focus:border-[#C9A24E] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[#FAF6EC] dark:focus:border-[#C9A24E]"
        />
      )}

      {question.type === 'sentence_order' && (
        <div className="space-y-3">
          <div className="min-h-14 rounded-xl border border-dashed border-[rgba(14,37,71,0.20)] bg-white px-4 py-3 dark:border-[rgba(250,246,236,0.20)] dark:bg-[rgba(250,246,236,0.04)]">
            {orderedTokens.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {orderedTokens.map((token, index) => (
                  <button
                    key={`${token}-${index}`}
                    onClick={() =>
                      setOrderedTokens((current) => current.filter((_, currentIndex) => currentIndex !== index))
                    }
                    className="wrap-anywhere rounded-full bg-[#0E2547] px-3 py-1.5 text-xs font-bold text-white dark:bg-[#C9A24E] dark:text-[#0E2547]"
                  >
                    {token}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm font-medium text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Tap tokens below to build the sentence.</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {availableTokens.map((token, index) => (
              <button
                key={`${token}-${index}`}
                onClick={() => setOrderedTokens((current) => [...current, token])}
                className="wrap-anywhere rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-3 py-1.5 text-xs font-bold text-[#0E2547] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[#FAF6EC]"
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
          className="rounded-full bg-[#0E2547] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#FAF6EC] disabled:opacity-40 dark:bg-[#C9A24E] dark:text-[#0E2547]"
        >
          Check answer
        </button>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.70)] dark:border-[rgba(250,246,236,0.15)] dark:bg-transparent dark:text-[rgba(250,246,236,0.70)]"
        >
          <RotateCcw size={12} />
          Reset
        </button>
      </div>

      {submitted && (
        <div
          className={cn(
            'rounded-xl border px-4 py-3 text-sm font-medium',
            isCorrect
              ? 'border-[rgba(59,122,77,0.30)] bg-[rgba(59,122,77,0.10)] text-[#3B7A4D] dark:border-[rgba(59,122,77,0.30)] dark:bg-[rgba(59,122,77,0.15)] dark:text-[#5BAF75]'
              : 'border-[rgba(179,35,42,0.25)] bg-[rgba(179,35,42,0.08)] text-[#B3232A] dark:border-[rgba(179,35,42,0.30)] dark:bg-[rgba(179,35,42,0.12)] dark:text-[#E05A62]',
          )}
        >
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 size={16} />
            {isCorrect ? 'Correct' : 'Try again'}
          </div>
          <p className="wrap-anywhere mt-2">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
