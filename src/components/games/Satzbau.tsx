/**
 * Satzbau — put the German sentence in order.
 *
 * Word order is the thing you cannot learn by reading about it, and it is
 * where English habits do the most damage: the verb wants to sit third, the
 * way it does in "Today I go to the cinema".
 *
 * More than one order is usually correct, and the checker knows that — see
 * src/lib/games/satzbau.ts. A round that marked "Ich gehe heute ins Kino"
 * wrong because it stored "Heute gehe ich ins Kino" would be teaching an
 * error, which is worse than having no game.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Monitor, RotateCcw, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import {
  buildSatzbauRound,
  isValidArrangement,
  renderAnswer,
  renderArrangement,
} from '../../lib/games/satzbau';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

interface SatzbauProps {
  seed: number;
  questionCount: number;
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

const SECONDS_PER_SENTENCE = 30;

/**
 * Per sentence built. This awarded 1, so a flawless 8/8 scored 8 against XP
 * tiers that start paying at 150 — the game could not earn above the floor.
 */
const BASE_POINTS = 100;
const SPEED_BONUS = 50;

/** What the sentence is drilling, so a wrong answer teaches the rule. */
const RULE_KEY = {
  v2: 'games.satzbauRuleV2',
  verbFinal: 'games.satzbauRuleFinal',
  bracket: 'games.satzbauRuleBracket',
} as const;

export function Satzbau({
  seed,
  questionCount,
  mode,
  difficulty,
  timer = true,
  endless = false,
  opponentScore,
  onComplete,
  onProgress,
  onBack,
}: SatzbauProps) {
  const { t } = useTranslation();
  const questions = useMemo(
    () => buildSatzbauRound(questionCount, seed, difficulty),
    [questionCount, seed, difficulty],
  );

  const [index, setIndex] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [verdict, setVerdict] = useState<'right' | 'wrong' | null>(null);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_SENTENCE);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const remaining = question ? question.shuffled.filter((i) => !placed.includes(i)) : [];

  const advance = useCallback(() => {
    setPlaced([]);
    setVerdict(null);
    setTimeLeft(SECONDS_PER_SENTENCE);
    setIndex((i) => {
      if (i + 1 >= questions.length) {
        setFinished(true);
        return i;
      }
      return i + 1;
    });
  }, [questions.length]);

  const settle = useCallback((arrangement: number[]) => {
    if (!question || verdict) return;
    const correct = isValidArrangement(question.item, arrangement);
    if (correct) {
      setScore((s) => s + BASE_POINTS + (timer ? Math.round((timeLeft / SECONDS_PER_SENTENCE) * SPEED_BONUS) : 0));
      setCorrect((c) => c + 1);
    }
    setVerdict(correct ? 'right' : 'wrong');
    // Long enough to read the rule when it was wrong.
    setTimeout(advance, correct ? 1200 : 2600);
  }, [advance, question, verdict, timeLeft, timer]);

  const place = (chunkIndex: number) => {
    if (verdict || !question) return;
    const next = [...placed, chunkIndex];
    setPlaced(next);
    // The sentence is only judged once every chunk has been used, so a learner
    // can build and rethink without being marked on a half-finished attempt.
    if (next.length === question.item.chunks.length) settle(next);
  };

  const undo = () => {
    if (verdict) return;
    setPlaced((p) => p.slice(0, -1));
  };

  useEffect(() => {
    if (!timer || verdict || finished) return;
    const id = setInterval(() => setTimeLeft((left) => Math.max(0, left - 1)), 1000);
    return () => clearInterval(id);
  }, [timer, verdict, finished, index]);

  // Running out counts as a wrong answer, so the round keeps moving.
  useEffect(() => {
    if (timeLeft > 0 || verdict || finished || !question) return;
    setVerdict('wrong');
    setTimeout(advance, 2600);
  }, [timeLeft, verdict, finished, question, advance]);

  useEffect(() => {
    // Score and count are no longer the same number.
    if (finished) onComplete(score, correct);
  }, [finished, onComplete, score, correct]);

  useEffect(() => { onProgress?.(score); }, [score, onProgress]);

  if (!question) return null;

  const built = renderArrangement(question.item, placed);

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => (endless ? setFinished(true) : onBack())}
          aria-label={t('common.back')}
          className="rounded-2xl bg-df-s2 p-2.5 text-df-tx3 transition-colors hover:bg-df-s3"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2 rounded-2xl bg-[#0E2547] px-4 py-2 text-white">
          <User size={14} />
          <span className="font-mono text-sm font-bold">{score}</span>
          <span className="opacity-40">·</span>
          {mode === 'computer' ? <Monitor size={14} /> : <User size={14} />}
          <span className="font-mono text-sm font-bold opacity-80">{opponentScore ?? 0}</span>
        </div>
        <span className="font-mono text-sm font-bold text-df-tx3">
          {index + 1}/{questions.length}
        </span>
      </div>

      {timer && (
        <div className="h-1.5 overflow-hidden rounded-full bg-df-s2">
          <motion.div
            className={cn('h-full rounded-full', timeLeft <= 6 ? 'bg-df-rose' : 'bg-df-coral')}
            animate={{ width: `${(timeLeft / SECONDS_PER_SENTENCE) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      {/* What the sentence should mean — otherwise this is a puzzle about
          tokens rather than about German. */}
      <p className="text-center text-sm font-medium text-df-tx3">{question.item.english}</p>

      {/* The sentence as built so far. */}
      <div
        className={cn(
          'min-h-[5rem] rounded-3xl border-2 border-dashed p-4 text-center transition-colors',
          verdict === 'right'
            ? 'border-df-mint bg-df-mint/10'
            : verdict === 'wrong'
              ? 'border-df-rose bg-df-rose/10'
              : 'border-df-line bg-df-s1',
        )}
      >
        {placed.length === 0 ? (
          <p className="pt-4 text-sm font-medium text-df-tx4">{t('games.satzbauPrompt')}</p>
        ) : (
          <p className="font-display text-2xl leading-snug tracking-tight text-df-tx">{built}</p>
        )}
      </div>

      {/* Remaining chunks. */}
      <div className="flex flex-wrap justify-center gap-2">
        <AnimatePresence mode="popLayout">
          {remaining.map((chunkIndex) => (
            <motion.button
              layout
              key={chunkIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={() => place(chunkIndex)}
              disabled={verdict !== null}
              className="rounded-2xl border border-df-line bg-df-s1 px-4 py-2.5 text-base font-bold text-df-tx transition-colors hover:border-df-coral disabled:opacity-40"
            >
              {question.item.chunks[chunkIndex]}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex min-h-[3.5rem] flex-col items-center gap-2">
        {verdict === null && placed.length > 0 && (
          <button
            onClick={undo}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-df-tx4 transition-colors hover:text-df-tx2"
          >
            <RotateCcw size={13} />
            {t('games.satzbauUndo')}
          </button>
        )}
        {verdict === 'wrong' && (
          <>
            <p className="text-center font-display text-lg text-df-tx">
              {renderAnswer(question.item)}
            </p>
            <p className="text-center text-xs font-medium text-df-tx4">
              {t(RULE_KEY[question.item.rule])}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
