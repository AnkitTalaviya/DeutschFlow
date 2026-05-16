import { Flame, Lock, Users } from 'lucide-react';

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
    <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <UserAvatar user={profile} size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="wrap-anywhere font-serif text-2xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">{profile.displayName}</h2>
          <p className="mt-1 text-sm font-medium text-[#C9A24E]">@{profile.username || profile.uid.slice(0, 8)}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[rgba(14,37,71,0.08)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0E2547] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#C9A24E]">
              {profile.level}
            </span>
            {statsVisible && (
              <>
                <span className="rounded-full bg-[rgba(14,37,71,0.06)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.70)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.70)]">
                  {(profile.xp ?? 0).toLocaleString()} XP
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(201,162,78,0.12)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A8842F] dark:bg-[rgba(201,162,78,0.18)] dark:text-[#C9A24E]">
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
          className="rounded-xl bg-[#FAF6EC] px-3 py-3 text-center dark:bg-[rgba(250,246,236,0.05)]"
        >
          <p className="flex items-center justify-center gap-1 font-serif text-lg font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
            {followersVisible ? followersCount : <Lock size={16} />}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Followers</p>
        </button>
        <button
          type="button"
          onClick={onFollowing}
          disabled={!followingVisible}
          className="rounded-xl bg-[#FAF6EC] px-3 py-3 text-center dark:bg-[rgba(250,246,236,0.05)]"
        >
          <p className="flex items-center justify-center gap-1 font-serif text-lg font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
            {followingVisible ? followingCount : <Lock size={16} />}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Following</p>
        </button>
        {!isSelf && (
          <div className="rounded-xl bg-[rgba(59,122,77,0.10)] px-3 py-3 text-center dark:bg-[rgba(59,122,77,0.15)]">
            <p className="inline-flex items-center justify-center gap-1 font-serif text-lg font-semibold text-[#3B7A4D] dark:text-[#5BAF75]">
              <Users size={16} />
              {mutualCount}
            </p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#3B7A4D]/70 dark:text-[#5BAF75]/70">Mutual</p>
          </div>
        )}
      </div>
    </section>
  );
}
