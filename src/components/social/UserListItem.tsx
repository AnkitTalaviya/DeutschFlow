import { Flame, Star, UserRoundCheck } from 'lucide-react';

import { useFollowState } from '../../hooks/useFollowState';
import { canViewStats } from '../../lib/social/privacy';
import type { SocialUserSummary } from '../../lib/social/socialTypes';
import { cn } from '../../lib/utils';
import { FollowButton } from './FollowButton';

export function UserAvatar({ user, size = 'md' }: { user: Pick<SocialUserSummary, 'uid' | 'displayName' | 'photoURL'>; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'h-10 w-10 rounded-xl',
    md: 'h-12 w-12 rounded-xl',
    lg: 'h-20 w-20 rounded-2xl',
  };

  return (
    <img
      src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`}
      alt={user.displayName}
      className={cn(sizes[size], 'shrink-0 object-cover bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]')}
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
  const followState = useFollowState(user.uid);
  const statsVisible = canViewStats(user, currentUid === user.uid);

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-3 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <button
        type="button"
        onClick={() => onOpenProfile?.(user.uid)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <UserAvatar user={user} />
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-2">
            <p className="truncate text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">{user.displayName}</p>
            {followState.isMutual && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[rgba(59,122,77,0.12)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#3B7A4D] dark:bg-[rgba(59,122,77,0.20)] dark:text-[#5BAF75]">
                <UserRoundCheck size={10} />
                Mutual
              </span>
            )}
            {!followState.isFollowing && followState.followsMe && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[rgba(201,162,78,0.15)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#A8842F] dark:bg-[rgba(201,162,78,0.20)] dark:text-[#C9A24E]">
                <Star size={10} />
                Follows you
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-xs font-medium text-[#C9A24E]">
            @{user.username || user.uid.slice(0, 8)}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            <span className="text-[#0E2547] dark:text-[#C9A24E]">{user.level}</span>
            {statsVisible && (
              <>
                <span>{(user.xp ?? 0).toLocaleString()} XP</span>
                <span className="inline-flex items-center gap-1 text-amber-500 dark:text-amber-300">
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
