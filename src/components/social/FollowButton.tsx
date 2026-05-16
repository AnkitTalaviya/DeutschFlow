import { Loader2, UserCheck, UserPlus, Users, X } from 'lucide-react';

import { useFollowState } from '../../hooks/useFollowState';
import { cn } from '../../lib/utils';
import type { FollowButtonLabel } from '../../lib/social/socialTypes';

function getFollowLabel({
  isFollowing,
  followsMe,
}: {
  isFollowing: boolean;
  followsMe: boolean;
}): FollowButtonLabel {
  if (isFollowing && followsMe) return 'Friends';
  if (isFollowing) return 'Following';
  if (followsMe) return 'Follow Back';
  return 'Follow';
}

export function FollowButton({ targetUid, compact = false }: { targetUid: string; compact?: boolean }) {
  const followState = useFollowState(targetUid);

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
          'inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase tracking-[0.16em] transition-all disabled:cursor-not-allowed disabled:opacity-60',
          compact ? 'px-3 py-2 text-[9px]' : 'px-4 py-3 text-[10px]',
          isActive
            ? 'border border-[rgba(14,37,71,0.15)] bg-white text-[rgba(14,37,71,0.70)] hover:border-[rgba(179,35,42,0.30)] hover:bg-[rgba(179,35,42,0.08)] hover:text-[#B3232A] dark:border-[rgba(250,246,236,0.15)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.70)] dark:hover:border-[rgba(179,35,42,0.40)] dark:hover:bg-[rgba(179,35,42,0.15)] dark:hover:text-[#E05A62]'
            : 'bg-[#0E2547] text-[#FAF6EC] hover:opacity-90 dark:bg-[#C9A24E] dark:text-[#0E2547]',
        )}
      >
        <Icon size={compact ? 13 : 15} className={followState.pending ? 'animate-spin' : undefined} />
        <span className="group-hover:hidden">{label}</span>
        {isActive && <X size={compact ? 12 : 14} className="hidden" />}
      </button>
      {followState.error && <p className="text-[10px] font-medium text-[#B3232A]">{followState.error}</p>}
    </div>
  );
}
