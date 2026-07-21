import { UserRoundCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const followState = useFollowState(user.uid);
  const statsVisible = canViewStats(user, currentUid === user.uid);

  return (
    <article className="rounded-[1.75rem] border border-df-line p-4 shadow-sm bg-df-s1">
      <button
        type="button"
        onClick={() => onOpenProfile?.(user.uid)}
        className="flex w-full items-start gap-3 text-left"
      >
        <UserAvatar user={user} size="md" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-black text-df-tx">{user.displayName}</p>
              <p className="truncate text-xs font-bold text-df-coral">
                @{user.username || user.uid.slice(0, 8)}
              </p>
            </div>
            {followState.isMutual && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-df-mint/10 px-2 py-1 text-[9px] font-black uppercase tracking-widest text-df-mint dark:text-df-mint">
                <UserRoundCheck size={10} />
                {t('social.friends')}
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-widest text-df-tx4">
            <span className="rounded-full bg-df-coral/10 px-2.5 py-1 text-df-coral dark:text-df-coral">
              {user.level}
            </span>
            {statsVisible && <span>{(user.xp ?? 0).toLocaleString()} {t('common.xp')}</span>}
            {statsVisible && <span>{t('profile.dayStreak', { count: user.streak ?? 0 })}</span>}
          </div>
        </div>
      </button>

      <div className="mt-4">
        <FollowButton targetUid={user.uid} />
      </div>
    </article>
  );
}
