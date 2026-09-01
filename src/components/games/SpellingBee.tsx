import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Monitor, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { GameWord, GameMode, GameDifficulty } from '../../lib/games/gameTypes';

interface SpellingBeeProps {
  words: GameWord[];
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

const WORD_COUNT = 8;
const TIME_PER_WORD = 20;

function getComputerDelay(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':   return 8000 + Math.random() * 7000;
    case 'medium': return 5000 + Math.random() * 5000;
    case 'hard':   return 2000 + Math.random() * 3000;
  }
}

function getComputerAccuracy(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':   return 0.55;
    case 'medium': return 0.75;
    case 'hard':   return 0.92;
  }
}

function buildHint(word: string): string {
  if (word.length === 0) return '';
  return word[0] + ' ' + word.slice(1).split('').map(() => '_').join(' ');
}

export function SpellingBee({ words, mode, difficulty, timer = true, endless = false, opponentName, opponentScore, onComplete, onProgress, onBack }: SpellingBeeProps) {
  const { t } = useTranslation();

  // Sized by GameRunner — see the note in WordDuel.
  const questions = words;
  const [qIndex, setQIndex] = useState(0);
  const [playerScore, setPlayerScore] = useState(0);
  // Points cannot be divided back into a number of right answers, and the
  // weekly chart needs the count, not the score.
  const [correctCount, setCorrectCount] = useState(0);
  const [cpuScore, setCpuScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_WORD);
  const [input, setInput] = useState('');
  const [answered, setAnswered] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cpuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentWord = questions[qIndex];

  const advance = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current);
    setFeedback(null);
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

  // Reset per word
  useEffect(() => {
    setTimeLeft(TIME_PER_WORD);
    setInput('');
    setAnswered(false);
    setFeedback(null);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [qIndex]);

  // Timer
  useEffect(() => {
    if (!timer || answered) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          setAnswered(true);
          setFeedback('wrong');
          setTimeout(advance, 1500);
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
          const bonus = Math.max(0, Math.round(((TIME_PER_WORD - delay / 1000) / TIME_PER_WORD) * 50));
          setCpuScore((s) => s + 125 + bonus);
        }
      }
    }, delay);
    return () => { if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current); };
  }, [qIndex, mode, difficulty, answered]);

  const handleSubmit = useCallback(() => {
    if (answered || !currentWord) return;
    setAnswered(true);
    if (timerRef.current) clearInterval(timerRef.current);
    if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current);

    const isCorrect = input.trim().toLowerCase() === currentWord.de.toLowerCase();
    if (isCorrect) {
      const bonus = (timer ? Math.round((timeLeft / TIME_PER_WORD) * 50) : 0);
      setPlayerScore((s) => s + 125 + bonus);
      setCorrectCount((c) => c + 1);
      setFeedback('correct');
      setTimeout(advance, 1000);
    } else {
      setFeedback('wrong');
      setTimeout(advance, 1800);
    }
  }, [answered, currentWord, input, timeLeft, advance]);

  if (!currentWord) return null;

  const timerPct = (timeLeft / TIME_PER_WORD) * 100;
  const timerColor = timerPct > 50 ? 'bg-amber-400' : timerPct > 25 ? 'bg-orange-400' : 'bg-rose-500';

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
          {t('games.spellingBee')}
        </span>
        <span className="text-xs font-bold text-slate-400">{qIndex + 1}/{questions.length}</span>
      </div>

      {/* Score row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 bg-[#0E2547] text-white rounded-2xl px-4 py-2">
          <User size={14} />
          <span className="text-sm font-black">{playerScore}</span>
        </div>
        <div className="flex-1 text-center text-xs font-black uppercase tracking-wider text-slate-400">{t('games.spellingChallenge')}</div>
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-2xl px-4 py-2">
          <Monitor size={14} />
          <span className="text-sm font-black">{cpuDisplayScore}</span>
        </div>
      </div>

      {/* Timer bar */}
      {timer && (
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div className={cn('h-full rounded-full transition-all duration-1000', timerColor)} style={{ width: `${timerPct}%` }} />
        </div>
      )}

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={qIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="rounded-3xl bg-gradient-to-br from-amber-500 to-amber-600 p-8 text-center shadow-lg"
        >
          <p className="text-xs font-black uppercase tracking-[0.3em] text-amber-100/70 mb-2">
            {t('games.typeGermanWord')}
          </p>
          <p className="text-3xl font-black text-white mb-4">{currentWord.en}</p>
          <p className="text-xl font-mono font-bold text-amber-100 tracking-[0.4em]">
            {buildHint(currentWord.de)}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Feedback overlay */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              'rounded-2xl p-4 text-center font-black text-lg',
              feedback === 'correct' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
            )}
          >
            {feedback === 'correct'
              ? t('games.correct')
              : `${t('games.wrong')} — ${currentWord.de}`}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
          disabled={answered}
          placeholder={t('games.typeHere')}
          className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-lg font-bold text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:opacity-50"
        />
        <button
          onClick={handleSubmit}
          disabled={answered || !input.trim()}
          className="rounded-2xl bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 dark:disabled:bg-slate-700 text-white disabled:text-slate-400 px-6 py-3 font-black transition-all active:scale-95"
        >
          {t('games.check')}
        </button>
      </div>

      <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 px-1">
        <span className="flex items-center gap-1"><User size={12} /> {t('games.you')}: {playerScore}</span>
        <span className="flex items-center gap-1"><Monitor size={12} /> {cpuLabel}: {cpuDisplayScore}</span>
      </div>
    </div>
  );
}
