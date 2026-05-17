import { Loader2, UserCheck, UserPlus, Users, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useFollowState } from '../../hooks/useFollowState';
import { cn } from '../../lib/utils';
import type { FollowButtonLabel } from '../../lib/social/socialTypes';

export function FollowButton({ targetUid, compact = false }: { targetUid: string; compact?: boolean }) {
  const { t } = useTranslation();
  const followState = useFollowState(targetUid);

  function getFollowLabel({
    isFollowing,
    followsMe,
  }: {
    isFollowing: boolean;
    followsMe: boolean;
  }): FollowButtonLabel {
    if (isFollowing && followsMe) return t('social.friends') as FollowButtonLabel;
    if (isFollowing) return t('social.following') as FollowButtonLabel;
    if (followsMe) return t('social.followBack') as FollowButtonLabel;
    return t('social.follow') as FollowButtonLabel;
  }

  if (followState.isSelf) {
    return null;
  }

  const label = getFollowLabel(followState);
  const isActive = followState.isFollowing;
  const Icon = followState.pending ? Loader2 : isActive && followState.isMutual ? Users : isActive ? UserCheck : UserPlus;

  return (
    <div className="space-y-1">
      <button
        type="button"
        disabled={followState.loading || followState.pending}
        onClick={() => {
          if (followState.isFollowing) {
            void followState.unfollow();
            return;
          }

          void followState.follow();
        }}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-2xl font-black uppercase tracking-[0.16em] transition-all disabled:cursor-not-allowed disabled:opacity-60',
          compact ? 'px-3 py-2 text-[9px]' : 'px-4 py-3 text-[10px]',
          isActive
            ? 'border border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-900/60 dark:hover:bg-rose-950/30 dark:hover:text-rose-300'
            : 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 dark:shadow-none',
        )}
      >
        <Icon size={compact ? 13 : 15} className={followState.pending ? 'animate-spin' : undefined} />
        <span className="group-hover:hidden">{label}</span>
        {isActive && <X size={compact ? 12 : 14} className="hidden" />}
      </button>
      {followState.error && <p className="text-[10px] font-medium text-rose-500">{followState.error}</p>}
    </div>
  );
}
