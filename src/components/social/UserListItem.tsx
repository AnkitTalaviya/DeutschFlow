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
      className={cn(sizes[size], 'shrink-0 object-cover bg-df-s2')}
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
    <div className="flex items-center gap-3 rounded-2xl border border-df-line p-3 shadow-sm bg-df-s1">
      <button
        type="button"
        onClick={() => onOpenProfile?.(user.uid)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <UserAvatar user={user} />
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-2">
            <p className="truncate text-sm font-black text-df-tx">{user.displayName}</p>
            {followState.isMutual && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-df-mint/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-df-mint dark:text-df-mint">
                <UserRoundCheck size={10} />
                {t('social.mutual')}
              </span>
            )}
            {!followState.isFollowing && followState.followsMe && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-df-amber/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-df-amber dark:text-df-amber">
                <Star size={10} />
                {t('social.followsYou')}
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-xs font-bold text-df-coral">
            @{user.username || user.uid.slice(0, 8)}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-df-tx4">
            <span className="text-df-coral">{user.level}</span>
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
