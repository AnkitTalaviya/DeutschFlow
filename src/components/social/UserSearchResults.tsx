import { SearchX } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import type { SocialUserSummary } from '../../lib/social/socialTypes';
import { UserCard } from './UserCard';

export function UserSearchResults({
  query,
  users,
  currentUid,
  loading,
  error,
  onOpenProfile,
}: {
  query: string;
  users: SocialUserSummary[];
  currentUid?: string;
  loading?: boolean;
  error?: string | null;
  onOpenProfile?: (uid: string) => void;
}) {
  const { t } = useTranslation();
  if (loading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="h-40 animate-pulse rounded-[1.75rem] bg-df-s1" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[1.75rem] border border-df-rose/25 bg-df-rose/10 p-5 text-sm font-bold text-df-rose dark:text-df-rose">
        {error}
      </div>
    );
  }

  if (!query.trim()) {
    return null;
  }

  if (users.length === 0) {
    return (
      <div className="rounded-[1.75rem] border border-dashed border-df-line p-8 text-center bg-df-s1">
        <SearchX size={36} className="mx-auto text-df-tx4" />
        <p className="mt-3 text-sm font-black text-df-tx3">{t('social.noUsersFound')}</p>
      </div>
    );
  }

  return (
    <section className="space-y-3">
      <p className="px-1 text-[10px] font-black uppercase tracking-[0.22em] text-df-tx4">{t('social.searchResults')}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {users.map((user) => (
          <UserCard key={user.uid} user={user} currentUid={currentUid} onOpenProfile={onOpenProfile} />
        ))}
      </div>
    </section>
  );
}
