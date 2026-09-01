import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Gamepad2, Pencil, Plus, Link2, Puzzle, TrendingUp, Scale, Search, Shuffle, Swords, Target, TextCursorInput, X } from 'lucide-react';

import type { GameChallengeDoc } from '../../lib/social/socialTypes';
import type { GameDifficulty, GameType } from '../../lib/games/gameTypes';
import { GAME_CHALLENGE_ACCEPT_KEY, type AcceptedChallengeIntent } from '../../lib/games/gameTypes';
import { UserAvatar } from '../social/UserListItem';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import { GAME_LABEL_KEY } from '../../lib/games/gameCatalog';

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

interface PendingChallengeModalProps {
  challenges: GameChallengeDoc[];
  onAccept: () => void; // navigate to games
  onDismiss: (challengeId: string) => void;
}

export function PendingChallengeModal({ challenges, onAccept, onDismiss }: PendingChallengeModalProps) {
  const { t } = useTranslation();
  const challenge = challenges[0];

  // Escape dismisses the challenge on top, as it does every other overlay.
  // Declared before the early return so the hook order stays stable.
  useEffect(() => {
    if (!challenge) return;
    return modalRegistry.push(() => { onDismiss(challenge.id); return true; });
  }, [challenge, onDismiss]);

  if (!challenge) return null;

  const Icon = GAME_ICONS[challenge.gameType as GameType] ?? Gamepad2;
  const labelKey = GAME_LABEL_KEY[challenge.gameType as GameType];
  const gameLabel = labelKey ? t(labelKey) : challenge.gameType;
  const remaining = challenges.length - 1;

  const handleAccept = () => {
    const intent: AcceptedChallengeIntent = {
      challengeId: challenge.id,
      challengerId: challenge.challengerId,
      gameType: challenge.gameType as GameType,
      seed: challenge.seed,
      difficulty: challenge.difficulty as GameDifficulty,
      challengerScore: challenge.challengerScore,
      challengerName: challenge.challengerName,
    };
    window.sessionStorage.setItem(GAME_CHALLENGE_ACCEPT_KEY, JSON.stringify(intent));
    onDismiss(challenge.id);
    onAccept();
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
        <div className="relative bg-gradient-to-br from-[#0E2547] to-[#1a3a6b] px-6 pt-6 pb-8 text-center">
          <button
            type="button"
            onClick={() => onDismiss(challenge.id)}
            className="absolute right-4 top-4 rounded-xl bg-white/10 p-2 text-white/60 hover:bg-white/20 transition-colors"
          >
            <X size={16} />
          </button>

          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Icon size={28} className="text-white" />
          </div>

          <p className="text-xs font-black uppercase tracking-[0.3em] text-white/50 mb-1">
            {t('games.challengeReceived')}
          </p>
          <p className="text-xl font-black text-white leading-tight">
            {t('games.challengedYouTo', { name: challenge.challengerName, game: gameLabel })}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-white/10 px-5 py-2.5">
            <span className="text-sm text-white/60 font-bold">{t('games.theirScore')}</span>
            <span className="text-2xl font-black text-white">{challenge.challengerScore}</span>
            <span className="text-sm text-white/60 font-bold">{t('games.points')}</span>
          </div>
        </div>

        {/* Challenger info + actions */}
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 dark:bg-slate-800 px-4 py-3">
            <UserAvatar
              user={{ uid: challenge.challengerId, displayName: challenge.challengerName, photoURL: challenge.challengerPhotoURL }}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-slate-800 dark:text-white truncate">{challenge.challengerName}</p>
              <p className="text-xs text-slate-400">{t('games.sentYouAChallenge')}</p>
            </div>
          </div>

          {remaining > 0 && (
            <p className="text-center text-xs font-bold text-slate-400 dark:text-slate-500">
              {t('games.moreChallengePending', { count: remaining })}
            </p>
          )}

          <button
            type="button"
            onClick={handleAccept}
            className="w-full rounded-2xl bg-[#0E2547] py-4 text-sm font-black text-white transition-all active:scale-[0.98] hover:bg-[#1a3a6b]"
          >
            {t('games.acceptAndPlay')}
          </button>
          <button
            type="button"
            onClick={() => onDismiss(challenge.id)}
            className="w-full rounded-2xl py-3 text-sm font-black text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            {t('games.later')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
