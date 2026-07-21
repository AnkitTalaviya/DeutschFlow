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
    <section className="rounded-[2rem] border border-df-line p-5 shadow-sm bg-df-s1">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <UserAvatar user={profile} size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="wrap-anywhere text-2xl font-black tracking-tight text-df-tx">{profile.displayName}</h2>
          <p className="mt-1 text-sm font-bold text-df-coral">@{profile.username || profile.uid.slice(0, 8)}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-df-coral/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-df-coral dark:text-df-coral">
              {profile.level}
            </span>
            {statsVisible && (
              <>
                <span className="rounded-full bg-df-s2 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-df-tx2">
                  {(profile.xp ?? 0).toLocaleString()} {t('common.xp')}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-df-amber/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-df-amber dark:text-df-amber">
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
          className="rounded-2xl bg-df-s2 px-3 py-3 text-center"
        >
          <p className="flex items-center justify-center gap-1 text-lg font-black text-df-tx">
            {followersVisible ? followersCount : <Lock size={16} />}
          </p>
          <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">{t('social.followers')}</p>
        </button>
        <button
          type="button"
          onClick={onFollowing}
          disabled={!followingVisible}
          className="rounded-2xl bg-df-s2 px-3 py-3 text-center"
        >
          <p className="flex items-center justify-center gap-1 text-lg font-black text-df-tx">
            {followingVisible ? followingCount : <Lock size={16} />}
          </p>
          <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">{t('social.following')}</p>
        </button>
        {!isSelf && (
          <div className="rounded-2xl bg-df-mint/10 px-3 py-3 text-center">
            <p className="inline-flex items-center justify-center gap-1 text-lg font-black text-df-mint">
              <Users size={16} />
              {mutualCount}
            </p>
            <p className="text-[10px] font-black uppercase tracking-widest text-df-mint/70 dark:text-df-mint/70">{t('social.mutual')}</p>
          </div>
        )}
      </div>
    </section>
  );
}
