import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Loader2, Swords, UserX } from 'lucide-react';

import { useAuth } from '../../hooks/useAuth';
import { useFollowingList } from '../../hooks/useFollowingList';
import { sendGameChallenge } from '../../lib/games/challengeService';
import type { GameDifficulty, GameType } from '../../lib/games/gameTypes';
import { cn } from '../../lib/utils';
import { UserAvatar } from '../social/UserListItem';

interface ChallengeFriendPickerProps {
  score: number;
  gameType: GameType;
  seed: number;
  difficulty: GameDifficulty;
}

export function ChallengeFriendPicker({ score, gameType, seed, difficulty }: ChallengeFriendPickerProps) {
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const { users, loading } = useFollowingList(user?.uid);
  const [sent, setSent] = useState<Set<string>>(new Set());
  const [sending, setSending] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  const handleChallenge = async (challengeeId: string) => {
    if (!user || !profile) return;
    setSending((s) => new Set(s).add(challengeeId));
    setError(null);
    try {
      await sendGameChallenge({
        challenger: { uid: user.uid, displayName: profile.displayName ?? user.uid, photoURL: profile.photoURL ?? '' },
        challengeeId,
        gameType,
        difficulty,
        seed,
        challengerScore: score,
      });
      setSent((s) => new Set(s).add(challengeeId));
    } catch (err: unknown) {
      const detail = err instanceof Error ? err.message : JSON.stringify(err);
      console.error('[ChallengeFriendPicker] challenge failed:', detail);
      setError(`${t('games.challengeSendFailed')} (${detail})`);
    } finally {
      setSending((prev) => { const n = new Set(prev); n.delete(challengeeId); return n; });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-6">
        <Loader2 size={22} className="animate-spin text-slate-400" />
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 p-6 text-center">
        <UserX size={28} className="mx-auto mb-2 text-slate-300 dark:text-slate-600" />
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{t('games.noFriendsToChallenge')}</p>
        <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{t('games.followToChallenge')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {error && <p className="text-xs font-bold text-rose-500 text-center">{error}</p>}
      {users.map((friend) => {
        const isSent = sent.has(friend.uid);
        const isSending = sending.has(friend.uid);
        return (
          <div
            key={friend.uid}
            className="flex items-center gap-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 px-4 py-3"
          >
            <UserAvatar user={friend} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-black text-slate-800 dark:text-white">{friend.displayName}</p>
              {friend.username && (
                <p className="text-xs text-slate-400">@{friend.username}</p>
              )}
            </div>
            <button
              type="button"
              disabled={isSent || isSending}
              onClick={() => void handleChallenge(friend.uid)}
              className={cn(
                'flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-black transition-all active:scale-95',
                isSent
                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400'
                  : 'bg-[#0E2547] text-white hover:bg-[#1a3a6b]',
              )}
            >
              {isSending ? (
                <Loader2 size={12} className="animate-spin" />
              ) : isSent ? (
                <><Check size={12} /> {t('games.sent')}</>
              ) : (
                <><Swords size={12} /> {t('games.challenge')}</>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
