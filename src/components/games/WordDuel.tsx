import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Monitor, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { seededShuffle } from '../../lib/games/gameTypes';
import type { GameWord, GameMode, GameDifficulty } from '../../lib/games/gameTypes';

interface WordDuelProps {
  words: GameWord[];
  allWords: GameWord[];
  /** The round's seed, so both players get identical options. */
  seed: number;
  mode: GameMode;
  difficulty: GameDifficulty;
  /** false plays without a countdown, and without the speed bonus. */
  timer?: boolean;
  /** An unlimited round ends when the learner leaves, so Back banks it. */
  endless?: boolean;
  opponentName?: string;
  opponentScore?: number;
  onComplete: (score: number, correctAnswers?: number) => void;
  /** Score so far, so a live opponent can watch it climb. */
  onProgress?: (scoreSoFar: number) => void;
  onBack: () => void;
}

const QUESTION_COUNT = 10;
const TIME_PER_QUESTION = 12;

function getComputerDelay(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':   return 5000 + Math.random() * 5000;
    case 'medium': return 3000 + Math.random() * 4000;
    case 'hard':   return 1000 + Math.random() * 3000;
  }
}

function getComputerAccuracy(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':   return 0.60;
    case 'medium': return 0.80;
    case 'hard':   return 0.95;
  }
}

/**
 * The wrong answers, and where the right one sits, both come from the seed.
 *
 * These used to use Math.random(), so two people playing "the same" seeded
 * round were offered different distractors in different positions — which makes
 * one round measurably harder than the other and their scores incomparable.
 * Every other game already derives its options from the seed.
 */
function buildOptions(correct: GameWord, pool: GameWord[], seed: number): GameWord[] {
  const others = pool.filter((w) => w.de !== correct.de);
  const wrong = seededShuffle(others, seed).slice(0, 3);
  return seededShuffle([...wrong, correct], seed + 1);
}

export function WordDuel({ words, allWords, seed, mode, difficulty, timer = true, endless = false, opponentName, opponentScore, onComplete, onProgress, onBack }: WordDuelProps) {
  const { t } = useTranslation();

  // GameRunner already built this list at the requested length; the old
  // slice to a module constant would have capped every longer round.
  const questions = words;
  const [qIndex, setQIndex] = useState(0);
  const [playerScore, setPlayerScore] = useState(0);
  // Points cannot be divided back into a number of right answers, and the
  // weekly chart needs the count, not the score.
  const [correctCount, setCorrectCount] = useState(0);
  const [cpuScore, setCpuScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [options, setOptions] = useState<GameWord[]>([]);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cpuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentQuestion = questions[qIndex];

  const buildCurrentOptions = useCallback(() => {
    if (!currentQuestion) return;
    const pool = allWords.length >= 4
      ? allWords
      : [...allWords, ...Array(4).fill({ de: '—', en: '—' })];
    // Offset by the question index so each question differs, while the whole
    // sequence stays reproducible from the round's seed.
    setOptions(buildOptions(currentQuestion, pool, seed + qIndex * 31));
  }, [currentQuestion, allWords, seed, qIndex]);

  useEffect(() => {
    buildCurrentOptions();
    setTimeLeft(TIME_PER_QUESTION);
    setSelected(null);
    setAnswered(false);
  }, [qIndex, buildCurrentOptions]);

  const advance = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current);
    if (qIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setQIndex((i) => i + 1);
    }
  }, [qIndex, questions.length]);

  useEffect(() => {
    if (finished) {
      // correctCount was already tracked and already in this effect's deps;
      // it was simply never passed, so recordActivity logged 0 items correct
      // for every round of these three games.
      onComplete(playerScore, correctCount);
    }
  }, [finished, onComplete, playerScore, correctCount]);

  useEffect(() => { onProgress?.(playerScore); }, [playerScore, onProgress]);

  // Timer
  useEffect(() => {
    if (!timer || answered) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          setAnswered(true);
          setTimeout(advance, 1200);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [timer, qIndex, answered, advance]);

  // CPU opponent
  useEffect(() => {
    if (mode !== 'computer' || answered) return;
    const delay = getComputerDelay(difficulty);
    cpuTimerRef.current = setTimeout(() => {
      if (!answered) {
        const correct = Math.random() < getComputerAccuracy(difficulty);
        if (correct) {
          const bonus = Math.max(0, Math.round(((TIME_PER_QUESTION - delay / 1000) / TIME_PER_QUESTION) * 50));
          setCpuScore((s) => s + 100 + bonus);
        }
      }
    }, delay);
    return () => { if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current); };
  }, [qIndex, mode, difficulty, answered]);

  const handleAnswer = (word: GameWord) => {
    if (answered) return;
    setAnswered(true);
    setSelected(word.de);
    if (timerRef.current) clearInterval(timerRef.current);
    if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current);

    if (word.de === currentQuestion?.de) {
      const bonus = (timer ? Math.round((timeLeft / TIME_PER_QUESTION) * 50) : 0);
      setPlayerScore((s) => s + 100 + bonus);
      setCorrectCount((c) => c + 1);
    }
    setTimeout(advance, 1000);
  };

  if (!currentQuestion) return null;

  const timerPct = (timeLeft / TIME_PER_QUESTION) * 100;
  const timerColor = timerPct > 50 ? 'bg-emerald-400' : timerPct > 25 ? 'bg-amber-400' : 'bg-rose-500';

  const cpuLabel = mode === 'computer' ? 'CPU' : (opponentName ?? t('games.opponent'));
  const cpuDisplayScore = mode === 'computer' ? cpuScore : (opponentScore ?? 0);

  return (
    <div className="flex flex-col gap-4 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => (endless ? setFinished(true) : onBack())} className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-sm font-bold transition-colors">
          <ArrowLeft size={16} />
          {t('common.back')}
        </button>
        <span className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {t('games.wordDuel')}
        </span>
        <span className="text-xs font-bold text-slate-400">{qIndex + 1}/{questions.length}</span>
      </div>

      {/* Score chips */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 bg-[#0E2547] text-white rounded-2xl px-4 py-2">
          <User size={14} />
          <span className="text-sm font-black">{playerScore}</span>
        </div>
        <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mx-2">
          <div className="h-full bg-slate-400 rounded-full transition-all duration-300" style={{ width: `${timerPct}%` }} />
          <div className={cn('h-full rounded-full transition-all duration-300 -mt-2', timerColor)} style={{ width: `${timerPct}%` }} />
        </div>
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-2xl px-4 py-2">
          <Monitor size={14} />
          <span className="text-sm font-black">{cpuDisplayScore}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 rounded-full transition-all duration-300"
          style={{ width: `${((qIndex) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={qIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="rounded-3xl bg-gradient-to-br from-[#0E2547] to-[#1a3a6b] p-8 text-center shadow-lg"
        >
          <p className="text-xs font-black uppercase tracking-[0.3em] text-white/50 mb-2">
            {t('games.translateToGerman')}
          </p>
          <p className="text-3xl font-black text-white">{currentQuestion.en}</p>
        </motion.div>
      </AnimatePresence>

      {/* Timer bar. The progress bar above it stays either way — that one shows
          how far through the round you are, which is not the same thing. */}
      {timer && (
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full transition-all duration-1000', timerColor)}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      )}

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => {
          const isCorrect = opt.de === currentQuestion.de;
          const isSelected = selected === opt.de;

          let btnClass = 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700';
          if (answered) {
            if (isCorrect) btnClass = 'bg-emerald-500 text-white border-emerald-500';
            else if (isSelected && !isCorrect) btnClass = 'bg-rose-500 text-white border-rose-500';
            else btnClass = 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 opacity-60';
          }

          return (
            <button
              key={opt.de}
              onClick={() => handleAnswer(opt)}
              disabled={answered}
              className={cn(
                'rounded-2xl p-4 text-center font-black text-base transition-all active:scale-95 shadow-sm',
                btnClass,
              )}
            >
              {opt.de}
            </button>
          );
        })}
      </div>

      {/* Opponent score label */}
      <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 px-1">
        <span className="flex items-center gap-1"><User size={12} /> {t('games.you')}: {playerScore}</span>
        <span className="flex items-center gap-1"><Monitor size={12} /> {cpuLabel}: {cpuDisplayScore}</span>
      </div>
    </div>
  );
}
