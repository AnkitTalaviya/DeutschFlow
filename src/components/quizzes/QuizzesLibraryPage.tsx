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
  easy: 'text-df-mint',
  medium: 'text-df-amber',
  hard: 'text-df-rose',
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
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-df-s2 text-df-tx3 transition-colors hover:bg-df-s3"
          aria-label="Zurück"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-df-tx">Quiz</h1>
          <p className="text-sm font-medium text-df-tx3">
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
              className="rounded-[1.8rem] border border-df-line p-5 shadow-sm bg-df-s1"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-df-coral/10 text-2xl">
                  {quiz.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-black tracking-tight text-df-tx">{quiz.title}</h2>
                    {quiz.levels.map((lvl) => (
                      <span key={lvl} className="rounded-full bg-df-s2 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-df-tx3">
                        {lvl}
                      </span>
                    ))}
                  </div>
                  {quiz.subtitle && (
                    <p className="mt-0.5 text-xs font-bold text-df-coral">{quiz.subtitle}</p>
                  )}
                  <p className="mt-2 text-sm font-medium leading-relaxed text-df-tx3">{quiz.description}</p>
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
                      className="group flex flex-col gap-1 rounded-2xl border border-df-line bg-df-s2 p-3 text-left transition-all hover:border-df-coral hover:bg-white active:scale-[0.98] bg-df-bg/40 dark:hover:border-df-coral"
                    >
                      <span className={cn('text-sm font-black', DIFF_CHIP[difficulty])}>{DIFFICULTY_LABELS[difficulty]}</span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-df-tx4">
                        {counts[difficulty]} Fragen
                      </span>
                      {best !== null && (
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-black text-df-amber">
                          <Trophy size={11} /> {best}%
                        </span>
                      )}
                    </button>
                  );
                })}
                <button
                  onClick={() => startRun(quiz, null)}
                  className="group col-span-2 flex flex-col gap-1 rounded-2xl border border-df-coral/25 bg-df-coral/10 p-3 text-left transition-all hover:border-df-coral active:scale-[0.98] sm:col-span-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-2 text-sm font-black text-df-coral dark:text-df-coral">
                    <Shuffle size={14} /> Gemischt
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-df-coral dark:text-df-coral">
                    {quiz.questions.length} Fragen insgesamt{mixedBest !== null ? ` · Bestwert ${mixedBest}%` : ''}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <p className="pb-2 text-center text-xs font-medium text-df-tx4">
        Weitere Quiz folgen bald — Verben, Fälle, Präpositionen und mehr.
      </p>
    </div>
  );
}
