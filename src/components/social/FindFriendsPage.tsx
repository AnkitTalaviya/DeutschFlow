import { ArrowLeft, QrCode, Search, ShieldCheck, UserPlus } from 'lucide-react';
import { useState } from 'react';

import { useAuth } from '../../hooks/useAuth';
import { useUserSearch } from '../../hooks/useUserSearch';
import { profileToSocialSummary } from '../../lib/social/followService';
import type { SocialUserSummary } from '../../lib/social/socialTypes';
import { InviteFriendCard } from './InviteFriendCard';
import { ProfileQRCode } from './ProfileQRCode';
import { SuggestedFriends } from './SuggestedFriends';
import { UserSearchBar } from './UserSearchBar';
import { UserSearchResults } from './UserSearchResults';
import { UserProfileModal } from './UserProfileModal';

export function FindFriendsPage({
  onBack,
  onOpenQRScanner,
}: {
  onBack?: () => void;
  onOpenQRScanner?: () => void;
}) {
  const { user, profile } = useAuth();
  const [openProfileUid, setOpenProfileUid] = useState<string | null>(null);
  const { query, setQuery, results, loading, error, recentSearches } = useUserSearch(user?.uid);

  if (!user || !profile) return null;

  const socialProfile: SocialUserSummary = profileToSocialSummary(profile);

  return (
    <>
      <div className="mx-auto max-w-4xl space-y-6 p-4 pb-28 sm:p-6 sm:pb-32">
        <header className="flex items-start gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              aria-label="Back"
            >
              <ArrowLeft size={19} />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 dark:border-indigo-900/40 dark:bg-indigo-950/30">
              <UserPlus size={14} className="text-indigo-600 dark:text-indigo-300" />
              <span className="text-[10px] font-black uppercase tracking-[0.22em] text-indigo-700 dark:text-indigo-300">Find friends</span>
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white">Discover German learners</h1>
            <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Search by username or display name, invite friends with a link, or scan a QR code. Phone contact import is not supported.
            </p>
          </div>
        </header>

        <section className="grid gap-3 sm:grid-cols-3">
          {[
            { icon: Search, title: 'Search', text: 'Username, display name, exact email if allowed' },
            { icon: QrCode, title: 'QR Add', text: 'Scan a profile or invite code' },
            { icon: ShieldCheck, title: 'Private', text: 'Email search is off until users allow it' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-[1.5rem] border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <Icon size={18} className="text-indigo-600 dark:text-indigo-300" />
              <p className="mt-3 text-sm font-black text-slate-950 dark:text-white">{title}</p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-400 dark:text-slate-500">{text}</p>
            </div>
          ))}
        </section>

        <section className="space-y-3 rounded-[2rem] border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3 px-1">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">Search learners</p>
              <h2 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">Find by username</h2>
            </div>
            {onOpenQRScanner && (
              <button
                type="button"
                onClick={onOpenQRScanner}
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                aria-label="Open QR scanner"
              >
                <QrCode size={19} />
              </button>
            )}
          </div>
          <UserSearchBar value={query} onChange={setQuery} loading={loading} />
          {recentSearches.length > 0 && !query && (
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setQuery(entry)}
                  className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:bg-slate-800 dark:text-slate-300"
                >
                  {entry}
                </button>
              ))}
            </div>
          )}
        </section>

        <UserSearchResults
          query={query}
          users={results}
          currentUid={user.uid}
          loading={loading}
          error={error}
          onOpenProfile={setOpenProfileUid}
        />

        {!query.trim() && (
          <>
            <SuggestedFriends profile={profile} onOpenProfile={setOpenProfileUid} />
            <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
              <InviteFriendCard profile={socialProfile} />
              <ProfileQRCode profile={socialProfile} />
            </div>
          </>
        )}
      </div>

      {openProfileUid && (
        <UserProfileModal
          uid={openProfileUid}
          onClose={() => setOpenProfileUid(null)}
          onOpenProfile={setOpenProfileUid}
        />
      )}
    </>
  );
}
