import { ArrowLeft, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const followers = useFollowersList(type === 'followers' ? profile.uid : undefined);
  const following = useFollowingList(type === 'following' ? profile.uid : undefined);
  const active = type === 'followers' ? followers : following;
  const title = type === 'followers' ? t('social.followers') : t('social.following');
  const empty = type === 'followers' ? t('social.noFollowers') : t('social.noFollowing');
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
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            aria-label={t('common.back')}
          >
            <ArrowLeft size={19} />
          </button>
          <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">{title}</h1>
        </header>
        <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <Users size={36} className="mx-auto text-slate-300 dark:text-slate-700" />
          <p className="mt-3 text-sm font-bold text-slate-500 dark:text-slate-400">{t('social.listPrivate')}</p>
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
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          aria-label={t('common.back')}
        >
          <ArrowLeft size={19} />
        </button>
        <div className="min-w-0">
          <p className="truncate text-xs font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">
            {profile.displayName}
          </p>
          <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">{title}</h1>
        </div>
      </header>

      {active.loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="h-20 animate-pulse rounded-2xl bg-white dark:bg-slate-900" />
          ))}
        </div>
      ) : active.error ? (
        <div className="rounded-[2rem] border border-rose-100 bg-rose-50 p-6 text-sm font-bold text-rose-600 dark:border-rose-900/40 dark:bg-rose-950/20 dark:text-rose-300">
          {active.error}
        </div>
      ) : active.users.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <Users size={36} className="mx-auto text-slate-300 dark:text-slate-700" />
          <p className="mt-3 text-sm font-bold text-slate-500 dark:text-slate-400">{empty}</p>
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
