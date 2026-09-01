/**
 * Paarjagd — which verb goes with which complement?
 *
 * German fixes its collocations the way English fixes "make a decision": you
 * do not choose the verb, you remember it. Kontakte knüpfen, Fuß fassen, in
 * Kauf nehmen — every one is a pair that has to be learned whole, and a learner
 * who reaches for the logical verb produces something no German would say.
 *
 * Two columns rather than a memory grid. That is how the Übungsbuch sets the
 * same exercise, and it is the only layout in which a five-word phrase stays
 * readable on a phone — a 4×4 of face-down tiles would test memory instead of
 * German.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Check, Monitor, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { buildPaarjagdRound } from '../../lib/games/kapitelRounds';
import type { KapitelScope } from '../../lib/games/kapitelRounds';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

/** Per matched pair, on the same scale as every other game. */
const BASE = 150;
const ROUND_SECONDS = 90;
/** A wrong match costs time rather than a life — see CLAUDE.md on hearts. */
const WRONG_PENALTY = 4;

interface PaarjagdProps {
  seed: number;
  pairCount: number;
  mode: GameMode;
  difficulty: GameDifficulty;
  /** false plays without a countdown, and without the speed bonus. */
  timer?: boolean;
  /** An unlimited round ends when the learner leaves, so Back banks it. */
  endless?: boolean;
  kapitel?: KapitelScope;
  opponentName?: string;
  opponentScore?: number;
  onComplete: (score: number, correctAnswers?: number) => void;
  onProgress?: (scoreSoFar: number) => void;
  onBack: () => void;
}

function cpuAccuracy(difficulty: GameDifficulty): number {
  return difficulty === 'easy' ? 0.6 : difficulty === 'medium' ? 0.8 : 0.94;
}

function cpuDelay(difficulty: GameDifficulty): number {
  if (difficulty === 'easy') return 9000 + Math.random() * 6000;
  if (difficulty === 'medium') return 6000 + Math.random() * 5000;
  return 4000 + Math.random() * 3500;
}

export function Paarjagd({
  seed,
  pairCount,
  mode,
  difficulty,
  timer = true,
  endless = false,
  kapitel = 'all',
  opponentName,
  opponentScore,
  onComplete,
  onProgress,
  onBack,
}: PaarjagdProps) {
  const { t } = useTranslation();
  const round = useMemo(() => buildPaarjagdRound(pairCount, seed, kapitel), [pairCount, seed, kapitel]);

  const [pickedLeft, setPickedLeft] = useState<string | null>(null);
  const [pickedRight, setPickedRight] = useState<string | null>(null);
  const [solved, setSolved] = useState<string[]>([]);
  const [wrong, setWrong] = useState(false);
  const [score, setScore] = useState(0);
  const [cpuScore, setCpuScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [lastMatch, setLastMatch] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cpuRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shakeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const done = solved.length >= round.pairs.length;

  /** Resolve as soon as both halves are chosen. */
  useEffect(() => {
    if (!pickedLeft || !pickedRight || finished) return;
    const pair = round.pairs.find((p) => p.left === pickedLeft);

    if (pair && pair.right === pickedRight) {
      // Time left when the last pair falls is the only thing separating a
      // careful round from a fast one, so the bonus rides on the whole clock.
      setScore((s) => s + BASE);
      setSolved((prev) => [...prev, pickedLeft]);
      setLastMatch(`${pair.left} ${pair.right} — ${pair.english}`);
      setPickedLeft(null);
      setPickedRight(null);
      return;
    }

    setWrong(true);
    // Nothing to take away when there is no clock; the shake is the feedback.
    if (timer) setTimeLeft((left) => Math.max(0, left - WRONG_PENALTY));
    shakeRef.current = setTimeout(() => {
      setWrong(false);
      setPickedLeft(null);
      setPickedRight(null);
    }, 520);
  }, [pickedLeft, pickedRight, round.pairs, finished, timer]);

  // The last pair is free — there is nothing left to confuse it with — so the
  // round ends on the clock or on the final match, whichever comes first.
  useEffect(() => {
    if (done && !finished) setFinished(true);
  }, [done, finished]);

  useEffect(() => {
    if (!timer || finished) return;
    tickRef.current = setInterval(() => {
      setTimeLeft((left) => {
        if (left <= 1) {
          if (tickRef.current) clearInterval(tickRef.current);
          setFinished(true);
          return 0;
        }
        return left - 1;
      });
    }, 1000);
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, [timer, finished]);

  useEffect(() => {
    if (mode !== 'computer' || finished) return;
    cpuRef.current = setTimeout(() => {
      if (Math.random() < cpuAccuracy(difficulty)) setCpuScore((s) => s + BASE);
    }, cpuDelay(difficulty));
    return () => { if (cpuRef.current) clearTimeout(cpuRef.current); };
  }, [solved.length, mode, difficulty, finished]);

  useEffect(() => () => { if (shakeRef.current) clearTimeout(shakeRef.current); }, []);

  const finalScore = useCallback(() => {
    // Only a completed board earns the time bonus; running out of clock is not
    // a fast round.
    const bonus = done && timer ? Math.round((timeLeft / ROUND_SECONDS) * BASE * round.pairs.length * 0.4) : 0;
    return score + bonus;
  }, [done, timeLeft, score, round.pairs.length, timer]);

  useEffect(() => {
    if (finished) onComplete(finalScore(), solved.length);
  }, [finished, onComplete, finalScore, solved.length]);

  useEffect(() => { onProgress?.(score); }, [score, onProgress]);

  const rival = mode === 'computer' ? cpuScore : opponentScore ?? 0;
  const solvedRights = new Set(
    round.pairs.filter((p) => solved.includes(p.left)).map((p) => p.right),
  );

  const tile = (text: string, side: 'left' | 'right') => {
    const isSolved = side === 'left' ? solved.includes(text) : solvedRights.has(text);
    const isPicked = side === 'left' ? pickedLeft === text : pickedRight === text;
    return (
      <motion.button
        key={text}
        type="button"
        disabled={isSolved || finished}
        animate={wrong && isPicked ? { x: [0, -7, 7, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
        onClick={() => (side === 'left' ? setPickedLeft(text) : setPickedRight(text))}
        className={cn(
          'min-h-[3.25rem] rounded-2xl border px-3 py-2.5 text-left text-sm font-bold leading-tight transition-all',
          isSolved
            ? 'border-df-mint/30 bg-df-mint/10 text-df-mint opacity-60'
            : wrong && isPicked
              ? 'border-df-rose bg-df-rose/15 text-df-rose'
              : isPicked
                ? 'border-df-coral bg-df-coral/15 text-df-tx'
                : 'border-df-line bg-df-s1 text-df-tx active:scale-[0.97] hover:border-df-coral',
        )}
      >
        <span className="flex items-center gap-1.5">
          {isSolved && <Check size={13} className="shrink-0" />}
          {text}
        </span>
      </motion.button>
    );
  };

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-4">
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={() => (endless ? setFinished(true) : onBack())}
          className="flex items-center gap-1.5 text-sm font-bold text-slate-400 transition-colors hover:text-slate-600 dark:hover:text-slate-300"
        >
          <ArrowLeft size={16} />
          {t('common.back')}
        </button>
        <div className="flex items-center gap-2 rounded-full bg-[#0E2547] px-3 py-1.5 text-white">
          <User size={12} />
          <span className="font-mono text-sm font-black">{score}</span>
          <span className="text-white/30">·</span>
          <span className="font-mono text-sm font-black text-white/60">{rival}</span>
          {mode === 'computer' ? <Monitor size={12} className="text-white/40" /> : null}
        </div>
        <span className="w-16 text-right font-mono text-xs font-bold text-slate-400">
          {solved.length}/{round.pairs.length}
        </span>
      </div>

      {timer && (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <motion.div
            className={cn('h-full rounded-full', timeLeft <= 15 ? 'bg-df-rose' : 'bg-df-coral')}
            animate={{ width: `${(timeLeft / ROUND_SECONDS) * 100}%` }}
            transition={{ ease: 'linear', duration: 0.9 }}
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex flex-col gap-2.5">{round.left.map((textValue) => tile(textValue, 'left'))}</div>
        <div className="flex flex-col gap-2.5">{round.right.map((textValue) => tile(textValue, 'right'))}</div>
      </div>

      {/* The meaning, once the pair is together — so a lucky match still teaches. */}
      <div className="min-h-[2.5rem] px-2">
        <AnimatePresence mode="wait">
          {lastMatch && (
            <motion.p
              key={lastMatch}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-xl bg-df-mint/10 px-3 py-2 text-center text-sm font-semibold text-df-mint"
            >
              {lastMatch}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
