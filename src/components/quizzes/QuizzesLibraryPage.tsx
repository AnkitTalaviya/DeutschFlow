import { useMemo, useState } from 'react';
import { ArrowLeft, Shuffle, Trophy } from 'lucide-react';

import {
  QUIZZES,
  buildQuizRun,
  difficultyCounts,
  type QuizDefinition,
  type QuizDifficulty,
} from '../../data/quizzes';
import { DIFFICULTY_LABELS, DIFFICULTY_ORDER } from '../../data/quizzes/types';
import { getBestScore, recordBestScore, type QuizRunBucket } from '../../lib/quizzes/quizStorage';
import { cn } from '../../lib/utils';
import { QuizRunner } from './QuizRunner';

const DIFF_CHIP: Record<QuizDifficulty, string> = {
  easy: 'text-emerald-700 dark:text-emerald-300',
  medium: 'text-amber-700 dark:text-amber-300',
  hard: 'text-rose-700 dark:text-rose-300',
};

interface ActiveRun {
  quiz: QuizDefinition;
  difficulty: QuizDifficulty | null;
  bucket: QuizRunBucket;
  label: string;
}

export function QuizzesLibraryPage({ onBack }: { onBack: () => void }) {
  const [activeRun, setActiveRun] = useState<ActiveRun | null>(null);
  const [runNonce, setRunNonce] = useState(0);
  const [bestsVersion, setBestsVersion] = useState(0);

  const runQuestions = useMemo(
    // Include the full question set (of the chosen difficulty, or all for Mixed);
    // buildQuizRun only shuffles order/options for freshness, it no longer caps.
    () => (activeRun ? buildQuizRun(activeRun.quiz, activeRun.difficulty) : []),
    // runNonce forces a fresh re-shuffle on retry
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeRun, runNonce],
  );

  const startRun = (quiz: QuizDefinition, difficulty: QuizDifficulty | null) => {
    const bucket: QuizRunBucket = difficulty ?? 'mixed';
    setActiveRun({ quiz, difficulty, bucket, label: difficulty ? DIFFICULTY_LABELS[difficulty] : 'Gemischt' });
    setRunNonce((n) => n + 1);
  };

  if (activeRun && runQuestions.length > 0) {
    return (
      <QuizRunner
        key={`${activeRun.quiz.id}:${activeRun.bucket}:${runNonce}`}
        quizTitle={activeRun.quiz.title}
        difficultyLabel={activeRun.label}
        quizId={activeRun.quiz.id}
        bucket={activeRun.bucket}
        questions={runQuestions}
        onExit={() => { setActiveRun(null); setBestsVersion((v) => v + 1); }}
        onRestart={() => setRunNonce((n) => n + 1)}
        onComplete={(score) => {
          recordBestScore(activeRun.quiz.id, activeRun.bucket, score);
          setBestsVersion((v) => v + 1);
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400"
          aria-label="Zurück"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">Quiz</h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Übe Grammatik in verschiedenen Aufgabentypen. Wähle eine Stufe.
          </p>
        </div>
      </div>

      {/* Quiz cards */}
      <div className="space-y-4" key={bestsVersion}>
        {QUIZZES.map((quiz) => {
          const counts = difficultyCounts(quiz);
          const mixedBest = getBestScore(quiz.id, 'mixed');
          return (
            <div
              key={quiz.id}
              className="rounded-[1.8rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-2xl dark:bg-indigo-950/40">
                  {quiz.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-black tracking-tight text-slate-950 dark:text-white">{quiz.title}</h2>
                    {quiz.levels.map((lvl) => (
                      <span key={lvl} className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {lvl}
                      </span>
                    ))}
                  </div>
                  {quiz.subtitle && (
                    <p className="mt-0.5 text-xs font-bold text-indigo-600 dark:text-indigo-300">{quiz.subtitle}</p>
                  )}
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">{quiz.description}</p>
                </div>
              </div>

              {/* Difficulty options */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {DIFFICULTY_ORDER.map((difficulty) => {
                  const best = getBestScore(quiz.id, difficulty);
                  return (
                    <button
                      key={difficulty}
                      onClick={() => startRun(quiz, difficulty)}
                      className="group flex flex-col gap-1 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left transition-all hover:border-indigo-300 hover:bg-white active:scale-[0.98] dark:border-slate-700 dark:bg-slate-950/40 dark:hover:border-indigo-500"
                    >
                      <span className={cn('text-sm font-black', DIFF_CHIP[difficulty])}>{DIFFICULTY_LABELS[difficulty]}</span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                        {counts[difficulty]} Fragen
                      </span>
                      {best !== null && (
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-black text-amber-600 dark:text-amber-400">
                          <Trophy size={11} /> {best}%
                        </span>
                      )}
                    </button>
                  );
                })}
                <button
                  onClick={() => startRun(quiz, null)}
                  className="group col-span-2 flex flex-col gap-1 rounded-2xl border border-indigo-200 bg-indigo-50 p-3 text-left transition-all hover:border-indigo-400 active:scale-[0.98] dark:border-indigo-900/50 dark:bg-indigo-950/30 sm:col-span-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-2 text-sm font-black text-indigo-700 dark:text-indigo-300">
                    <Shuffle size={14} /> Gemischt
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-indigo-500 dark:text-indigo-400">
                    {quiz.questions.length} Fragen insgesamt{mixedBest !== null ? ` · Bestwert ${mixedBest}%` : ''}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <p className="pb-2 text-center text-xs font-medium text-slate-400 dark:text-slate-600">
        Weitere Quiz folgen bald — Verben, Fälle, Präpositionen und mehr.
      </p>
    </div>
  );
}
