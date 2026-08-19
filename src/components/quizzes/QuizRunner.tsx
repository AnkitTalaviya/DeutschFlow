import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, ArrowLeft, CheckCircle2, RotateCcw, SkipForward, X, XCircle } from 'lucide-react';

import type { QuizQuestion } from '../../data/quizzes/types';
import { useGrammarQuiz } from '../../hooks/useGrammarQuiz';
import { ResumeQuizPrompt } from '../grammar/ResumeQuizPrompt';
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

  const { t } = useTranslation();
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
    savedIndex,
    resumeFromSaved,
    discardSaved,
  } = useGrammarQuiz({ questions, topicId: quizId, level: bucket, title: quizTitle });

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
    <div className="fixed inset-0 z-[80] flex flex-col bg-df-bg">
      {/* Resume an unfinished attempt */}
      {savedIndex !== null && (
        <ResumeQuizPrompt
          title={quizTitle}
          index={savedIndex}
          total={questions.length}
          onResume={resumeFromSaved}
          onRestart={discardSaved}
        />
      )}

      {/* Quit confirmation */}
      {showQuitConfirm && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-df-bg/80 p-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[2rem] p-6 shadow-2xl bg-df-s1">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-df-amber/10 p-3 text-df-amber dark:text-df-amber">
                <AlertTriangle size={20} />
              </div>
              <h3 className="text-xl font-black tracking-tight text-df-tx">Quiz verlassen?</h3>
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-df-tx3">
              Dein Fortschritt in dieser Runde wird nicht gespeichert.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowQuitConfirm(false)}
                className="rounded-2xl border border-df-line py-3 text-[10px] font-black uppercase tracking-[0.2em] text-df-tx2 bg-df-s1"
              >
                Weitermachen
              </button>
              <button
                onClick={onExit}
                className="rounded-2xl bg-df-rose py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white"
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
                <button onClick={onExit} className="rounded-2xl bg-df-s2 p-3 text-df-tx3">
                  <ArrowLeft size={18} />
                </button>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">Ergebnisse</p>
                <div className="w-11" />
              </div>

              <div className="flex flex-col items-center gap-4 py-4">
                <div className="relative flex items-center justify-center">
                  <svg className="h-36 w-36 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" className="text-df-tx dark:text-df-tx" strokeWidth="8" />
                    <circle
                      cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                      className={result.score >= 85 ? 'text-df-mint' : result.score >= 65 ? 'text-df-amber' : 'text-df-rose'}
                      strokeWidth="8"
                      strokeDasharray={`${2 * Math.PI * 42}`}
                      strokeDashoffset={`${2 * Math.PI * 42 * (1 - result.score / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="text-4xl font-black tracking-tight text-df-tx">{result.score}%</p>
                  </div>
                </div>
                <span className={cn('rounded-full px-4 py-1.5 text-sm font-black uppercase tracking-[0.18em]', RATING_COLORS[result.rating])}>
                  {RATING_DE[result.rating]}
                </span>
                <p className="text-center text-sm font-medium text-df-tx3">
                  {quizTitle} · {difficultyLabel}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-[1.6rem] border border-df-mint/25 bg-df-mint/10 p-4 text-center">
                  <p className="text-2xl font-black text-df-mint">{result.correctCount}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-df-mint">Richtig</p>
                </div>
                <div className="rounded-[1.6rem] border border-df-rose/25 bg-df-rose/10 p-4 text-center">
                  <p className="text-2xl font-black text-df-rose">{result.wrongCount}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-df-rose">Falsch</p>
                </div>
                <div className="rounded-[1.6rem] border border-df-line bg-df-s2 p-4 text-center bg-df-s1">
                  <p className="text-2xl font-black text-df-tx2">{result.skippedCount}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-df-tx3">Übersprungen</p>
                </div>
              </div>

              {wrongAnswers.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.22em] text-df-tx4">{t('grammarQuiz.reviewWrongAnswers')}</h3>
                  {wrongAnswers.map((answer) => (
                    <div key={answer.questionId} className="rounded-[1.6rem] border border-df-rose/25 bg-df-rose/10 p-4">
                      <p className="text-sm font-black text-df-tx">{answer.prompt}</p>
                      {answer.userAnswer && (
                        <p className="mt-2 text-sm font-medium text-df-rose">{t('grammarQuiz.yourAnswer')}: {answer.userAnswer}</p>
                      )}
                      <p className="mt-1 text-sm font-bold text-df-mint">{t('grammarQuiz.correctAnswer')}: {answer.correctAnswer}</p>
                      <p className="mt-2 text-xs font-medium leading-relaxed text-df-tx3">{answer.explanation}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-df-line bg-white/90 p-4 backdrop-blur bg-df-bg/90">
            <div className="mx-auto flex max-w-xl gap-3">
              <button onClick={onExit} className="flex-1 rounded-2xl border border-df-line py-3 text-[10px] font-black uppercase tracking-[0.2em] text-df-tx2 bg-df-s1">
                Zurück zur Übersicht
              </button>
              <button onClick={handleRetry} className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-df-coral py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-df-coral-dim">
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
          <div className="flex items-center gap-3 border-b border-df-line px-4 py-3">
            <button onClick={handleClose} className="rounded-2xl bg-df-s2 p-2.5 text-df-tx3" aria-label="Quiz schließen">
              <X size={16} />
            </button>
            <div className="flex-1">
              <div className="h-2 overflow-hidden rounded-full bg-df-s2">
                <div className="h-full rounded-full bg-df-coral transition-all duration-300" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
            <p className="shrink-0 text-sm font-black text-df-tx3">{currentIndex + 1}/{totalQuestions}</p>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-xl space-y-6 p-4 pb-36">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-df-coral/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-df-coral dark:text-df-coral">
                  {difficultyLabel}
                </span>
                <span className="rounded-full bg-df-s2 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-df-tx2">
                  {TYPE_LABELS[currentQuestion.type] ?? currentQuestion.type}
                </span>
              </div>

              <div className="rounded-[1.8rem] border border-df-line p-6 shadow-sm bg-df-s1">
                <p className="wrap-anywhere text-lg font-black leading-snug text-df-tx">{currentQuestion.prompt}</p>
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
                            ? 'border-df-mint bg-df-mint/10 text-df-mint'
                            : phase === 'feedback' && isWrong
                            ? 'border-df-rose bg-df-rose/10 text-df-rose'
                            : isSelected
                            ? 'border-df-coral bg-df-coral/10 text-df-coral'
                            : 'border-df-line text-df-tx2 hover:border-df-line bg-df-s1',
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
                        ? 'border-df-mint bg-df-mint/10 text-df-mint'
                        : 'border-df-rose bg-df-rose/10 text-df-rose'
                      : 'border-df-line text-df-tx focus:border-df-coral bg-df-s1',
                  )}
                />
              )}

              {currentQuestion.type === 'sentence_order' && (
                <div className="space-y-4">
                  <div className={cn(
                    'min-h-16 rounded-2xl border-2 border-dashed px-4 py-3',
                    phase === 'feedback'
                      ? currentAnswerRecord?.isCorrect
                        ? 'border-df-mint bg-df-mint/10'
                        : 'border-df-rose bg-df-rose/10'
                      : 'border-df-line bg-df-s2 bg-df-s1',
                  )}>
                    {orderedTokens.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {orderedTokens.map((token, index) => (
                          <button
                            key={`placed-${token}-${index}`}
                            disabled={phase === 'feedback'}
                            onClick={() => setOrderedTokens((prev) => prev.filter((_, i) => i !== index))}
                            className="rounded-full bg-df-coral px-3 py-1.5 text-xs font-black text-white disabled:opacity-70"
                          >
                            {token}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm font-medium text-df-tx4">{t('grammarQuiz.tapWords')}</p>
                    )}
                  </div>
                  {phase === 'question' && (
                    <div className="flex flex-wrap gap-2">
                      {availableTokens.map((token, index) => (
                        <button
                          key={`avail-${token}-${index}`}
                          onClick={() => setOrderedTokens((prev) => [...prev, token])}
                          className="rounded-full border border-df-line px-3 py-1.5 text-xs font-black text-df-tx2 shadow-sm bg-df-s2"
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
                    ? 'border-df-mint/25 bg-df-mint/10'
                    : 'border-df-rose/25 bg-df-rose/10',
                )}>
                  <div className="flex items-center gap-2">
                    {currentAnswerRecord.isCorrect
                      ? <CheckCircle2 size={18} className="shrink-0 text-df-mint" />
                      : <XCircle size={18} className="shrink-0 text-df-rose" />}
                    <p className={cn('text-sm font-black uppercase tracking-[0.18em]',
                      currentAnswerRecord.isCorrect ? 'text-df-mint' : 'text-df-rose')}>
                      {currentAnswerRecord.skipped ? 'Übersprungen' : currentAnswerRecord.isCorrect ? 'Richtig!' : 'Leider falsch'}
                    </p>
                  </div>
                  {!currentAnswerRecord.isCorrect && !currentAnswerRecord.skipped && (
                    <div className="space-y-1">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-df-rose">{t('grammarQuiz.yourAnswer')}</p>
                      <p className="text-sm font-medium text-df-rose">{normalizeAnswer(currentAnswerRecord.userAnswer) || '(empty)'}</p>
                    </div>
                  )}
                  {!currentAnswerRecord.isCorrect && (
                    <div className="space-y-1">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-df-mint">{t('grammarQuiz.correctAnswer')}</p>
                      <p className="text-sm font-bold text-df-mint">{currentAnswerRecord.correctAnswer}</p>
                    </div>
                  )}
                  <div className="border-t border-current/10 pt-3">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-df-tx3">Erklärung</p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-df-tx2">{currentAnswerRecord.explanation}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-df-line bg-white/90 p-4 backdrop-blur bg-df-bg/90">
            <div className="mx-auto flex max-w-xl gap-3">
              {phase === 'question' && (
                <>
                  <button onClick={skipQuestion} className="flex items-center gap-2 rounded-2xl border border-df-line px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-df-tx2 bg-df-s1">
                    <SkipForward size={14} />
                    Überspringen
                  </button>
                  <button onClick={submitAnswer} disabled={!currentUserAnswer} className="flex-1 rounded-2xl bg-df-coral py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-df-coral-dim disabled:bg-df-s3">
                    Antwort prüfen
                  </button>
                </>
              )}
              {phase === 'feedback' && (
                <button onClick={nextQuestion} className="flex-1 rounded-2xl bg-df-bg py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-df-s2 hover:bg-df-coral-dim">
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
