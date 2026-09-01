/**
 * Sortierduell — one item, two baskets, sixty seconds.
 *
 * Everything else in the hub asks one question at a time and waits. This asks
 * a binary as fast as it can be read, because the contrasts it drills are ones
 * a learner has to stop thinking about: whether the verb goes to the end,
 * whether a participle is active or passive, whether a preposition takes the
 * genitive or the dative. Those are decisions made mid-sentence in real German,
 * so practising them slowly practises the wrong thing.
 *
 * Not a ChoiceGame: two permanent targets, a streak, and one clock for the
 * whole round rather than one per question. The rhythm is Wortsuche's, not
 * Artikel-Duell's.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Flame, Monitor, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { buildSortRound } from '../../lib/games/kapitelRounds';
import type { KapitelScope } from '../../lib/games/kapitelRounds';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

/** Base award per correct item, on the same scale as the other games. */
const BASE = 100;
/** A streak this long starts paying more. */
const STREAK_AT = 5;
const STREAK_BONUS = 1.5;
/** One clock for the round. */
const ROUND_SECONDS = 60;

interface SortierduellProps {
  seed: number;
  itemCount: number;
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

/** How well the computer sorts. Same curve as the other games. */
function cpuAccuracy(difficulty: GameDifficulty): number {
  return difficulty === 'easy' ? 0.6 : difficulty === 'medium' ? 0.8 : 0.94;
}

function cpuDelay(difficulty: GameDifficulty): number {
  if (difficulty === 'easy') return 3000 + Math.random() * 3000;
  if (difficulty === 'medium') return 2000 + Math.random() * 2000;
  return 1100 + Math.random() * 1400;
}

export function Sortierduell({
  seed,
  itemCount,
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
}: SortierduellProps) {
  const { t } = useTranslation();
  const round = useMemo(() => buildSortRound(itemCount, seed, kapitel), [itemCount, seed, kapitel]);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [cpuScore, setCpuScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [verdict, setVerdict] = useState<{ ok: boolean; why: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cpuRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const item = round.items[index];

  const answer = useCallback((choseRight: boolean) => {
    if (verdict || finished) return;
    const current = round.items[index];
    if (!current) return;

    const ok = choseRight === current.right;
    if (ok) {
      // The streak multiplier rewards the fluency this game is for: getting
      // five of these right in a row is the difference between knowing the rule
      // and having stopped needing it.
      const nextStreak = streak + 1;
      const award = Math.round(BASE * (nextStreak >= STREAK_AT ? STREAK_BONUS : 1));
      setStreak(nextStreak);
      setScore((s) => s + award);
      setCorrect((c) => c + 1);
    } else {
      setStreak(0);
    }
    setVerdict({ ok, why: current.why });

    // Short, because the whole point is pace. Long enough to read why.
    nextRef.current = setTimeout(() => {
      setVerdict(null);
      if (index + 1 >= round.items.length) setFinished(true);
      else setIndex((i) => i + 1);
    }, ok ? 700 : 1900);
  }, [verdict, finished, round.items, index, streak]);

  // One clock for the round. Running out ends it where it stands, which is what
  // makes speed worth anything.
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

  // The computer sorts on its own clock, so the score beside you moves.
  useEffect(() => {
    if (mode !== 'computer' || finished) return;
    cpuRef.current = setTimeout(() => {
      if (Math.random() < cpuAccuracy(difficulty)) setCpuScore((s) => s + BASE);
    }, cpuDelay(difficulty));
    return () => { if (cpuRef.current) clearTimeout(cpuRef.current); };
  }, [index, mode, difficulty, finished]);

  useEffect(() => () => { if (nextRef.current) clearTimeout(nextRef.current); }, []);

  useEffect(() => {
    if (finished) onComplete(score, correct);
  }, [finished, onComplete, score, correct]);

  useEffect(() => { onProgress?.(score); }, [score, onProgress]);

  if (!item) return null;

  const rival = mode === 'computer' ? cpuScore : opponentScore ?? 0;

  return (
    <div className="max-w-lg mx-auto flex flex-col gap-4">
      {/* Header — back, scores, position */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={() => (endless ? setFinished(true) : onBack())}
          className={cn(
            'flex items-center gap-1.5 text-sm font-bold transition-colors',
            endless
              ? 'rounded-full bg-df-coral px-3 py-1.5 text-white hover:brightness-110'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300',
          )}
        >
          {endless ? t('games.finishRound') : (<><ArrowLeft size={16} />{t('common.back')}</>)}
        </button>
        <div className="flex items-center gap-2 rounded-full bg-[#0E2547] px-3 py-1.5 text-white">
          <User size={12} />
          <span className="font-mono text-sm font-black">{score}</span>
          <span className="text-white/30">·</span>
          <span className="font-mono text-sm font-black text-white/60">{rival}</span>
          {mode === 'computer' ? <Monitor size={12} className="text-white/40" /> : null}
        </div>
        <span className="font-mono text-xs font-bold text-slate-400 w-16 text-right">
          {index + 1}/{round.items.length}
        </span>
      </div>

      {/* Which contrast this round is */}
      <p className="text-center text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
        {t(round.titleKey)}
      </p>

      {/* Round clock — absent when the learner asked for no clock */}
      {timer && (
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <motion.div
          className={cn('h-full rounded-full', timeLeft <= 10 ? 'bg-df-rose' : 'bg-df-coral')}
          animate={{ width: `${(timeLeft / ROUND_SECONDS) * 100}%` }}
          transition={{ ease: 'linear', duration: 0.9 }}
        />
      </div>
      )}

      {/* The item, plus the streak flame once it is worth something */}
      <div className="relative flex min-h-[8.5rem] items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl bg-gradient-to-br from-[#0E2547] to-[#1a3a6b] px-6 py-5 text-center shadow-xl shadow-[#0E2547]/25"
          >
            <span className="text-xl font-black text-white">{item.text}</span>
          </motion.div>
        </AnimatePresence>

        {streak >= STREAK_AT && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute right-0 top-0 flex items-center gap-1 rounded-full bg-df-amber/20 px-2 py-1 text-df-amber"
          >
            <Flame size={12} />
            <span className="font-mono text-xs font-black">×{streak}</span>
          </motion.div>
        )}
      </div>

      {/* Why — only after answering, never before */}
      <div className="min-h-[3.25rem] px-2">
        <AnimatePresence>
          {verdict && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(
                'rounded-xl px-3 py-2 text-center text-sm font-semibold',
                verdict.ok
                  ? 'bg-df-mint/15 text-df-mint'
                  : 'bg-df-rose/15 text-df-rose',
              )}
            >
              {verdict.why}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* The two baskets */}
      <div className="grid grid-cols-2 gap-3">
        {([false, true] as const).map((side) => (
          <button
            key={String(side)}
            type="button"
            disabled={verdict !== null}
            onClick={() => answer(side)}
            className={cn(
              'rounded-2xl border-2 px-4 py-6 text-sm font-black transition-all active:scale-95',
              verdict === null
                ? 'border-slate-200 bg-white text-slate-700 hover:border-df-coral dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                : item.right === side
                  ? 'border-df-mint bg-df-mint/15 text-df-mint'
                  : 'border-slate-200 bg-white text-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-600',
            )}
          >
            {t(side ? round.rightKey : round.leftKey)}
          </button>
        ))}
      </div>
    </div>
  );
}
