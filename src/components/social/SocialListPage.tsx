import { ArrowLeft, Users } from 'lucide-react';

import { useFollowersList } from '../../hooks/useFollowersList';
import { useFollowingList } from '../../hooks/useFollowingList';
import { canViewFollowersList, canViewFollowingList } from '../../lib/social/privacy';
import type { SocialListType, SocialUserSummary } from '../../lib/social/socialTypes';
import { UserListItem } from './UserListItem';

export function SocialListPage({
  profile,
  type,
  currentUid,
  onBack,
  onOpenProfile,
}: {
  profile: SocialUserSummary;
  type: SocialListType;
  currentUid?: string;
  onBack: () => void;
  onOpenProfile: (uid: string) => void;
}) {
  const followers = useFollowersList(type === 'followers' ? profile.uid : undefined);
  const following = useFollowingList(type === 'following' ? profile.uid : undefined);
  const active = type === 'followers' ? followers : following;
  const title = type === 'followers' ? 'Followers' : 'Following';
  const empty = type === 'followers' ? 'No followers yet' : 'Not following anyone yet';
  const isPrivate =
    type === 'followers'
      ? !canViewFollowersList(profile) && currentUid !== profile.uid
      : !canViewFollowingList(profile) && currentUid !== profile.uid;

  if (isPrivate) {
    return (
      <div className="mx-auto max-w-2xl space-y-5 p-4 pb-28 sm:p-6 sm:pb-32">
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] bg-white text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
            aria-label="Back"
          >
            <ArrowLeft size={19} />
          </button>
          <h1 className="font-serif text-2xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">{title}</h1>
        </header>
        <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-8 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
          <Users size={36} className="mx-auto text-[rgba(14,37,71,0.20)] dark:text-[rgba(250,246,236,0.20)]" />
          <p className="mt-3 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">This list is private.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 p-4 pb-28 sm:p-6 sm:pb-32">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] bg-white text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
          aria-label="Back"
        >
          <ArrowLeft size={19} />
        </button>
        <div className="min-w-0">
          <p className="truncate text-xs font-bold uppercase tracking-[0.2em] text-[#C9A24E]">
            {profile.displayName}
          </p>
          <h1 className="font-serif text-2xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">{title}</h1>
        </div>
      </header>

      {active.loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="h-20 animate-pulse rounded-2xl bg-white dark:bg-[#16315A]" />
          ))}
        </div>
      ) : active.error ? (
        <div className="rounded-2xl border border-[rgba(179,35,42,0.20)] bg-[rgba(179,35,42,0.08)] p-6 text-sm font-medium text-[#B3232A] dark:border-[rgba(179,35,42,0.25)] dark:bg-[rgba(179,35,42,0.12)] dark:text-[#E05A62]">
          {active.error}
        </div>
      ) : active.users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-8 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
          <Users size={36} className="mx-auto text-[rgba(14,37,71,0.20)] dark:text-[rgba(250,246,236,0.20)]" />
          <p className="mt-3 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{empty}</p>
        </div>
      ) : (
        <section className="space-y-3">
          {active.users.map((entry) => (
            <UserListItem
              key={entry.uid}
              user={entry}
              currentUid={currentUid}
              onOpenProfile={onOpenProfile}
            />
          ))}
        </section>
      )}
    </div>
  );
}
