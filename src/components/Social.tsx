import { useEffect, useMemo, useState } from 'react';
import { COLLECTIONS, DATABASE_ID, databases, Query } from '../lib/appwrite';
import { ArrowLeft, Flame, Search, Trophy, Users, UserSearch } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { useAuth } from '../hooks/useAuth';
import { profileToSocialSummary } from '../lib/social/followService';
import { searchUsers } from '../lib/social/userSearchService';
import type { SocialListType, SocialUserSummary } from '../lib/social/socialTypes';
import { cn } from '../lib/utils';
import type { UserProfile } from '../types';
import { SocialListPage } from './social/SocialListPage';
import { UserListItem } from './social/UserListItem';
import { UserProfileCard } from './social/UserProfileCard';
import { UserProfileModal } from './social/UserProfileModal';

export type SocialTab = 'people' | 'league';

function mapProfileDoc(id: string, data: Partial<UserProfile>): SocialUserSummary {
  return profileToSocialSummary({ id, ...(data as Omit<UserProfile, 'id'>) } as UserProfile);
}

export function Social({
  embedded = false,
  showProfileCard = !embedded,
  initialTab = 'people',
  lockedTab = false,
  onBack,
}: {
  embedded?: boolean;
  showProfileCard?: boolean;
  initialTab?: SocialTab;
  lockedTab?: boolean;
  onBack?: () => void;
} = {}) {
  const { user, profile } = useAuth();
  const [tab, setTab] = useState<SocialTab>(initialTab);
  const [activeList, setActiveList] = useState<SocialListType | null>(null);
  const [openProfileUid, setOpenProfileUid] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SocialUserSummary[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [topUsers, setTopUsers] = useState<SocialUserSummary[]>([]);
  const [loadingLeague, setLoadingLeague] = useState(true);

  const currentSummary = useMemo(() => (profile ? profileToSocialSummary(profile) : null), [profile]);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const openStoredProfile = () => {
      const uid = window.sessionStorage.getItem('deutschflow:social:profileUid');
      if (uid) {
        window.sessionStorage.removeItem('deutschflow:social:profileUid');
        setOpenProfileUid(uid);
      }
    };
    const openFromEvent = (event: Event) => {
      const uid = (event as CustomEvent<string>).detail;
      if (uid) {
        setOpenProfileUid(uid);
      }
    };

    openStoredProfile();
    window.addEventListener('deutschflow:open-social-profile', openFromEvent);
    return () => window.removeEventListener('deutschflow:open-social-profile', openFromEvent);
  }, []);

  useEffect(() => {
    setLoadingLeague(true);
    databases.listDocuments({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, queries: [Query.orderDesc('xp'), Query.limit(10)] })
      .then((result) => {
        setTopUsers(result.documents.map((d) => mapProfileDoc(d.$id, d as unknown as Partial<UserProfile>)));
      })
      .catch((leagueError) => {
        console.error('Loading league failed:', leagueError);
      })
      .finally(() => setLoadingLeague(false));
  }, []);

  if (!user || !profile || !currentSummary) {
    return null;
  }

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    const term = searchQuery.trim();
    if (!term) {
      setSearchResults([]);
      return;
    }

    setSearching(true);
    setSearchError(null);
    try {
      setSearchResults(await searchUsers(term, user.uid));
    } catch (error) {
      console.error('User search failed:', error);
      setSearchError('Search is not available right now.');
    } finally {
      setSearching(false);
    }
  };

  if (activeList) {
    return (
      <SocialListPage
        profile={currentSummary}
        type={activeList}
        currentUid={user.uid}
        onBack={() => setActiveList(null)}
        onOpenProfile={(uid) => {
          setActiveList(null);
          setOpenProfileUid(uid);
        }}
      />
    );
  }

  return (
    <div className={embedded ? 'space-y-5' : 'mx-auto max-w-2xl space-y-6 p-4 pb-28 sm:p-6 sm:pb-32'}>
      {!embedded && !onBack && (
        <header className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,162,78,0.25)] bg-[rgba(201,162,78,0.08)] px-3 py-1">
            <Users size={14} className="text-[#C9A24E]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9A24E]">
              Social learning
            </span>
          </div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Friends</h1>
          <p className="text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
            Follow learners, see mutual friends, and get notified when someone connects with you.
          </p>
        </header>
      )}

      {onBack && (
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] bg-white text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
            aria-label="Back"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A24E]">Friends</p>
            <h1 className="font-serif text-2xl font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
              {tab === 'people' ? 'People Search' : 'League'}
            </h1>
          </div>
        </header>
      )}

      {showProfileCard && (
        <UserProfileCard
          profile={currentSummary}
          onFollowers={() => setActiveList('followers')}
          onFollowing={() => setActiveList('following')}
        />
      )}

      {!lockedTab && (
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[rgba(14,37,71,0.06)] p-1 dark:bg-[rgba(250,246,236,0.06)]">
          {[
            { id: 'people' as const, label: 'People', icon: UserSearch },
            { id: 'league' as const, label: 'League', icon: Trophy },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                'flex min-h-11 items-center justify-center gap-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all',
                tab === id
                  ? 'bg-white text-[#0E2547] shadow-sm dark:bg-[#16315A] dark:text-[#FAF6EC]'
                  : 'text-[rgba(14,37,71,0.55)] hover:text-[#0E2547] dark:text-[rgba(250,246,236,0.55)] dark:hover:text-[#FAF6EC]',
              )}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      )}

      {tab === 'people' ? (
        <section className="space-y-5">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search name or username"
                className="w-full rounded-xl border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] py-3 pl-11 pr-4 text-sm font-semibold text-[#0E2547] outline-none transition-colors focus:border-[#C9A24E] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[#FAF6EC]"
              />
            </div>
            <button
              type="submit"
              disabled={searching || !searchQuery.trim()}
              className="rounded-full bg-[#0E2547] px-4 text-sm font-bold text-[#FAF6EC] disabled:opacity-40 dark:bg-[#C9A24E] dark:text-[#0E2547]"
            >
              {searching ? '...' : 'Find'}
            </button>
          </form>

          {searchError && (
            <div className="rounded-xl border border-[rgba(179,35,42,0.25)] bg-[rgba(179,35,42,0.08)] px-4 py-3 text-sm font-medium text-[#B3232A]">
              {searchError}
            </div>
          )}

          <AnimatePresence>
            {searchResults.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                <p className="px-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Search results</p>
                {searchResults.map((result) => (
                  <UserListItem key={result.uid} user={result} currentUid={user.uid} onOpenProfile={setOpenProfileUid} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {searchResults.length === 0 && searchQuery.trim() && !searching && !searchError && (
            <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-6 text-center text-sm font-bold text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]">
              No learners found.
            </div>
          )}
        </section>
      ) : (
        <LeagueTab currentUid={user.uid} users={topUsers} loading={loadingLeague} onOpenProfile={setOpenProfileUid} />
      )}

      <AnimatePresence>
        {openProfileUid && (
          <UserProfileModal
            uid={openProfileUid}
            onClose={() => setOpenProfileUid(null)}
            onOpenProfile={setOpenProfileUid}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function LeagueTab({
  currentUid,
  users,
  loading,
  onOpenProfile,
}: {
  currentUid: string;
  users: SocialUserSummary[];
  loading: boolean;
  onOpenProfile: (uid: string) => void;
}) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="h-20 animate-pulse rounded-2xl bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-8 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <Trophy size={36} className="mx-auto text-[rgba(14,37,71,0.20)] dark:text-[rgba(250,246,236,0.20)]" />
        <p className="mt-3 text-sm font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">No league entries yet.</p>
      </div>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-2 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      {users.map((entry, index) => (
        <button
          key={entry.uid}
          type="button"
          onClick={() => onOpenProfile(entry.uid)}
          className={cn(
            'flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors',
            entry.uid === currentUid ? 'bg-[#0E2547] dark:bg-[#C9A24E]' : 'hover:bg-[#FAF6EC] dark:hover:bg-[rgba(250,246,236,0.04)]',
          )}
        >
          <div className={cn(
            'flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold',
            entry.uid === currentUid
              ? 'bg-white/20 text-[#FAF6EC] dark:bg-[#0E2547]/20 dark:text-[#0E2547]'
              : index === 0
              ? 'bg-[#C9A24E] text-[#0E2547]'
              : 'bg-[rgba(14,37,71,0.08)] text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.08)] dark:text-[rgba(250,246,236,0.55)]',
          )}>
            {index + 1}
          </div>
          <div className="min-w-0 flex-1">
            <p className={cn('truncate font-bold', entry.uid === currentUid ? 'text-[#FAF6EC] dark:text-[#0E2547]' : 'text-[#0E2547] dark:text-[#FAF6EC]')}>{entry.displayName}</p>
            <p className={cn('text-[10px] font-bold uppercase tracking-widest', entry.uid === currentUid ? 'text-[rgba(250,246,236,0.70)] dark:text-[rgba(14,37,71,0.70)]' : 'text-[#C9A24E]')}>
              {entry.level}
            </p>
          </div>
          <div className="text-right">
            <p className={cn('text-lg font-bold leading-none', entry.uid === currentUid ? 'text-[#FAF6EC] dark:text-[#0E2547]' : 'text-[#C9A24E]')}>{(entry.xp ?? 0).toLocaleString()}</p>
            <p className={cn('inline-flex items-center gap-1 text-[10px] font-bold', entry.uid === currentUid ? 'text-orange-100 dark:text-orange-700' : 'text-orange-500')}>
              <Flame size={10} fill="currentColor" />
              {entry.streak ?? 0}
            </p>
          </div>
        </button>
      ))}
    </section>
  );
}
