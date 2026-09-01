/**
 * Wortsuche — find the German words hidden in a letter grid.
 *
 * The quietest of the games and the one that rewards a different skill:
 * recognising a German word by its shape, before you can recall it. Useful
 * early, when production is still slow.
 *
 * Both players get the identical grid from the round seed, so a race is a fair
 * race. Words read across, down, and both diagonals — never backwards, which
 * would turn the game into a puzzle about the grid rather than about German.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowLeft, Monitor, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { buildWortsucheRound } from '../../lib/games/rounds';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

interface WortsucheProps {
  seed: number;
  wordCount: number;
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

const ROUND_SECONDS = 120;

/**
 * Per word found. The score used to be the count itself, so a perfect round
 * scored 7 against XP tiers that pay out at 150 and 300 — every Wortsuche ever
 * played earned the 5 XP floor.
 */
const PER_WORD = 150;
/** Split across the whole grid, so finishing early is worth finishing early. */
const TIME_BONUS = 350;

/** Words found, plus what is left on the clock once the grid is cleared. */
function scoreFor(found: number, total: number, timeLeft: number): number {
  const base = found * PER_WORD;
  // timeLeft arrives as 0 in an untimed round, so the bonus falls away on its
  // own — there is no speed to reward without a clock.
  return found === total ? base + Math.round((timeLeft / ROUND_SECONDS) * TIME_BONUS) : base;
}

export function Wortsuche({
  seed,
  wordCount,
  mode,
  difficulty,
  timer = true,
  endless = false,
  opponentScore,
  onComplete,
  onProgress,
  onBack,
}: WortsucheProps) {
  const { t } = useTranslation();
  const round = useMemo(
    () => buildWortsucheRound(wordCount, seed, difficulty),
    [wordCount, seed, difficulty],
  );

  const [found, setFound] = useState<Set<string>>(new Set());
  const [anchor, setAnchor] = useState<{ row: number; col: number } | null>(null);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [done, setDone] = useState(false);

  /** Cells belonging to an already-found word, so they stay highlighted. */
  const foundCells = useMemo(() => {
    const cells = new Set<string>();
    for (const p of round.placements) {
      if (!found.has(p.word)) continue;
      for (let i = 0; i < p.word.length; i += 1) {
        cells.add(`${p.row + p.dRow * i}:${p.col + p.dCol * i}`);
      }
    }
    return cells;
  }, [found, round.placements]);

  // The clock. Reaching zero ends the round with whatever was found by then.
  useEffect(() => {
    if (!timer || done) return;
    const id = setInterval(() => setTimeLeft((left) => Math.max(0, left - 1)), 1000);
    return () => clearInterval(id);
  }, [timer, done]);

  /** End the round here and now, banking whatever has been found. */
  const finishNow = useCallback(() => {
    if (done) return;
    setDone(true);
    onComplete(scoreFor(found.size, round.placements.length, timer ? timeLeft : 0), found.size);
  }, [done, found.size, onComplete, round.placements.length, timeLeft, timer]);

  useEffect(() => {
    if (done || timeLeft > 0 || !timer) return;
    setDone(true);
    onComplete(scoreFor(found.size, round.placements.length, 0), found.size);
  }, [timeLeft, done, found.size, onComplete, round.placements.length, timer]);

  useEffect(() => { onProgress?.(found.size * PER_WORD); }, [found.size, onProgress]);

  /**
   * Tapping the first and last letter is the whole interaction. A drag would
   * fight page scrolling on a phone, and tapping works identically with a mouse.
   */
  const tapCell = useCallback((row: number, col: number) => {
    if (done) return;

    if (!anchor) {
      setAnchor({ row, col });
      return;
    }
    if (anchor.row === row && anchor.col === col) {
      setAnchor(null);
      return;
    }

    const hit = round.placements.find((p) => {
      if (found.has(p.word)) return false;
      const endRow = p.row + p.dRow * (p.word.length - 1);
      const endCol = p.col + p.dCol * (p.word.length - 1);
      // Either end may be tapped first.
      return (
        (p.row === anchor.row && p.col === anchor.col && endRow === row && endCol === col) ||
        (endRow === anchor.row && endCol === anchor.col && p.row === row && p.col === col)
      );
    });

    setAnchor(null);
    if (!hit) return;

    const next = new Set(found).add(hit.word);
    setFound(next);
    if (next.size === round.placements.length) {
      setDone(true);
      onComplete(scoreFor(next.size, round.placements.length, timer ? timeLeft : 0), next.size);
    }
  }, [anchor, done, found, onComplete, round.placements, timeLeft, timer]);

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => (endless ? finishNow() : onBack())}
          aria-label={t('common.back')}
          className="rounded-2xl bg-df-s2 p-2.5 text-df-tx3 transition-colors hover:bg-df-s3"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2 rounded-2xl bg-[#0E2547] px-4 py-2 text-white">
          <User size={14} />
          <span className="font-mono text-sm font-bold">{found.size}</span>
          <span className="opacity-40">·</span>
          {mode === 'computer' ? <Monitor size={14} /> : <User size={14} />}
          <span className="font-mono text-sm font-bold opacity-80">{opponentScore ?? 0}</span>
        </div>
        <span className="font-mono text-sm font-bold text-df-tx3">
          {found.size}/{round.placements.length}
        </span>
      </div>

      {timer && (
        <div className="h-1.5 overflow-hidden rounded-full bg-df-s2">
          <motion.div
            className={cn('h-full rounded-full', timeLeft <= 15 ? 'bg-df-rose' : 'bg-df-coral')}
            animate={{ width: `${(timeLeft / ROUND_SECONDS) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      <div
        className="grid gap-1 rounded-2xl bg-df-s1 p-2"
        style={{ gridTemplateColumns: `repeat(${round.size}, minmax(0, 1fr))` }}
      >
        {round.grid.map((row, r) =>
          row.map((letter, c) => {
            const isFound = foundCells.has(`${r}:${c}`);
            const isAnchor = anchor?.row === r && anchor?.col === c;
            return (
              <button
                key={`${r}:${c}`}
                onClick={() => tapCell(r, c)}
                className={cn(
                  'aspect-square rounded-md font-mono text-[13px] font-bold transition-colors sm:text-sm',
                  isFound
                    ? 'bg-df-mint/20 text-df-mint'
                    : isAnchor
                      ? 'bg-df-coral text-white'
                      : 'bg-df-s2 text-df-tx2 hover:bg-df-s3',
                )}
              >
                {letter}
              </button>
            );
          }),
        )}
      </div>

      <p className="text-center text-xs font-medium text-df-tx4">{t('games.wortsucheHint')}</p>

      <div className="flex flex-wrap gap-2">
        {round.placements.map((p) => (
          <span
            key={p.word}
            title={p.english}
            className={cn(
              'rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all',
              found.has(p.word)
                ? 'bg-df-mint/15 text-df-mint line-through'
                : 'bg-df-s2 text-df-tx3',
            )}
          >
            {p.word}
          </span>
        ))}
      </div>
    </div>
  );
}
