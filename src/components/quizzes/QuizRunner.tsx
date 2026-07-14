import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, ArrowLeft, CheckCircle2, RotateCcw, SkipForward, X, XCircle } from 'lucide-react';

import type { QuizQuestion } from '../../data/quizzes/types';
import { useGrammarQuiz } from '../../hooks/useGrammarQuiz';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import { RATING_COLORS, normalizeAnswer, type QuizRating } from '../../lib/grammar/quizScoring';
import { cn } from '../../lib/utils';

const TYPE_LABELS: Record<string, string> = {
  multiple_choice: 'Multiple Choice',
  true_false: 'Richtig / Falsch',
  fill_blank: 'Lücke füllen',
  sentence_order: 'Satz bauen',
};

// German labels for this section. The shared RATING_LABELS stay English because
// the A1/A2 grammar quiz still uses them.
const RATING_DE: Record<QuizRating, string> = {
  excellent: 'Sehr gut',
  good: 'Gut',
  needs_practice: 'Üben!',
};

interface QuizRunnerProps {
  quizTitle: string;
  difficultyLabel: string;
  quizId: string;
  bucket: string;
  questions: QuizQuestion[];
  onExit: () => void;
  onRestart: () => void;
  /** Called once when the run finishes, with the final score (0–100). */
  onComplete: (score: number) => void;
}

export function QuizRunner({
  quizTitle,
  difficultyLabel,
  quizId,
  bucket,
  questions,
  onExit,
  onRestart,
  onComplete,
}: QuizRunnerProps) {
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
  } = useGrammarQuiz({ questions, topicId: quizId, level: bucket });

  const [showQuitConfirm, setShowQuitConfirm] = useState(false);
  const [saved, setSaved] = useState(false);
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);

  useEffect(() => { setOrderedTokens([]); }, [currentIndex]);

  useEffect(() => {
    if (currentQuestion?.type === 'sentence_order') {
      setCurrentUserAnswer(orderedTokens.join(' '));
    }
  }, [orderedTokens, currentQuestion?.type, setCurrentUserAnswer]);

  const availableTokens = useMemo(() => {
    if (!currentQuestion?.tokens) return [];
    return currentQuestion.tokens.filter((token, index) => {
      const usedCount = orderedTokens.filter((tkn) => tkn === token).length;
      return usedCount < currentQuestion.tokens!.slice(0, index + 1).filter((tkn) => tkn === token).length;
    });
  }, [orderedTokens, currentQuestion]);

  // Fire completion once and record the best score.
  useEffect(() => {
    if (!result || saved) return;
    setSaved(true);
    onComplete(result.score);
  }, [result, saved, onComplete]);

  // Android hardware back
  useEffect(() => {
    return modalRegistry.push(() => {
      if (phase === 'result') { onExit(); return true; }
      setShowQuitConfirm(true);
      return true;
    });
  }, [phase, onExit]);

  const handleClose = () => {
    if (phase === 'result') { onExit(); return; }
    setShowQuitConfirm(true);
  };

  // Parent rebuilds a fresh (re-sampled) run and remounts this component.
  const handleRetry = () => {
    onRestart();
  };

  const progressPercent = totalQuestions > 0
    ? Math.round(((currentIndex + (phase === 'feedback' || phase === 'result' ? 1 : 0)) / totalQuestions) * 100)
    : 0;

  const wrongAnswers = answers.filter((a) => !a.isCorrect && !a.skipped);

  return createPortal(
    <div className="fixed inset-0 z-[80] flex flex-col bg-white dark:bg-slate-950">
      {/* Quit confirmation */}
      {showQuitConfirm && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/80 p-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[2rem] bg-white p-6 shadow-2xl dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-amber-50 p-3 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
                <AlertTriangle size={20} />
              </div>
              <h3 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">Quiz verlassen?</h3>
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Dein Fortschritt in dieser Runde wird nicht gespeichert.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowQuitConfirm(false)}
                className="rounded-2xl border border-slate-200 bg-white py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Weitermachen
              </button>
              <button
                onClick={onExit}
                className="rounded-2xl bg-rose-600 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white"
              >
                Verlassen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── RESULT ─── */}
      {phase === 'result' && result && (
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-xl space-y-6 p-6">
              <div className="flex items-center justify-between">
                <button onClick={onExit} className="rounded-2xl bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  <ArrowLeft size={18} />
                </button>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Ergebnisse</p>
                <div className="w-11" />
              </div>

              <div className="flex flex-col items-center gap-4 py-4">
                <div className="relative flex items-center justify-center">
                  <svg className="h-36 w-36 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeWidth="8" />
                    <circle
                      cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                      className={result.score >= 85 ? 'text-emerald-500' : result.score >= 65 ? 'text-amber-500' : 'text-rose-500'}
                      strokeWidth="8"
                      strokeDasharray={`${2 * Math.PI * 42}`}
                      strokeDashoffset={`${2 * Math.PI * 42 * (1 - result.score / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="text-4xl font-black tracking-tight text-slate-950 dark:text-white">{result.score}%</p>
                  </div>
                </div>
                <span className={cn('rounded-full px-4 py-1.5 text-sm font-black uppercase tracking-[0.18em]', RATING_COLORS[result.rating])}>
                  {RATING_DE[result.rating]}
                </span>
                <p className="text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                  {quizTitle} · {difficultyLabel}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-[1.6rem] border border-emerald-100 bg-emerald-50 p-4 text-center dark:border-emerald-900/40 dark:bg-emerald-950/20">
                  <p className="text-2xl font-black text-emerald-700 dark:text-emerald-300">{result.correctCount}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">Richtig</p>
                </div>
                <div className="rounded-[1.6rem] border border-rose-100 bg-rose-50 p-4 text-center dark:border-rose-900/40 dark:bg-rose-950/20">
                  <p className="text-2xl font-black text-rose-700 dark:text-rose-300">{result.wrongCount}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">Falsch</p>
                </div>
                <div className="rounded-[1.6rem] border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-2xl font-black text-slate-700 dark:text-slate-300">{result.skippedCount}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">Übersprungen</p>
                </div>
              </div>

              {wrongAnswers.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">Deine Fehler ansehen</h3>
                  {wrongAnswers.map((answer) => (
                    <div key={answer.questionId} className="rounded-[1.6rem] border border-rose-100 bg-rose-50 p-4 dark:border-rose-900/30 dark:bg-rose-950/15">
                      <p className="text-sm font-black text-slate-950 dark:text-white">{answer.prompt}</p>
                      {answer.userAnswer && (
                        <p className="mt-2 text-sm font-medium text-rose-700 dark:text-rose-300">Deine Antwort: {answer.userAnswer}</p>
                      )}
                      <p className="mt-1 text-sm font-bold text-emerald-700 dark:text-emerald-300">Richtige Antwort: {answer.correctAnswer}</p>
                      <p className="mt-2 text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-400">{answer.explanation}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-slate-100 bg-white/90 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <div className="mx-auto flex max-w-xl gap-3">
              <button onClick={onExit} className="flex-1 rounded-2xl border border-slate-200 bg-white py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                Zurück zur Übersicht
              </button>
              <button onClick={handleRetry} className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-indigo-700">
                <RotateCcw size={14} />
                Neue Fragen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── QUESTION ─── */}
      {phase !== 'result' && currentQuestion && (
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
            <button onClick={handleClose} className="rounded-2xl bg-slate-100 p-2.5 text-slate-500 dark:bg-slate-800 dark:text-slate-400" aria-label="Quiz schließen">
              <X size={16} />
            </button>
            <div className="flex-1">
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full rounded-full bg-indigo-600 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
            <p className="shrink-0 text-sm font-black text-slate-500 dark:text-slate-400">{currentIndex + 1}/{totalQuestions}</p>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-xl space-y-6 p-4 pb-36">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                  {difficultyLabel}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {TYPE_LABELS[currentQuestion.type] ?? currentQuestion.type}
                </span>
              </div>

              <div className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="wrap-anywhere text-lg font-black leading-snug text-slate-950 dark:text-white">{currentQuestion.prompt}</p>
              </div>

              {/* Multiple choice + True/False share the option-button UI */}
              {(currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'true_false') && (
                <div className={cn('grid gap-3', currentQuestion.type === 'true_false' && 'grid-cols-2')}>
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
                          'wrap-anywhere rounded-2xl border px-5 py-4 text-left text-sm font-bold transition-all',
                          currentQuestion.type === 'true_false' && 'text-center',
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

              {currentQuestion.type === 'fill_blank' && (
                <input
                  value={currentUserAnswer}
                  onChange={(e) => setCurrentUserAnswer(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && currentUserAnswer && phase === 'question') submitAnswer(); }}
                  disabled={phase === 'feedback'}
                  placeholder="Antwort eingeben…"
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
              )}

              {currentQuestion.type === 'sentence_order' && (
                <div className="space-y-4">
                  <div className={cn(
                    'min-h-16 rounded-2xl border-2 border-dashed px-4 py-3',
                    phase === 'feedback'
                      ? currentAnswerRecord?.isCorrect
                        ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/20'
                        : 'border-rose-400 bg-rose-50 dark:border-rose-600 dark:bg-rose-950/20'
                      : 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900',
                  )}>
                    {orderedTokens.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {orderedTokens.map((token, index) => (
                          <button
                            key={`placed-${token}-${index}`}
                            disabled={phase === 'feedback'}
                            onClick={() => setOrderedTokens((prev) => prev.filter((_, i) => i !== index))}
                            className="rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-black text-white disabled:opacity-70"
                          >
                            {token}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm font-medium text-slate-400 dark:text-slate-500">Tippe die Wörter in der richtigen Reihenfolge an</p>
                    )}
                  </div>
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

              {phase === 'feedback' && currentAnswerRecord && (
                <div className={cn(
                  'space-y-3 rounded-[1.6rem] border p-5',
                  currentAnswerRecord.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900/40 dark:bg-emerald-950/20'
                    : 'border-rose-200 bg-rose-50 dark:border-rose-900/40 dark:bg-rose-950/20',
                )}>
                  <div className="flex items-center gap-2">
                    {currentAnswerRecord.isCorrect
                      ? <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                      : <XCircle size={18} className="shrink-0 text-rose-600 dark:text-rose-400" />}
                    <p className={cn('text-sm font-black uppercase tracking-[0.18em]',
                      currentAnswerRecord.isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300')}>
                      {currentAnswerRecord.skipped ? 'Übersprungen' : currentAnswerRecord.isCorrect ? 'Richtig!' : 'Leider falsch'}
                    </p>
                  </div>
                  {!currentAnswerRecord.isCorrect && !currentAnswerRecord.skipped && (
                    <div className="space-y-1">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">Deine Antwort</p>
                      <p className="text-sm font-medium text-rose-700 dark:text-rose-300">{normalizeAnswer(currentAnswerRecord.userAnswer) || '(empty)'}</p>
                    </div>
                  )}
                  {!currentAnswerRecord.isCorrect && (
                    <div className="space-y-1">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">Richtige Antwort</p>
                      <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">{currentAnswerRecord.correctAnswer}</p>
                    </div>
                  )}
                  <div className="border-t border-current/10 pt-3">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Erklärung</p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">{currentAnswerRecord.explanation}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-slate-100 bg-white/90 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <div className="mx-auto flex max-w-xl gap-3">
              {phase === 'question' && (
                <>
                  <button onClick={skipQuestion} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    <SkipForward size={14} />
                    Überspringen
                  </button>
                  <button onClick={submitAnswer} disabled={!currentUserAnswer} className="flex-1 rounded-2xl bg-indigo-600 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700">
                    Antwort prüfen
                  </button>
                </>
              )}
              {phase === 'feedback' && (
                <button onClick={nextQuestion} className="flex-1 rounded-2xl bg-slate-950 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-slate-800 dark:bg-indigo-500 dark:hover:bg-indigo-400">
                  {currentIndex === totalQuestions - 1 ? 'Ergebnisse ansehen' : 'Nächste Frage'}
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
