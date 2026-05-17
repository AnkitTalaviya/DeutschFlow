import { Sparkles, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useSuggestedUsers } from '../../hooks/useSuggestedUsers';
import type { UserProfile } from '../../types';
import { UserCard } from './UserCard';

export function SuggestedFriends({
  profile,
  onOpenProfile,
}: {
  profile: UserProfile;
  onOpenProfile?: (uid: string) => void;
}) {
  const { t } = useTranslation();
  const { users, loading, error } = useSuggestedUsers(profile);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3 px-1">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">{t('social.suggestedFriends')}</p>
          <h2 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">{t('social.learnersNearPath')}</h2>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
          <Sparkles size={18} />
        </span>
      </div>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="h-40 animate-pulse rounded-[1.75rem] bg-white dark:bg-slate-900" />
          ))}
        </div>
      ) : error || users.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <Users size={36} className="mx-auto text-slate-300 dark:text-slate-700" />
          <p className="mt-3 text-sm font-black text-slate-500 dark:text-slate-400">{t('social.noSuggestions')}</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {users.map((user) => (
            <UserCard key={user.uid} user={user} currentUid={profile.id} onOpenProfile={onOpenProfile} />
          ))}
        </div>
      )}
    </section>
  );
}
