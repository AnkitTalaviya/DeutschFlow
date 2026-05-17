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
    <article className="rounded-[1.75rem] border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        onClick={() => onOpenProfile?.(user.uid)}
        className="flex w-full items-start gap-3 text-left"
      >
        <UserAvatar user={user} size="md" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-black text-slate-950 dark:text-white">{user.displayName}</p>
              <p className="truncate text-xs font-bold text-indigo-600 dark:text-indigo-300">
                @{user.username || user.uid.slice(0, 8)}
              </p>
            </div>
            {followState.isMutual && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300">
                <UserRoundCheck size={10} />
                {t('social.friends')}
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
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
