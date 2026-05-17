import { Flame, Lock, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useAuth } from '../../hooks/useAuth';
import { canViewFollowersList, canViewFollowingList, canViewStats } from '../../lib/social/privacy';
import type { SocialUserSummary } from '../../lib/social/socialTypes';
import { FollowButton } from './FollowButton';
import { UserAvatar } from './UserListItem';

export function UserProfileCard({
  profile,
  onFollowers,
  onFollowing,
}: {
  profile: SocialUserSummary;
  onFollowers: () => void;
  onFollowing: () => void;
}) {
  const { t } = useTranslation();
  const { user, profile: currentProfile } = useAuth();
  const isSelf = user?.uid === profile.uid;
  const statsVisible = canViewStats(profile, isSelf);
  const followersVisible = isSelf || canViewFollowersList(profile);
  const followingVisible = isSelf || canViewFollowingList(profile);
  const followersCount = profile.followersCount ?? profile.followers?.length ?? 0;
  const followingCount = profile.followingCount ?? profile.following?.length ?? 0;
  const currentFollowing = new Set(currentProfile?.following ?? []);
  const mutualCount = (profile.followers ?? []).filter((uid) => currentFollowing.has(uid)).length;

  return (
    <section className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <UserAvatar user={profile} size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="wrap-anywhere text-2xl font-black tracking-tight text-slate-950 dark:text-white">{profile.displayName}</h2>
          <p className="mt-1 text-sm font-bold text-indigo-600 dark:text-indigo-300">@{profile.username || profile.uid.slice(0, 8)}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
              {profile.level}
            </span>
            {statsVisible && (
              <>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {(profile.xp ?? 0).toLocaleString()} {t('common.xp')}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
                  <Flame size={11} fill="currentColor" />
                  {profile.streak ?? 0}
                </span>
              </>
            )}
          </div>
        </div>
        {!isSelf && <FollowButton targetUid={profile.uid} />}
      </div>

      <div className={`mt-5 grid gap-2 ${isSelf ? 'grid-cols-2' : 'grid-cols-3'}`}>
        <button
          type="button"
          onClick={onFollowers}
          disabled={!followersVisible}
          className="rounded-2xl bg-slate-50 px-3 py-3 text-center dark:bg-slate-800"
        >
          <p className="flex items-center justify-center gap-1 text-lg font-black text-slate-950 dark:text-white">
            {followersVisible ? followersCount : <Lock size={16} />}
          </p>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('social.followers')}</p>
        </button>
        <button
          type="button"
          onClick={onFollowing}
          disabled={!followingVisible}
          className="rounded-2xl bg-slate-50 px-3 py-3 text-center dark:bg-slate-800"
        >
          <p className="flex items-center justify-center gap-1 text-lg font-black text-slate-950 dark:text-white">
            {followingVisible ? followingCount : <Lock size={16} />}
          </p>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('social.following')}</p>
        </button>
        {!isSelf && (
          <div className="rounded-2xl bg-emerald-50 px-3 py-3 text-center dark:bg-emerald-950/20">
            <p className="inline-flex items-center justify-center gap-1 text-lg font-black text-emerald-700 dark:text-emerald-300">
              <Users size={16} />
              {mutualCount}
            </p>
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600/70 dark:text-emerald-300/70">{t('social.mutual')}</p>
          </div>
        )}
      </div>
    </section>
  );
}
