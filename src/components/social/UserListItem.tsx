import { Flame, Star, UserRoundCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useFollowState } from '../../hooks/useFollowState';
import { canViewStats } from '../../lib/social/privacy';
import type { SocialUserSummary } from '../../lib/social/socialTypes';
import { cn } from '../../lib/utils';
import { FollowButton } from './FollowButton';

export function UserAvatar({ user, size = 'md' }: { user: Pick<SocialUserSummary, 'uid' | 'displayName' | 'photoURL'>; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'h-10 w-10 rounded-2xl',
    md: 'h-12 w-12 rounded-2xl',
    lg: 'h-20 w-20 rounded-[1.75rem]',
  };

  return (
    <img
      src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`}
      alt={user.displayName}
      className={cn(sizes[size], 'shrink-0 object-cover bg-slate-100 dark:bg-slate-800')}
    />
  );
}

export function UserListItem({
  user,
  currentUid,
  onOpenProfile,
}: {
  user: SocialUserSummary;
  currentUid?: string;
  onOpenProfile?: (uid: string) => void;
}) {
  const { t } = useTranslation();
  const followState = useFollowState(user.uid);
  const statsVisible = canViewStats(user, currentUid === user.uid);

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        onClick={() => onOpenProfile?.(user.uid)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <UserAvatar user={user} />
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-2">
            <p className="truncate text-sm font-black text-slate-900 dark:text-white">{user.displayName}</p>
            {followState.isMutual && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300">
                <UserRoundCheck size={10} />
                {t('social.mutual')}
              </span>
            )}
            {!followState.isFollowing && followState.followsMe && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-amber-600 dark:bg-amber-950/30 dark:text-amber-300">
                <Star size={10} />
                {t('social.followsYou')}
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-xs font-bold text-indigo-600 dark:text-indigo-300">
            @{user.username || user.uid.slice(0, 8)}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            <span className="text-indigo-600 dark:text-indigo-300">{user.level}</span>
            {statsVisible && (
              <>
                <span>{(user.xp ?? 0).toLocaleString()} {t('common.xp')}</span>
                <span className="inline-flex items-center gap-1 text-orange-500">
                  <Flame size={11} fill="currentColor" />
                  {user.streak ?? 0}
                </span>
              </>
            )}
          </div>
        </div>
      </button>

      <FollowButton targetUid={user.uid} compact />
    </div>
  );
}
