import { SearchX } from 'lucide-react';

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
  if (loading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="h-40 animate-pulse rounded-2xl bg-white dark:bg-[#16315A]" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[rgba(179,35,42,0.20)] bg-[rgba(179,35,42,0.08)] p-5 text-sm font-medium text-[#B3232A] dark:border-[rgba(179,35,42,0.25)] dark:bg-[rgba(179,35,42,0.12)] dark:text-[#E05A62]">
        {error}
      </div>
    );
  }

  if (!query.trim()) {
    return null;
  }

  if (users.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-8 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <SearchX size={36} className="mx-auto text-[rgba(14,37,71,0.20)] dark:text-[rgba(250,246,236,0.20)]" />
        <p className="mt-3 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">No users found</p>
      </div>
    );
  }

  return (
    <section className="space-y-3">
      <p className="px-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Search results</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {users.map((user) => (
          <UserCard key={user.uid} user={user} currentUid={currentUid} onOpenProfile={onOpenProfile} />
        ))}
      </div>
    </section>
  );
}
