/**
 * The shared shape behind Artikel-Duell and Plural-Meister: a prompt, a few
 * options, a clock, and an opponent's score climbing beside yours.
 *
 * Both games differ only in what they ask, so they share this rather than
 * being two near-copies of WordDuel. Anything genuinely per-game — how many
 * options, how long you get, how an option is tinted — comes in as props.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Monitor, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

export interface ChoiceQuestion {
  /**
   * The German being asked about.
   *
   * Still required when `promptVisual` is set: it is what a screen reader is
   * given, since an SVG line carries nothing for anyone who cannot see it.
   */
  prompt: string;
  /**
   * Drawn in place of the prompt text — a chart line, a diagram.
   *
   * Optional and additive: every question without one renders exactly as
   * before.
   */
  promptVisual?: ReactNode;
  /** The gloss, shown small — a learner should not have to guess the meaning too. */
  hint?: string;
  options: string[];
  answer: string;
  /**
   * A line shown only after answering — the rule the question was about.
   *
   * Separate from `hint` because `hint` is visible while choosing: putting
   * "warten auf + Akkusativ" there would print the answer above the options.
   */
  note?: string;
}

interface ChoiceGameProps {
  questions: ChoiceQuestion[];
  mode: GameMode;
  difficulty: GameDifficulty;
  secondsPerQuestion: number;
  /**
   * false removes the countdown entirely — no bar, no auto-advance, and no
   * speed bonus, since there is no speed to reward.
   *
   * Without this the clock is the game's only pressure, and pressure is
   * exactly what a learner meeting a structure for the first time does not
   * need. Answering slowly and correctly is the point of a practice round.
   */
  timer?: boolean;
  /**
   * An unlimited round has no last question, so leaving is how it ends.
   * Back banks the score instead of throwing the round away.
   */
  endless?: boolean;
  opponentName?: string;
  opponentScore?: number;
  /** Tints the option chips — the gender game uses the der/die/das colours. */
  optionColor?: (option: string) => string | undefined;
  onComplete: (score: number, correctAnswers?: number) => void;
  /** Score so far, so a live opponent can watch it climb. */
  onProgress?: (scoreSoFar: number) => void;
  onBack: () => void;
}

/**
 * Per correct answer, on the scale the rest of the app assumes.
 *
 * This used to award 1. The XP tiers pay `game_good_score` at 150 and
 * `game_great_score` at 300 (src/lib/progress/xpEngine.ts), so a flawless
 * 12/12 Artikel-Duell scored 12 and earned the 5 XP floor — as did every
 * Plural-Meister round ever played. The backend's plausibility cap is already
 * written for this scale too: score <= wordCount * 300.
 */
const BASE_POINTS = 100;
const SPEED_BONUS = 50;

/** How fast and how well the computer plays. Same curve as WordDuel. */
function cpuDelay(difficulty: GameDifficulty): number {
  if (difficulty === 'easy') return 4000 + Math.random() * 4000;
  if (difficulty === 'medium') return 2500 + Math.random() * 3500;
  return 1200 + Math.random() * 2200;
}

function cpuAccuracy(difficulty: GameDifficulty): number {
  return difficulty === 'easy' ? 0.6 : difficulty === 'medium' ? 0.8 : 0.94;
}

export function ChoiceGame({
  questions,
  mode,
  difficulty,
  secondsPerQuestion,
  timer = true,
  endless = false,
  opponentName,
  opponentScore,
  optionColor,
  onComplete,
  onProgress,
  onBack,
}: ChoiceGameProps) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [cpuScore, setCpuScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(secondsPerQuestion);
  const [finished, setFinished] = useState(false);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cpuRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const question = questions[index];
  const answered = picked !== null;

  const advance = useCallback(() => {
    setPicked(null);
    setTimeLeft(secondsPerQuestion);
    setIndex((i) => {
      if (i + 1 >= questions.length) {
        setFinished(true);
        return i;
      }
      return i + 1;
    });
  }, [questions.length, secondsPerQuestion]);

  const choose = useCallback((option: string | null) => {
    if (picked !== null) return;
    setPicked(option ?? '');
    if (option === question?.answer) {
      // Answering quickly is worth something, as it is in Word-Duel — the
      // clock is the only thing separating a confident answer from a lucky one.
      setScore((s) => s + BASE_POINTS + (timer ? Math.round((timeLeft / secondsPerQuestion) * SPEED_BONUS) : 0));
      setCorrect((c) => c + 1);
    }
    // Long enough to read the correction, short enough not to stall a race.
    setTimeout(advance, 1100);
  }, [advance, picked, question, timeLeft, secondsPerQuestion, timer]);

  // Countdown. Running out is an answer — a wrong one — so the round keeps moving.
  useEffect(() => {
    if (!timer || answered || finished) return;
    tickRef.current = setInterval(() => {
      setTimeLeft((left) => {
        if (left <= 1) {
          if (tickRef.current) clearInterval(tickRef.current);
          choose(null);
          return 0;
        }
        return left - 1;
      });
    }, 1000);
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, [timer, answered, finished, choose]);

  // The computer answers on its own clock, so the score beside you moves.
  useEffect(() => {
    if (mode !== 'computer' || answered || finished) return;
    cpuRef.current = setTimeout(() => {
      // Must move on the same scale, or the opponent's number beside yours is
      // nonsense the moment either of them is read.
      if (Math.random() < cpuAccuracy(difficulty)) {
        setCpuScore((s) => s + BASE_POINTS + (timer ? Math.round(Math.random() * SPEED_BONUS) : 0));
      }
    }, cpuDelay(difficulty));
    return () => { if (cpuRef.current) clearTimeout(cpuRef.current); };
  }, [index, mode, difficulty, answered, finished]);

  useEffect(() => {
    // Two different numbers now that a point is not one answer: the score is
    // what was earned, `correct` is how many were right.
    if (finished) onComplete(score, correct);
  }, [finished, onComplete, score]);

  useEffect(() => { onProgress?.(score); }, [score, onProgress]);

  if (!question) return null;

  const rivalScore = mode === 'computer' ? cpuScore : opponentScore ?? 0;

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => (endless ? setFinished(true) : onBack())}
          aria-label={endless ? t('games.finishRound') : t('common.back')}
          className={cn(
            'rounded-2xl p-2.5 transition-colors',
            endless
              ? 'bg-df-coral px-4 text-sm font-bold text-white hover:brightness-110'
              : 'bg-df-s2 text-df-tx3 hover:bg-df-s3',
          )}
        >
          {endless ? t('games.finishRound') : <ArrowLeft size={18} />}
        </button>
        <div className="flex items-center gap-2 rounded-2xl bg-[#0E2547] px-4 py-2 text-white">
          <User size={14} />
          <span className="font-mono text-sm font-bold">{score}</span>
          <span className="opacity-40">·</span>
          {mode === 'computer' ? <Monitor size={14} /> : <User size={14} />}
          <span className="font-mono text-sm font-bold opacity-80">{rivalScore}</span>
        </div>
        <span className="font-mono text-sm font-bold text-df-tx3">
          {index + 1}/{questions.length}
        </span>
      </div>

      {timer && (
        <div className="h-1.5 overflow-hidden rounded-full bg-df-s2">
          <motion.div
            className={cn('h-full rounded-full', timeLeft <= 3 ? 'bg-df-rose' : 'bg-df-coral')}
            animate={{ width: `${(timeLeft / secondsPerQuestion) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="rounded-3xl bg-gradient-to-br from-[#0E2547] to-[#1a3a6b] p-8 text-center shadow-lg"
        >
          {/*
            Sized to the prompt. This started at a fixed text-4xl, which is
            right for "der Tisch" and far too large once a game began passing
            whole sentences — the gapped-sentence games would have overflowed
            the card on a phone.
          */}
          {question.promptVisual ? (
            <div aria-label={question.prompt}>{question.promptVisual}</div>
          ) : (
            <p
              className={cn(
                'font-display leading-tight tracking-tight text-white',
                question.prompt.length > 60 ? 'text-xl'
                  : question.prompt.length > 30 ? 'text-2xl'
                  : 'text-4xl',
              )}
            >
              {question.prompt}
            </p>
          )}
          {question.hint && (
            <p className="mt-2 text-sm font-medium text-white/60">{question.hint}</p>
          )}
        </motion.div>
      </AnimatePresence>

      <div className={cn('grid gap-2.5', question.options.length > 3 ? 'grid-cols-2' : 'grid-cols-3')}>
        {question.options.map((option) => {
          const isAnswer = option === question.answer;
          const isPicked = option === picked;
          const tint = optionColor?.(option);
          return (
            <button
              key={option}
              onClick={() => choose(option)}
              disabled={answered}
              style={!answered && tint ? { color: tint, borderColor: `${tint}55` } : undefined}
              className={cn(
                'rounded-2xl border px-3 py-4 text-lg font-bold transition-all',
                answered
                  ? isAnswer
                    ? 'border-df-mint bg-df-mint/15 text-df-mint'
                    : isPicked
                      ? 'border-df-rose bg-df-rose/15 text-df-rose'
                      : 'border-df-line bg-df-s1 text-df-tx4 opacity-50'
                  : 'border-df-line bg-df-s1 text-df-tx hover:border-df-coral active:scale-[0.97]',
              )}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* The point of a round is learning which one it was, not the score. */}
      <div className="min-h-[1.5rem] space-y-1 text-center">
        {answered && picked !== question.answer && (
          <p className="text-sm font-bold text-df-tx3">
            {t('games.correctWas', { answer: question.answer })}
          </p>
        )}
        {/* Shown whether the answer was right or wrong: getting a preposition
            right without knowing its case is half the pair. */}
        {answered && question.note && (
          <p className="font-mono text-xs font-bold text-df-tx4">{question.note}</p>
        )}
      </div>
    </div>
  );
}
