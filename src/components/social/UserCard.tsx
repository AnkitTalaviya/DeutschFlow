import { UserRoundCheck } from 'lucide-react';

import { useFollowState } from '../../hooks/useFollowState';
import { canViewStats } from '../../lib/social/privacy';
import type { SocialUserSummary } from '../../lib/social/socialTypes';
import { FollowButton } from './FollowButton';
import { UserAvatar } from './UserListItem';

export function UserCard({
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
    <article className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <button
        type="button"
        onClick={() => onOpenProfile?.(user.uid)}
        className="flex w-full items-start gap-3 text-left"
      >
        <UserAvatar user={user} size="md" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">{user.displayName}</p>
              <p className="truncate text-xs font-medium text-[#C9A24E]">
                @{user.username || user.uid.slice(0, 8)}
              </p>
            </div>
            {followState.isMutual && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[rgba(59,122,77,0.12)] px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-[#3B7A4D] dark:bg-[rgba(59,122,77,0.20)] dark:text-[#5BAF75]">
                <UserRoundCheck size={10} />
                Friends
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            <span className="rounded-full bg-[rgba(14,37,71,0.08)] px-2.5 py-1 text-[#0E2547] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#C9A24E]">
              {user.level}
            </span>
            {statsVisible && <span>{(user.xp ?? 0).toLocaleString()} XP</span>}
            {statsVisible && <span>{user.streak ?? 0} day streak</span>}
          </div>
        </div>
      </button>

      <div className="mt-4">
        <FollowButton targetUid={user.uid} />
      </div>
    </article>
  );
}
