import { Sparkles, Users } from 'lucide-react';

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
  const { users, loading, error } = useSuggestedUsers(profile);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3 px-1">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9A24E]">Suggested friends</p>
          <h2 className="font-serif text-xl font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Learners near your path</h2>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
          <Sparkles size={18} />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="h-40 animate-pulse rounded-2xl bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
          ))}
        </div>
      ) : error || users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-8 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
          <Users size={36} className="mx-auto text-[rgba(14,37,71,0.20)] dark:text-[rgba(250,246,236,0.20)]" />
          <p className="mt-3 text-sm font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">No suggestions yet</p>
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
