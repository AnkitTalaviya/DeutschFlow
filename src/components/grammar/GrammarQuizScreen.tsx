import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { createPortal } from 'react-dom';
import { AlertTriangle, ArrowLeft, CheckCircle2, RotateCcw, SkipForward, X, XCircle } from 'lucide-react';

import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { GrammarProgressRecord } from '../../hooks/useGrammarProgress';
import { useGrammarQuiz } from '../../hooks/useGrammarQuiz';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import { cn } from '../../lib/utils';
import {
  RATING_COLORS,
  RATING_LABELS,
  normalizeAnswer,
} from '../../lib/grammar/quizScoring';
import { saveQuizAttempt, updateTopicQuizProgress } from '../../lib/grammar/quizProgressService';

interface GrammarQuizScreenProps {
  topic: GrammarTopicDefinition;
  progress: GrammarProgressRecord | undefined;
  uid: string;
  onBack: () => void;
}


export function GrammarQuizScreen({ topic, progress, uid, onBack }: GrammarQuizScreenProps) {
  const { t } = useTranslation();
  useBodyScrollLock(true);

  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    phase,
    currentUserAnswer,
    setCurrentUserAnswer,
    currentAnswerRecord,
    answers,
    result,
    submitAnswer,
    skipQuestion,
    nextQuestion,
    restart,
  } = useGrammarQuiz({
    questions: topic.quiz,
    topicId: topic.id,
    level: topic.level,
  });

  const [showQuitConfirm, setShowQuitConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  // Ordered tokens state for sentence_order questions
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);

  // Reset ordered tokens when question changes
  useEffect(() => {
    setOrderedTokens([]);
  }, [currentIndex]);

  // Sync sentence_order answer into quiz hook
  useEffect(() => {
    if (currentQuestion?.type === 'sentence_order') {
      setCurrentUserAnswer(orderedTokens.join(' '));
    }
  }, [orderedTokens, currentQuestion?.type, setCurrentUserAnswer]);

  // Available tokens for sentence_order (not yet placed)
  const availableTokens = useMemo(() => {
    if (!currentQuestion?.tokens) return [];
    return currentQuestion.tokens.filter((token, index) => {
      const usedCount = orderedTokens.filter((t) => t === token).length;
      return usedCount < currentQuestion.tokens!.slice(0, index + 1).filter((t) => t === token).length;
    });
  }, [orderedTokens, currentQuestion]);

  // Save to Firestore when result is ready (once)
  useEffect(() => {
    if (!result || saved) return;
    setSaved(true);
    void (async () => {
      try {
        await saveQuizAttempt(uid, result);
        await updateTopicQuizProgress(
          uid,
          topic.id,
          result,
          progress?.quizBestScore ?? null,
          progress?.quizAttemptsCount ?? 0,
        );
      } catch {
        // save failure is non-fatal — result is still shown
      }
    })();
  }, [result, saved, uid, topic.id, progress]);

  // Android back button handling
  useEffect(() => {
    return modalRegistry.push(() => {
      if (phase === 'result') {
        onBack();
        return true;
      }
      setShowQuitConfirm(true);
      return true;
    });
  }, [phase, onBack]);

  const handleClose = () => {
    if (phase === 'result') {
      onBack();
      return;
    }
    setShowQuitConfirm(true);
  };

  const handleRetry = () => {
    setSaved(false);
    restart();
  };

  const progressPercent = totalQuestions > 0
    ? Math.round(((currentIndex + (phase === 'feedback' || phase === 'result' ? 1 : 0)) / totalQuestions) * 100)
    : 0;

  const wrongAnswers = answers.filter((a) => !a.isCorrect && !a.skipped);

  return createPortal(
    <div className="fixed inset-0 z-[80] flex flex-col bg-white dark:bg-slate-950">
      {/* Quit confirmation overlay */}
      {showQuitConfirm && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-sm rounded-[2rem] bg-white p-6 shadow-2xl dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-amber-50 p-3 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
                <AlertTriangle size={20} />
              </div>
              <h3 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
                {t('grammarQuiz.leaveQuiz')}
              </h3>
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              {t('grammarQuiz.leaveDesc')}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowQuitConfirm(false)}
                className="rounded-2xl border border-slate-200 bg-white py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {t('grammarQuiz.keepGoing')}
              </button>
              <button
                onClick={onBack}
                className="rounded-2xl bg-rose-600 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white"
              >
                {t('grammarQuiz.leave')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── RESULT SCREEN ─── */}
      {phase === 'result' && result && (
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-xl space-y-6 p-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="rounded-2xl bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              >
                <ArrowLeft size={18} />
              </button>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                {t('grammarQuiz.results')}
              </p>
              <div className="w-11" />
            </div>

            {/* Score circle */}
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="relative flex items-center justify-center">
                <svg className="h-36 w-36 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                    className="text-slate-100 dark:text-slate-800" strokeWidth="8" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                    className={result.score >= 85 ? 'text-emerald-500' : result.score >= 65 ? 'text-amber-500' : 'text-rose-500'}
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 42}`}
                    strokeDashoffset={`${2 * Math.PI * 42 * (1 - result.score / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-center">
                  <p className="text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                    {result.score}%
                  </p>
                </div>
              </div>

              <span className={cn(
                'rounded-full px-4 py-1.5 text-sm font-black uppercase tracking-[0.18em]',
                RATING_COLORS[result.rating],
              )}>
                {t(`grammarTopic.rating_${result.rating}`, { defaultValue: RATING_LABELS[result.rating] })}
              </span>

              <p className="text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                {topic.title}
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[1.6rem] border border-emerald-100 bg-emerald-50 p-4 text-center dark:border-emerald-900/40 dark:bg-emerald-950/20">
                <p className="text-2xl font-black text-emerald-700 dark:text-emerald-300">{result.correctCount}</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">{t('grammarQuiz.correctCount')}</p>
              </div>
              <div className="rounded-[1.6rem] border border-rose-100 bg-rose-50 p-4 text-center dark:border-rose-900/40 dark:bg-rose-950/20">
                <p className="text-2xl font-black text-rose-700 dark:text-rose-300">{result.wrongCount}</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">{t('grammarQuiz.wrongCount')}</p>
              </div>
              <div className="rounded-[1.6rem] border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-2xl font-black text-slate-700 dark:text-slate-300">{result.skippedCount}</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">{t('grammarQuiz.skippedCount')}</p>
              </div>
            </div>

            {/* Wrong answers review */}
            {wrongAnswers.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                  {t('grammarQuiz.reviewWrongAnswers')}
                </h3>
                {wrongAnswers.map((answer) => (
                  <div
                    key={answer.questionId}
                    className="rounded-[1.6rem] border border-rose-100 bg-rose-50 p-4 dark:border-rose-900/30 dark:bg-rose-950/15"
                  >
                    <p className="text-sm font-black text-slate-950 dark:text-white">{answer.prompt}</p>
                    {answer.userAnswer && (
                      <p className="mt-2 text-sm font-medium text-rose-700 dark:text-rose-300">
                        {t('grammarQuiz.yourAnswer')}: {answer.userAnswer}
                      </p>
                    )}
                    <p className="mt-1 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                      {t('grammarQuiz.correctAnswer')}: {answer.correctAnswer}
                    </p>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-400">
                      {answer.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
          </div>

          {/* Bottom action bar */}
          <div className="border-t border-slate-100 bg-white/90 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <div className="mx-auto flex max-w-xl gap-3">
              <button
                onClick={onBack}
                className="flex-1 rounded-2xl border border-slate-200 bg-white py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {t('grammarQuiz.backToLesson')}
              </button>
              <button
                onClick={handleRetry}
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-indigo-700"
              >
                <RotateCcw size={14} />
                {t('grammarQuiz.retakeQuiz')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── QUESTION SCREEN ─── */}
      {phase !== 'result' && currentQuestion && (
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Top bar */}
          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
            <button
              onClick={handleClose}
              className="rounded-2xl bg-slate-100 p-2.5 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              aria-label="Close quiz"
            >
              <X size={16} />
            </button>

            {/* Progress bar */}
            <div className="flex-1">
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <p className="shrink-0 text-sm font-black text-slate-500 dark:text-slate-400">
              {currentIndex + 1}/{totalQuestions}
            </p>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-xl space-y-6 p-4 pb-36">
              {/* Topic + type badge */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                  {topic.level}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {t(`grammarQuiz.type_${currentQuestion.type}`, { defaultValue: currentQuestion.type })}
                </span>
              </div>

              {/* Question card */}
              <div className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-lg font-black leading-snug text-slate-950 dark:text-white">
                  {currentQuestion.prompt}
                </p>
              </div>

              {/* ─── Answer input area ─── */}

              {/* Multiple choice */}
              {currentQuestion.type === 'multiple_choice' && (
                <div className="space-y-3">
                  {currentQuestion.options?.map((option) => {
                    const isSelected = currentUserAnswer === option;
                    const isAnswer = phase === 'feedback' && option === currentQuestion.correctAnswer;
                    const isWrong = phase === 'feedback' && isSelected && !currentAnswerRecord?.isCorrect;

                    return (
                      <button
                        key={option}
                        disabled={phase === 'feedback'}
                        onClick={() => setCurrentUserAnswer(option)}
                        className={cn(
                          'w-full rounded-2xl border px-5 py-4 text-left text-sm font-bold transition-all',
                          phase === 'feedback' && isAnswer
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:border-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300'
                            : phase === 'feedback' && isWrong
                            ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-600 dark:bg-rose-950/30 dark:text-rose-300'
                            : isSelected
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/40 dark:text-indigo-200'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                        )}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Fill in blank */}
              {currentQuestion.type === 'fill_blank' && (
                <div>
                  <input
                    value={currentUserAnswer}
                    onChange={(e) => setCurrentUserAnswer(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && currentUserAnswer && phase === 'question') submitAnswer();
                    }}
                    disabled={phase === 'feedback'}
                    placeholder={t('grammarQuiz.typeAnswer')}
                    autoFocus
                    className={cn(
                      'w-full rounded-2xl border px-5 py-4 text-sm font-semibold outline-none transition-colors',
                      phase === 'feedback'
                        ? currentAnswerRecord?.isCorrect
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:border-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300'
                          : 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-600 dark:bg-rose-950/30 dark:text-rose-300'
                        : 'border-slate-200 bg-white text-slate-900 focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white',
                    )}
                  />
                </div>
              )}

              {/* Sentence order */}
              {currentQuestion.type === 'sentence_order' && (
                <div className="space-y-4">
                  {/* Drop zone */}
                  <div
                    className={cn(
                      'min-h-16 rounded-2xl border-2 border-dashed px-4 py-3',
                      phase === 'feedback'
                        ? currentAnswerRecord?.isCorrect
                          ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/20'
                          : 'border-rose-400 bg-rose-50 dark:border-rose-600 dark:bg-rose-950/20'
                        : 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900',
                    )}
                  >
                    {orderedTokens.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {orderedTokens.map((token, index) => (
                          <button
                            key={`placed-${token}-${index}`}
                            disabled={phase === 'feedback'}
                            onClick={() =>
                              setOrderedTokens((prev) => prev.filter((_, i) => i !== index))
                            }
                            className="rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-black text-white disabled:opacity-70"
                          >
                            {token}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
                        {t('grammarQuiz.tapWords')}
                      </p>
                    )}
                  </div>

                  {/* Available tokens */}
                  {phase === 'question' && (
                    <div className="flex flex-wrap gap-2">
                      {availableTokens.map((token, index) => (
                        <button
                          key={`avail-${token}-${index}`}
                          onClick={() => setOrderedTokens((prev) => [...prev, token])}
                          className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-black text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {token}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ─── Feedback panel ─── */}
              {phase === 'feedback' && currentAnswerRecord && (
                <div
                  className={cn(
                    'rounded-[1.6rem] border p-5 space-y-3',
                    currentAnswerRecord.isCorrect
                      ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900/40 dark:bg-emerald-950/20'
                      : 'border-rose-200 bg-rose-50 dark:border-rose-900/40 dark:bg-rose-950/20',
                  )}
                >
                  <div className="flex items-center gap-2">
                    {currentAnswerRecord.isCorrect ? (
                      <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle size={18} className="text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                    <p className={cn(
                      'font-black text-sm uppercase tracking-[0.18em]',
                      currentAnswerRecord.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300',
                    )}>
                      {currentAnswerRecord.skipped
                        ? t('grammarQuiz.skippedLabel')
                        : currentAnswerRecord.isCorrect
                        ? t('grammarQuiz.correct')
                        : t('grammarQuiz.incorrect')}
                    </p>
                  </div>

                  {!currentAnswerRecord.isCorrect && !currentAnswerRecord.skipped && (
                    <div className="space-y-1">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
                        {t('grammarQuiz.yourAnswer')}
                      </p>
                      <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                        {normalizeAnswer(currentAnswerRecord.userAnswer) || t('grammarQuiz.empty')}
                      </p>
                    </div>
                  )}

                  {!currentAnswerRecord.isCorrect && (
                    <div className="space-y-1">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                        {t('grammarQuiz.correctAnswer')}
                      </p>
                      <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                        {currentAnswerRecord.correctAnswer}
                      </p>
                    </div>
                  )}

                  <div className="border-t border-current/10 pt-3">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      {t('grammarQuiz.explanation')}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                      {currentAnswerRecord.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ─── Bottom action bar ─── */}
          <div className="border-t border-slate-100 bg-white/90 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <div className="mx-auto flex max-w-xl gap-3">
              {phase === 'question' && (
                <>
                  <button
                    onClick={skipQuestion}
                    className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <SkipForward size={14} />
                    {t('grammarQuiz.skip')}
                  </button>
                  <button
                    onClick={submitAnswer}
                    disabled={!currentUserAnswer}
                    className="flex-1 rounded-2xl bg-indigo-600 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700"
                  >
                    {t('grammarQuiz.checkAnswer')}
                  </button>
                </>
              )}
              {phase === 'feedback' && (
                <button
                  onClick={nextQuestion}
                  className="flex-1 rounded-2xl bg-slate-950 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-slate-800 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  {currentIndex === totalQuestions - 1 ? t('grammarQuiz.seeResults') : t('grammarQuiz.nextQuestion')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}
