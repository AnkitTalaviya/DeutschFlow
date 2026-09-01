import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Gamepad2, Pencil, Plus, Link2, Puzzle, TrendingUp, Scale, Search, Shuffle, Swords, Target, TextCursorInput, Trophy, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { sendGameReaction } from '../../lib/games/challengeService';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import { GAME_LABEL_KEY } from '../../lib/games/gameCatalog';
import type { GameType } from '../../lib/games/gameTypes';

export interface ChallengeResultData {
  gameType: string;
  challengerScore: number;
  challengeeScore: number;
  challengeeName: string;
  challengeeId: string;
  challengerWon: boolean;
  tied: boolean;
}

const GAME_ICONS: Record<GameType, React.ComponentType<{ size: number; className?: string }>> = {
  'word-duel':      Swords,
  'spelling-bee':   Pencil,
  'word-scramble':  Shuffle,
  'artikel-duell':  Target,
  'plural-meister': Plus,
  'wortsuche':      Search,
  'satzbau':        Puzzle,
  'praepositionsjagd': Link2,
  'satzluecke':     TextCursorInput,
  'sortierduell':   Scale,
  'paarjagd':       Link2,
  'trendpfeil':     TrendingUp,
};
// Labels come from the catalogue, which is the one place a game is described.
// This used to be a local map of the original three games, so the four added
// later showed their raw slug — 'artikel-duell' — to the person being
// challenged.

export function ChallengeResultModal({
  result,
  onClose,
  currentUser,
}: {
  result: ChallengeResultData;
  onClose: () => void;
  currentUser?: { uid: string; displayName: string; photoURL: string };
}) {
  const { t } = useTranslation();
  const [reactionSent, setReactionSent] = useState(false);
  const [sending, setSending] = useState(false);

  // Escape dismisses it, as it does every other overlay.
  useEffect(() => modalRegistry.push(() => { onClose(); return true; }), [onClose]);

  const Icon = GAME_ICONS[result.gameType as GameType] ?? Gamepad2;
  const labelKey = GAME_LABEL_KEY[result.gameType as GameType];
  const gameLabel = labelKey ? t(labelKey) : result.gameType;

  const emoji = result.tied ? '🤝' : result.challengerWon ? '🏆' : '😬';
  const headline = result.tied ? "It's a draw!" : result.challengerWon ? 'You won!' : 'You lost!';
  const subline = result.tied
    ? `Both scored ${result.challengerScore}`
    : result.challengerWon
    ? `${result.challengeeName} couldn't beat your score`
    : `${result.challengeeName} beat your score`;

  const headerBg = result.challengerWon
    ? 'from-amber-500 to-yellow-400'
    : result.tied
    ? 'from-slate-600 to-slate-500'
    : 'from-[#0E2547] to-[#1a3a6b]';

  const resultColor = result.challengerWon
    ? 'text-amber-600 dark:text-amber-400'
    : result.tied
    ? 'text-slate-500 dark:text-slate-400'
    : 'text-rose-500 dark:text-rose-400';

  const reactionType = result.tied ? 'highfive' : result.challengerWon ? 'boo' : 'congrats';
  const reactionLabel = result.tied
    ? 'Send a High Five! 🤝'
    : result.challengerWon
    ? 'Send a Boo! 👎'
    : 'Send Congratulations! 🎉';
  const reactionBg = result.challengerWon
    ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
    : result.tied
    ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
    : 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50';

  const handleReaction = async () => {
    if (!currentUser || !result.challengeeId || reactionSent || sending) return;
    setSending(true);
    try {
      await sendGameReaction({ from: currentUser, toUid: result.challengeeId, type: reactionType });
      setReactionSent(true);
    } catch {
      // best-effort
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center">
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        className="w-full max-w-sm overflow-hidden rounded-[2rem] bg-white shadow-2xl dark:bg-slate-900"
      >
        {/* Gradient header */}
        <div className={cn('relative bg-gradient-to-br px-6 pt-6 pb-8 text-center', headerBg)}>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-xl bg-white/10 p-2 text-white/60 hover:bg-white/20 transition-colors"
          >
            <X size={16} />
          </button>

          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Icon size={28} className="text-white" />
          </div>

          <p className="text-xs font-black uppercase tracking-[0.3em] text-white/60 mb-1">
            {gameLabel} · Result
          </p>
          <p className="text-5xl mb-1">{emoji}</p>
          <p className="text-2xl font-black text-white leading-tight">{headline}</p>
          <p className="mt-1 text-sm text-white/70 font-semibold">{subline}</p>
        </div>

        {/* Score comparison */}
        <div className="p-5 space-y-3">
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 text-left">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">You</p>
                <p className={cn('text-4xl font-black', result.challengerWon ? 'text-amber-500' : result.tied ? 'text-slate-600 dark:text-slate-300' : 'text-slate-700 dark:text-slate-200')}>
                  {result.challengerScore}
                </p>
              </div>

              <div className="flex flex-col items-center gap-1">
                <p className="text-xs font-black text-slate-300 dark:text-slate-600">VS</p>
                {result.challengerWon ? (
                  <Trophy size={20} className="text-amber-500" />
                ) : result.tied ? (
                  <span className="text-lg">🤝</span>
                ) : (
                  <span className="text-lg">😬</span>
                )}
              </div>

              <div className="flex-1 text-right">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1 truncate">
                  {result.challengeeName}
                </p>
                <p className={cn('text-4xl font-black', !result.challengerWon && !result.tied ? 'text-emerald-500' : result.tied ? 'text-slate-600 dark:text-slate-300' : 'text-slate-700 dark:text-slate-200')}>
                  {result.challengeeScore}
                </p>
              </div>
            </div>

            <p className={cn('mt-3 text-center text-sm font-black', resultColor)}>
              {headline}
            </p>
          </div>

          {/* Reaction button */}
          {currentUser && result.challengeeId && (
            <button
              type="button"
              onClick={() => void handleReaction()}
              disabled={reactionSent || sending}
              className={cn(
                'w-full rounded-2xl py-3.5 text-sm font-black transition-all active:scale-[0.98]',
                reactionSent || sending
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default'
                  : reactionBg,
              )}
            >
              {reactionSent ? 'Sent! ✓' : sending ? 'Sending…' : reactionLabel}
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-[#0E2547] py-4 text-sm font-black text-white transition-all active:scale-[0.98] hover:bg-[#1a3a6b]"
          >
            Got it
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function parseChallengeResultFromMeta(
  meta: string | undefined,
  actorDisplayName: string,
  actorUid = '',
): ChallengeResultData | null {
  if (!meta) return null;
  try {
    const m = JSON.parse(meta) as {
      gameType?: string;
      challengerScore?: number;
      challengeeScore?: number;
      won?: boolean;
    };
    const challengerScore = m.challengerScore ?? 0;
    const challengeeScore = m.challengeeScore ?? 0;
    const tied = challengerScore === challengeeScore;
    return {
      gameType: m.gameType ?? 'word-duel',
      challengerScore,
      challengeeScore,
      challengeeName: actorDisplayName,
      challengeeId: actorUid,
      challengerWon: !tied && m.won === false,
      tied,
    };
  } catch { return null; }
}
