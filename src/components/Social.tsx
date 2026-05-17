import { useEffect, useMemo, useState } from 'react';
import { COLLECTIONS, DATABASE_ID, databases, Query } from '../lib/appwrite';
import { ArrowLeft, Flame, Search, Trophy, Users, UserSearch } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

import { useAuth } from '../hooks/useAuth';
import { profileToSocialSummary } from '../lib/social/followService';
import { searchUsers } from '../lib/social/userSearchService';
import type { SocialListType, SocialUserSummary } from '../lib/social/socialTypes';
import { cn } from '../lib/utils';
import type { AppView, UserProfile } from '../types';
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
  setView,
}: {
  embedded?: boolean;
  showProfileCard?: boolean;
  initialTab?: SocialTab;
  lockedTab?: boolean;
  onBack?: () => void;
  setView?: (view: AppView) => void;
} = {}) {
  const { t } = useTranslation();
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
      setSearchError(t('social.searchUnavailable'));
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
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 dark:border-indigo-900/40 dark:bg-indigo-950/30">
            <Users size={14} className="text-indigo-600 dark:text-indigo-300" />
            <span className="text-[10px] font-black uppercase tracking-[0.22em] text-indigo-700 dark:text-indigo-300">
              {t('social.socialLearning')}
            </span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">{t('social.friends')}</h1>
          <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {t('social.subtitle')}
          </p>
        </header>
      )}

      {onBack && (
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            aria-label={t('common.back')}
          >
            <ArrowLeft size={19} />
          </button>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">{t('social.friends')}</p>
            <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">
              {tab === 'people' ? t('social.peopleSearch') : t('social.league')}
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
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
          {[
            { id: 'people' as const, label: t('social.people'), icon: UserSearch },
            { id: 'league' as const, label: t('social.league'), icon: Trophy },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                'flex min-h-11 items-center justify-center gap-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all',
                tab === id
                  ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-900 dark:text-white'
                  : 'text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300',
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
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={t('social.searchNamePlaceholder')}
                className="w-full rounded-2xl border border-slate-100 bg-white py-3 pl-11 pr-4 text-sm font-semibold text-slate-900 outline-none transition-colors focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <button
              type="submit"
              disabled={searching || !searchQuery.trim()}
              className="rounded-2xl bg-indigo-600 px-4 text-sm font-black text-white disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800"
            >
              {searching ? '...' : t('social.findBtn')}
            </button>
          </form>

          {searchError && (
            <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600 dark:border-rose-900/40 dark:bg-rose-950/20 dark:text-rose-300">
              {searchError}
            </div>
          )}

          <AnimatePresence>
            {searchResults.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                <p className="px-1 text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">{t('social.searchResults')}</p>
                {searchResults.map((result) => (
                  <UserListItem key={result.uid} user={result} currentUid={user.uid} onOpenProfile={setOpenProfileUid} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {searchResults.length === 0 && searchQuery.trim() && !searching && !searchError && (
            <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white p-6 text-center text-sm font-bold text-slate-400 dark:border-slate-800 dark:bg-slate-900">
              {t('social.noLearnersFound')}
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
            onLearnWords={setView ? () => { setOpenProfileUid(null); setView('srs'); } : undefined}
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
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="h-20 animate-pulse rounded-2xl bg-white dark:bg-slate-900" />
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <Trophy size={36} className="mx-auto text-slate-300 dark:text-slate-700" />
        <p className="mt-3 text-sm font-bold text-slate-500">{t('social.noLeagueEntries')}</p>
      </div>
    );
  }

  return (
    <section className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {users.map((entry, index) => (
        <button
          key={entry.uid}
          type="button"
          onClick={() => onOpenProfile(entry.uid)}
          className={cn(
            'flex w-full items-center gap-3 rounded-[1.5rem] p-3 text-left transition-colors',
            entry.uid === currentUid ? 'bg-indigo-600 text-white' : 'hover:bg-slate-50 dark:hover:bg-slate-800',
          )}
        >
          <div className={cn('flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black', entry.uid === currentUid ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-slate-800')}>
            {index + 1}
          </div>
          <div className="min-w-0 flex-1">
            <p className={cn('truncate font-black', entry.uid === currentUid ? 'text-white' : 'text-slate-900 dark:text-white')}>{entry.displayName}</p>
            <p className={cn('text-[10px] font-black uppercase tracking-widest', entry.uid === currentUid ? 'text-indigo-100' : 'text-indigo-600 dark:text-indigo-300')}>
              {entry.level}
            </p>
          </div>
          <div className="text-right">
            <p className={cn('text-lg font-black leading-none', entry.uid === currentUid ? 'text-white' : 'text-indigo-600 dark:text-indigo-300')}>{(entry.xp ?? 0).toLocaleString()}</p>
            <p className={cn('inline-flex items-center gap-1 text-[10px] font-bold', entry.uid === currentUid ? 'text-orange-100' : 'text-orange-500')}>
              <Flame size={10} fill="currentColor" />
              {entry.streak ?? 0}
            </p>
          </div>
        </button>
      ))}
    </section>
  );
}
