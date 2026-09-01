import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Monitor, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { seededShuffle, type GameWord, type GameMode, type GameDifficulty } from '../../lib/games/gameTypes';

interface WordScrambleProps {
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
const TIME_PER_WORD = 25;

function scrambleWord(word: string, seed: number): string[] {
  const letters = word.split('');
  let shuffled = seededShuffle(letters, seed);
  // Make sure scrambled != original
  if (shuffled.join('') === word && letters.length > 1) {
    const tmp = shuffled[0];
    shuffled[0] = shuffled[shuffled.length - 1];
    shuffled[shuffled.length - 1] = tmp;
  }
  return shuffled;
}

function getComputerDelay(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':   return 18000 + Math.random() * 7000;
    case 'medium': return 10000 + Math.random() * 8000;
    case 'hard':   return 3000  + Math.random() * 7000;
  }
}

function getComputerAccuracy(difficulty: GameDifficulty): number {
  switch (difficulty) {
    case 'easy':   return 0.60;
    case 'medium': return 0.80;
    case 'hard':   return 0.95;
  }
}

interface LetterTile {
  letter: string;
  id: number;
}

export function WordScramble({ words, mode, difficulty, timer = true, endless = false, opponentName, opponentScore, onComplete, onProgress, onBack }: WordScrambleProps) {
  const { t } = useTranslation();

  const questions = useMemo(
    // The length filter stays — a three-letter scramble has one arrangement —
    // but the count comes from GameRunner, not a module constant.
    () => words.filter((w) => w.de.length >= 4),
    [words],
  );

  const [qIndex, setQIndex] = useState(0);
  const [playerScore, setPlayerScore] = useState(0);
  // Points cannot be divided back into a number of right answers, and the
  // weekly chart needs the count, not the score.
  const [correctCount, setCorrectCount] = useState(0);
  const [cpuScore, setCpuScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_WORD);
  const [pool, setPool] = useState<LetterTile[]>([]);
  const [placed, setPlaced] = useState<LetterTile[]>([]);
  const [answered, setAnswered] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [finished, setFinished] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cpuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentWord = questions[qIndex];

  const buildTiles = useCallback((wordIndex: number) => {
    const word = questions[wordIndex];
    if (!word) return;
    const scrambled = scrambleWord(word.de, wordIndex * 999 + 42);
    const tiles: LetterTile[] = scrambled.map((letter, i) => ({ letter, id: i }));
    setPool(tiles);
    setPlaced([]);
  }, [questions]);

  useEffect(() => {
    if (!questions.length) return;
    buildTiles(qIndex);
    setTimeLeft(TIME_PER_WORD);
    setAnswered(false);
    setFeedback(null);
    setHintVisible(false);
  }, [qIndex, buildTiles, questions.length]);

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

  // Timer
  useEffect(() => {
    if (!timer || answered || !currentWord) return;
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
  }, [timer, qIndex, answered, advance, currentWord]);

  // CPU
  useEffect(() => {
    if (mode !== 'computer' || answered || !currentWord) return;
    const delay = getComputerDelay(difficulty);
    cpuTimerRef.current = setTimeout(() => {
      if (!answered) {
        const correct = Math.random() < getComputerAccuracy(difficulty);
        if (correct) {
          const bonus = Math.max(0, Math.round(((TIME_PER_WORD - delay / 1000) / TIME_PER_WORD) * 75));
          setCpuScore((s) => s + 100 + bonus);
        }
      }
    }, delay);
    return () => { if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current); };
  }, [qIndex, mode, difficulty, answered, currentWord]);

  const handleSubmit = useCallback(() => {
    if (answered || !currentWord) return;
    if (placed.length !== currentWord.de.length) return;
    setAnswered(true);
    if (timerRef.current) clearInterval(timerRef.current);
    if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current);

    const answer = placed.map((t) => t.letter).join('');
    const isCorrect = answer.toLowerCase() === currentWord.de.toLowerCase();

    if (isCorrect) {
      const timeBonus = !timer ? 0 : timeLeft < 5 ? 75 : Math.round((timeLeft / TIME_PER_WORD) * 75);
      setPlayerScore((s) => s + 100 + timeBonus);
      setCorrectCount((c) => c + 1);
      setFeedback('correct');
      setTimeout(advance, 1000);
    } else {
      setFeedback('wrong');
      setTimeout(advance, 1800);
    }
  }, [answered, currentWord, placed, timeLeft, advance]);

  const placeTile = (tile: LetterTile) => {
    if (answered) return;
    setPool((p) => p.filter((t) => t.id !== tile.id));
    setPlaced((p) => [...p, tile]);
  };

  const removeTile = (tile: LetterTile) => {
    if (answered) return;
    setPlaced((p) => p.filter((t) => t.id !== tile.id));
    setPool((p) => [...p, tile]);
  };

  if (!currentWord) {
    // Nothing survived the >=4-letter filter. This used to render the message
    // alone: no back button, and onComplete never fires, so the hub stays on
    // its 'playing' screen and the round is a dead end.
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <p className="text-slate-400">{t('games.noWordsAvailable')}</p>
        <button
          onClick={onBack}
          className="rounded-2xl bg-df-s2 px-5 py-2.5 text-sm font-bold text-df-tx transition-colors hover:bg-df-s3"
        >
          {t('common.back')}
        </button>
      </div>
    );
  }

  const timerPct = (timeLeft / TIME_PER_WORD) * 100;
  const timerColor = timerPct > 50 ? 'bg-emerald-400' : timerPct > 25 ? 'bg-amber-400' : 'bg-rose-500';

  const cpuLabel = mode === 'computer' ? 'CPU' : (opponentName ?? t('games.opponent'));
  const cpuDisplayScore = mode === 'computer' ? cpuScore : (opponentScore ?? 0);
  const canSubmit = placed.length === currentWord.de.length && !answered;

  return (
    <div className="flex flex-col gap-4 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => (endless ? setFinished(true) : onBack())} className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-sm font-bold transition-colors">
          <ArrowLeft size={16} />
          {t('common.back')}
        </button>
        <span className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {t('games.wordScramble')}
        </span>
        <span className="text-xs font-bold text-slate-400">{qIndex + 1}/{questions.length}</span>
      </div>

      {/* Score row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 bg-[#0E2547] text-white rounded-2xl px-4 py-2">
          <User size={14} />
          <span className="text-sm font-black">{playerScore}</span>
        </div>
        {/* The clock reads as the centre of the header, so without one the row
            keeps its shape with the question count instead of collapsing. */}
        <div className="text-center text-2xl font-black text-slate-300 dark:text-slate-600 tabular-nums">
          {timer ? `${timeLeft}s` : `${qIndex + 1}/${questions.length}`}
        </div>
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-2xl px-4 py-2">
          <Monitor size={14} />
          <span className="text-sm font-black">{cpuDisplayScore}</span>
        </div>
      </div>

      {/* Timer bar */}
      <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all duration-1000', timerColor)} style={{ width: `${timerPct}%` }} />
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={qIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-5 shadow-lg"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-emerald-100/70 mb-2">
                {t('games.unscrambleWord')}
              </p>
              <p className="text-2xl font-black text-white leading-tight">
                {hintVisible ? currentWord.en : '???'}
              </p>
              {hintVisible && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-emerald-100/70 mt-1 font-medium"
                >
                  {currentWord.de.length} letters
                </motion.p>
              )}
            </div>
            {/* Hint button */}
            {!answered && (
              <button
                onClick={() => setHintVisible(true)}
                disabled={hintVisible}
                className={cn(
                  'flex-shrink-0 rounded-2xl px-3 py-2 text-sm font-black transition-all',
                  hintVisible
                    ? 'bg-white/10 text-white/40 cursor-default'
                    : 'bg-white/20 text-white hover:bg-white/30 active:scale-95',
                )}
              >
                {hintVisible ? '💡 Shown' : '💡 Hint'}
              </button>
            )}
          </div>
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
              'rounded-2xl p-3 text-center font-black',
              feedback === 'correct' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
            )}
          >
            {feedback === 'correct' ? t('games.correct') : `${t('games.wrong')} — ${currentWord.de}`}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Answer area */}
      <div className="min-h-[60px] rounded-2xl border-2 border-dashed border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/10 flex flex-wrap gap-2 p-3 items-center justify-center">
        {placed.length === 0 && (
          <span className="text-xs font-bold text-emerald-400 dark:text-emerald-600">{t('games.tapLetters')}</span>
        )}
        {placed.map((tile) => (
          <button
            key={tile.id}
            onClick={() => removeTile(tile)}
            disabled={answered}
            className="w-10 h-10 rounded-xl bg-emerald-500 text-white font-black text-lg shadow-sm active:scale-95 transition-transform disabled:opacity-60"
          >
            {tile.letter}
          </button>
        ))}
      </div>

      {/* Letter pool */}
      <div className="flex flex-wrap gap-2 justify-center min-h-[60px]">
        {pool.map((tile) => (
          <button
            key={tile.id}
            onClick={() => placeTile(tile)}
            disabled={answered}
            className="w-10 h-10 rounded-xl bg-[#0E2547] text-white font-black text-lg shadow-md active:scale-95 transition-transform hover:bg-[#1a3a6b] disabled:opacity-50"
          >
            {tile.letter}
          </button>
        ))}
      </div>

      {/* Submit / Clear */}
      <div className="flex gap-2">
        <button
          onClick={() => {
            if (answered) return;
            setPool((prev) => [...prev, ...placed]);
            setPlaced([]);
          }}
          disabled={answered || placed.length === 0}
          className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-3 font-black transition-all active:scale-95 disabled:opacity-40"
        >
          {t('games.clear')}
        </button>
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="flex-1 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 dark:disabled:bg-slate-700 text-white disabled:text-slate-400 py-3 font-black transition-all active:scale-95"
        >
          {t('games.submit')}
        </button>
      </div>

      <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 px-1">
        <span className="flex items-center gap-1"><User size={12} /> {t('games.you')}: {playerScore}</span>
        <span className="flex items-center gap-1"><Monitor size={12} /> {cpuLabel}: {cpuDisplayScore}</span>
      </div>
    </div>
  );
}
