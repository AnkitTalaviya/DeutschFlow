import { useEffect, useState, type ReactNode } from 'react';
import {
  AtSign,
  Flame,
  GraduationCap,
  Lightbulb,
  LogOut,
  MoonStar,
  QrCode,
  Search,
  Settings2,
  SunMedium,
  Trophy,
  Volume2,
} from 'lucide-react';
import { COLLECTIONS, DATABASE_ID, databases, Query } from '../lib/appwrite';

import { DAILY_GOAL_OPTIONS, CEFR_LEVELS } from '../data/cefrLevels';
import { useAuth } from '../hooks/useAuth';
import { useUserSearch } from '../hooks/useUserSearch';
import { profileToSocialSummary } from '../lib/social/followService';
import { changeUsernameOnce, normalizeUsername, suggestUsernameFromIdentity, validateUsername } from '../lib/social/usernameService';
import type { SocialListType, SocialUserSummary } from '../lib/social/socialTypes';
import type { AppView, UserProfile } from '../types';
import {
  applyThemeAccent,
  applyThemePreference,
  getStoredAudioRate,
  getStoredThemeAccent,
  getStoredThemePreference,
  setStoredAudioRate,
  setStoredThemeAccent,
  setStoredThemePreference,
  type ThemeAccent,
  type ThemePreference,
} from '../lib/preferences';
import { cn } from '../lib/utils';
import { AIProviderStatusCard } from './AIProviderStatusCard';
import { useDailyTip } from '../hooks/useDailyTip';
import { InviteFriendCard } from './social/InviteFriendCard';
import { ProfileQRCode } from './social/ProfileQRCode';
import { SocialListPage } from './social/SocialListPage';
import { UserProfileModal } from './social/UserProfileModal';
import { UserSearchBar } from './social/UserSearchBar';
import { UserSearchResults } from './social/UserSearchResults';
import { SuggestedFriends } from './social/SuggestedFriends';
import { DeleteAccountSection } from './settings/DeleteAccountSection';
import { AvatarPicker } from './settings/AvatarPicker';
import { InstallAppButton } from './InstallAppButton';
import { useRelationshipCounts } from '../hooks/useRelationshipCounts';

function mapProfileDoc(id: string, data: Partial<UserProfile>): SocialUserSummary {
  return profileToSocialSummary({ id, ...(data as Omit<UserProfile, 'id'>) } as UserProfile);
}

function SettingBlock({
  icon,
  title,
  description,
  children,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[rgba(201,162,78,0.15)] text-[#A8842F] dark:text-[#E0BC6B]">{icon}</div>
        <div>
          <h3 className="text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">{title}</h3>
          <p className="mt-0.5 text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function LeagueList({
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
      <div className="space-y-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-16 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <Trophy size={32} className="mx-auto text-slate-300 dark:text-slate-700" />
        <p className="mt-3 text-sm font-bold text-slate-500">No entries yet.</p>
      </div>
    );
  }

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {users.map((entry, index) => (
        <button
          key={entry.uid}
          type="button"
          onClick={() => onOpenProfile(entry.uid)}
          className={cn(
            'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
            index < users.length - 1 && 'border-b border-slate-50 dark:border-slate-800/60',
            entry.uid === currentUid
              ? 'bg-[#0E2547] text-white'
              : 'hover:bg-slate-50 dark:hover:bg-slate-800',
          )}
        >
          <div className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black',
            entry.uid === currentUid ? 'bg-white/15' : 'bg-slate-100 text-slate-500 dark:bg-slate-800',
          )}>
            {index < 3 ? medals[index] : <span>{index + 1}</span>}
          </div>
          <div className="min-w-0 flex-1">
            <p className={cn('truncate text-sm font-black', entry.uid === currentUid ? 'text-white' : 'text-slate-900 dark:text-white')}>
              {entry.displayName}
            </p>
            <p className={cn('text-[10px] font-black uppercase tracking-widest', entry.uid === currentUid ? 'text-[#C9A24E]' : 'text-[#0E2547] dark:text-[#C9A24E]')}>
              {entry.level}
            </p>
          </div>
          <div className="text-right">
            <p className={cn('text-base font-black leading-none', entry.uid === currentUid ? 'text-white' : 'text-[#0E2547] dark:text-[#C9A24E]')}>
              {(entry.xp ?? 0).toLocaleString()}
            </p>
            <p className={cn('inline-flex items-center gap-0.5 text-[10px] font-bold', entry.uid === currentUid ? 'text-orange-200' : 'text-orange-500')}>
              <Flame size={9} fill="currentColor" />
              {entry.streak ?? 0}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}

export function Profile({ setView }: { setView?: (view: AppView) => void } = {}) {
  const { user, profile, signOut } = useAuth();
  const [themePreference, setThemePreference] = useState<ThemePreference>(getStoredThemePreference());
  const [themeAccent, setThemeAccent] = useState<ThemeAccent>(getStoredThemeAccent());
  const [audioRate, setAudioRate] = useState(getStoredAudioRate());
  const { tipsEnabled, setTipsEnabled } = useDailyTip();
  const [activeSocialList, setActiveSocialList] = useState<SocialListType | null>(null);
  const [openProfileUid, setOpenProfileUid] = useState<string | null>(null);
  const [usernameDraft, setUsernameDraft] = useState('');
  const [usernameMessage, setUsernameMessage] = useState<string | null>(null);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [leagueUsers, setLeagueUsers] = useState<SocialUserSummary[]>([]);
  const [loadingLeague, setLoadingLeague] = useState(true);
  const [countRefreshKey, setCountRefreshKey] = useState(0);
  const realCounts = useRelationshipCounts(profile?.id, countRefreshKey);
  const { query, setQuery, results, loading: searchLoading, error: searchError, recentSearches } = useUserSearch(user?.uid);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    applyThemePreference(themePreference, mediaQuery);
    setStoredThemePreference(themePreference);

    const listener = () => {
      if (themePreference === 'system') {
        applyThemePreference(themePreference, mediaQuery);
      }
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, [themePreference]);

  useEffect(() => {
    applyThemeAccent(themeAccent);
    setStoredThemeAccent(themeAccent);
  }, [themeAccent]);

  useEffect(() => {
    setStoredAudioRate(audioRate);
  }, [audioRate]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const openStoredProfile = () => {
      const uid = window.sessionStorage.getItem('deutschflow:social:profileUid');
      if (uid) {
        window.sessionStorage.removeItem('deutschflow:social:profileUid');
        setOpenProfileUid(uid);
      }
    };

    const openFromEvent = (event: Event) => {
      const uid = (event as CustomEvent<string>).detail;
      if (uid) setOpenProfileUid(uid);
    };

    openStoredProfile();
    window.addEventListener('deutschflow:open-social-profile', openFromEvent);
    return () => window.removeEventListener('deutschflow:open-social-profile', openFromEvent);
  }, []);

  useEffect(() => {
    setLoadingLeague(true);
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.orderDesc('xp'), Query.limit(10)],
    })
      .then((result) => {
        setLeagueUsers(result.documents.map((d) => mapProfileDoc(d.$id, d as unknown as Partial<UserProfile>)));
      })
      .catch((err) => console.error('League load failed:', err))
      .finally(() => setLoadingLeague(false));
  }, []);

  const updateProfile = async (fields: Record<string, unknown>) => {
    if (!profile) return;
    try {
      await databases.updateDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, documentId: profile.id, data: fields });
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!profile || !user) return null;

  const socialProfile = profileToSocialSummary(profile);
  const cleanUsernameDraft = normalizeUsername(usernameDraft);
  const usernamePlaceholder = profile.username || suggestUsernameFromIdentity(profile.displayName, profile.email);

  const updateUsername = async () => {
    if (!profile || !usernameDraft.trim()) return;
    const validation = validateUsername(cleanUsernameDraft);
    if (validation) {
      setUsernameMessage(validation);
      return;
    }
    try {
      await changeUsernameOnce({ uid: profile.id, currentUsername: profile.username, nextUsername: cleanUsernameDraft });
      setUsernameMessage('Username updated.');
      setUsernameDraft('');
    } catch (error) {
      setUsernameMessage(error instanceof Error ? error.message : 'Could not update username.');
    }
  };

  if (activeSocialList) {
    return (
      <SocialListPage
        profile={socialProfile}
        type={activeSocialList}
        currentUid={profile.id}
        onBack={() => {
          setActiveSocialList(null);
          setCountRefreshKey((k) => k + 1);
        }}
        onOpenProfile={(uid) => {
          setOpenProfileUid(uid);
          setActiveSocialList(null);
        }}
      />
    );
  }

  return (
    <>
      <div className="mx-auto max-w-3xl bg-[#FAF6EC] dark:bg-[#0E2547] min-h-screen pb-28">

        {/* Status bar spacer */}
        <div className="h-14" />

        {/* Editorial header */}
        <div className="flex items-center justify-between px-5 h-11 mb-4">
          <div className="flex items-center gap-2.5">
            <svg width="22" height="22" viewBox="0 0 40 40">
              <rect x="1" y="1" width="38" height="38" rx="9" fill="currentColor" className="text-[#0E2547] dark:text-[#FAF6EC]"/>
              <path d="M11 10h10c5 0 9 4.4 9 10s-4 10-9 10H11V10Zm5 4v12h4.5c2.7 0 4.7-2.6 4.7-6S23.2 14 20.5 14H16Z" fill="#C9A24E"/>
              <rect x="10" y="9" width="3" height="1.5" fill="#C9A24E"/>
              <rect x="10" y="29.5" width="3" height="1.5" fill="#C9A24E"/>
            </svg>
            <span className="font-serif text-lg font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
              Deutsch<em className="text-[#C9A24E] not-italic font-medium">Flow</em>
            </span>
          </div>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] text-[#0E2547] dark:text-[#FAF6EC]"
            aria-label="Settings"
          >
            <Settings2 size={16} />
          </button>
        </div>

        <div className="px-5 space-y-6">

          {/* ── Profile header ── */}
          <header className="flex flex-col items-center text-center gap-4 py-2">
            {/* Avatar */}
            <button
              type="button"
              onClick={() => setShowAvatarPicker(true)}
              className="group relative block focus:outline-none"
              aria-label="Change avatar"
            >
              <div className="h-16 w-16 rounded-full border-2 border-[rgba(201,162,78,0.40)] overflow-hidden">
                <img
                  src={profile.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.id}`}
                  className="h-full w-full object-cover"
                  alt="Profile"
                />
              </div>
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/0 transition-colors group-hover:bg-black/20">
                <span className="rounded-lg bg-black/60 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-widest text-white opacity-0 transition-opacity group-hover:opacity-100">
                  Edit
                </span>
              </span>
            </button>

            {/* Name */}
            <div>
              <h1 className="font-serif text-[24px] font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
                {profile.displayName}
              </h1>
              <p className="text-sm font-medium text-[#C9A24E] mt-0.5">
                {profile.username ? `@${profile.username}` : 'Benutzernamen wählen'}
              </p>
            </div>

            {/* Stats row */}
            <div className="w-full grid grid-cols-3 divide-x divide-[rgba(14,37,71,0.10)] dark:divide-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)]">
              <div className="flex flex-col items-center py-3 gap-0.5">
                <span className="font-serif text-[22px] font-semibold leading-none text-[#0E2547] dark:text-[#FAF6EC]">{(profile.xp ?? 0).toLocaleString()}</span>
                <span className="df-eyebrow" style={{ letterSpacing: '0.18em' }}>XP</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSocialList('followers')}
                className="flex flex-col items-center py-3 gap-0.5 transition-opacity active:opacity-70"
              >
                <span className="font-serif text-[22px] font-semibold leading-none text-[#0E2547] dark:text-[#FAF6EC]">{realCounts.followersCount ?? socialProfile.followersCount}</span>
                <span className="df-eyebrow" style={{ letterSpacing: '0.18em' }}>Follower</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSocialList('following')}
                className="flex flex-col items-center py-3 gap-0.5 transition-opacity active:opacity-70"
              >
                <span className="font-serif text-[22px] font-semibold leading-none text-[#0E2547] dark:text-[#FAF6EC]">{realCounts.followingCount ?? socialProfile.followingCount}</span>
                <span className="df-eyebrow" style={{ letterSpacing: '0.18em' }}>Following</span>
              </button>
            </div>

            {/* Streak banner */}
            <div className="w-full flex items-center gap-3 bg-[#0E2547] dark:bg-[#16315A] rounded-2xl px-4 py-3 border border-[rgba(201,162,78,0.20)]">
              <Flame size={18} className="text-[#C9A24E] shrink-0" />
              <span className="font-serif text-[15px] font-semibold text-[#FAF6EC]">
                <em style={{ color: '#C9A24E', fontStyle: 'italic' }}>{profile.streak ?? 0} Tage</em> in Folge — weiter so!
              </span>
            </div>
          </header>

          {/* Gold rule */}
          <div className="df-gold-rule" />

          {/* ── Community ── */}
          <section className="space-y-3">
            <p className="df-eyebrow">Gemeinschaft</p>
            <div className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)] text-[#0E2547] dark:text-[#FAF6EC]">
                  <Search size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Lernende finden</p>
                  <p className="text-[11px] font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Nach Benutzername oder Name suchen</p>
                </div>
              </div>
              <UserSearchBar value={query} onChange={setQuery} loading={searchLoading} />
              {recentSearches.length > 0 && !query && (
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((entry) => (
                    <button
                      key={entry}
                      type="button"
                      onClick={() => setQuery(entry)}
                      className="rounded-full bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#0E2547] dark:text-[#FAF6EC]"
                    >
                      {entry}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <UserSearchResults
              query={query}
              users={results}
              currentUid={user.uid}
              loading={searchLoading}
              error={searchError}
              onOpenProfile={setOpenProfileUid}
            />

            {!query.trim() && (
              <SuggestedFriends profile={profile} onOpenProfile={setOpenProfileUid} />
            )}
          </section>

          {/* ── League ── */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="df-eyebrow">Liga</p>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#C9A24E]">
                <Trophy size={11} />
                Top 10 XP
              </div>
            </div>
            <LeagueList currentUid={user.uid} users={leagueUsers} loading={loadingLeague} onOpenProfile={setOpenProfileUid} />
          </section>

          {/* ── Connect ── */}
          <section className="space-y-3">
            <p className="df-eyebrow">Verbinden</p>
            <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
              <div className="space-y-6 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-5">
                <SettingBlock
                  icon={<AtSign size={16} />}
                  title="Benutzername"
                  description="Lege den Handle fest, den Freunde verwenden, um dich zu finden."
                >
                  <div className="flex gap-2">
                    <input
                      value={usernameDraft}
                      onChange={(e) => setUsernameDraft(e.target.value)}
                      placeholder={usernamePlaceholder}
                      className="h-11 min-w-0 flex-1 rounded-xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-[#FAF6EC] dark:bg-[#0E2547] px-4 text-sm font-medium text-[#0E2547] dark:text-[#FAF6EC] outline-none focus:border-[rgba(201,162,78,0.60)]"
                    />
                    <button
                      type="button"
                      onClick={() => void updateUsername()}
                      disabled={!usernameDraft.trim()}
                      className="rounded-xl bg-[#0E2547] dark:bg-[#C9A24E] px-4 text-[10px] font-bold uppercase tracking-widest text-white dark:text-[#0E2547] disabled:opacity-40"
                    >
                      Speichern
                    </button>
                  </div>
                  {usernameDraft && (
                    <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                      Vorschau: @{cleanUsernameDraft || 'username'}
                    </p>
                  )}
                  {usernameMessage && <p className="text-xs font-medium text-[#C9A24E]">{usernameMessage}</p>}
                </SettingBlock>
              </div>

              <div className="space-y-3">
                <InviteFriendCard profile={socialProfile} />
                <ProfileQRCode profile={socialProfile} />
                <button
                  type="button"
                  onClick={() => setView?.('qr-scanner')}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0E2547] dark:bg-[#FAF6EC] text-[10px] font-bold uppercase tracking-widest text-white dark:text-[#0E2547]"
                >
                  <QrCode size={14} />
                  Freund-QR scannen
                </button>
              </div>
            </div>
          </section>

          {/* ── Learning settings ── */}
          <section className="space-y-3">
            <p className="df-eyebrow">Lerneinstellungen</p>
            <div className="space-y-6 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-5">
              <SettingBlock
                icon={<GraduationCap size={16} />}
                title="Deutschniveau"
                description="Steuert Grammatikvorschläge, Karteikarten, Geschichten und Empfehlungen."
              >
                <div className="grid grid-cols-3 gap-2">
                  {CEFR_LEVELS.map((level) => (
                    <button
                      key={level}
                      onClick={() => void updateProfile({ level })}
                      className={cn(
                        'rounded-xl border py-2.5 text-sm font-semibold transition-colors',
                        profile.level === level
                          ? 'border-[#0E2547] bg-[#0E2547] dark:border-[#C9A24E] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]'
                          : 'border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-[#FAF6EC] dark:bg-[#0E2547] text-[#0E2547] dark:text-[#FAF6EC]',
                      )}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </SettingBlock>

              <div className="h-px bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />

              <SettingBlock
                icon={<Settings2 size={16} />}
                title="Tagesziel"
                description="Wird für den Dashboard-Plan und die tägliche Fortschrittsverfolgung verwendet."
              >
                <div className="grid grid-cols-4 gap-2">
                  {DAILY_GOAL_OPTIONS.map((minutes) => (
                    <button
                      key={minutes}
                      onClick={() => void updateProfile({ dailyGoalMinutes: minutes })}
                      className={cn(
                        'rounded-xl border py-2.5 text-sm font-semibold transition-colors',
                        (profile.dailyGoalMinutes ?? 10) === minutes
                          ? 'border-[#0E2547] bg-[#0E2547] dark:border-[#C9A24E] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]'
                          : 'border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-[#FAF6EC] dark:bg-[#0E2547] text-[#0E2547] dark:text-[#FAF6EC]',
                      )}
                    >
                      {minutes}m
                    </button>
                  ))}
                </div>
              </SettingBlock>

              <div className="h-px bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />

              <SettingBlock
                icon={<Volume2 size={16} />}
                title="Audiogeschwindigkeit"
                description="Beeinflusst die Sprachausgabe für Wörter, Sätze und Beispiele."
              >
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0.7"
                    max="1.1"
                    step="0.05"
                    value={audioRate}
                    onChange={(e) => setAudioRate(Number(e.target.value))}
                    className="w-full accent-[#C9A24E]"
                  />
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    <span>Langsamer</span>
                    <span className="text-[#C9A24E]">{audioRate.toFixed(2)}x</span>
                    <span>Schneller</span>
                  </div>
                </div>
              </SettingBlock>

              <div className="h-px bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />

              <SettingBlock
                icon={<Lightbulb size={16} />}
                title="Tägliche Tipps"
                description="Erhalte jeden Tag einen KI-generierten deutschen Lerntipp."
              >
                <button
                  type="button"
                  role="switch"
                  aria-checked={tipsEnabled}
                  onClick={() => setTipsEnabled(!tipsEnabled)}
                  className={cn(
                    'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200',
                    tipsEnabled ? 'bg-[#C9A24E]' : 'bg-[rgba(14,37,71,0.12)] dark:bg-[rgba(250,246,236,0.12)]',
                  )}
                >
                  <span
                    className={cn(
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200',
                      tipsEnabled ? 'translate-x-5' : 'translate-x-0',
                    )}
                  />
                </button>
              </SettingBlock>

              <div className="h-px bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />

              <SettingBlock
                icon={themePreference === 'dark' || themePreference === 'obsidian' ? <MoonStar size={16} /> : <SunMedium size={16} />}
                title="Erscheinungsbild"
                description="Wähle ein Basisthema. Paper und Obsidian sind für lange Lesesitzungen optimiert."
              >
                <div className="grid grid-cols-5 gap-1.5">
                  {([
                    { id: 'light',    label: 'Hell',   preview: 'bg-white border-slate-200' },
                    { id: 'paper',    label: 'Paper',   preview: 'bg-[#F5F0E8] border-[#DDD4C2]' },
                    { id: 'dark',     label: 'Dunkel',    preview: 'bg-slate-900 border-slate-700' },
                    { id: 'obsidian', label: 'Schwarz',    preview: 'bg-[#06080F] border-slate-800' },
                    { id: 'system',   label: 'Auto',    preview: 'bg-gradient-to-br from-white to-slate-900 border-slate-300' },
                  ] as { id: ThemePreference; label: string; preview: string }[]).map(({ id, label, preview }) => (
                    <button
                      key={id}
                      onClick={() => setThemePreference(id)}
                      className="flex flex-col items-center gap-1.5 group"
                    >
                      <div className={cn(
                        'w-full aspect-video rounded-lg border-2 transition-all',
                        preview,
                        themePreference === id
                          ? 'border-[#C9A24E] ring-2 ring-[rgba(201,162,78,0.30)] scale-105'
                          : 'opacity-70 group-hover:opacity-100',
                      )} />
                      <span className={cn(
                        'text-[9px] font-semibold uppercase tracking-wider transition-colors',
                        themePreference === id ? 'text-[#C9A24E]' : 'text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]',
                      )}>
                        {label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="space-y-2 pt-1">
                  <p className="df-eyebrow">Akzentfarbe</p>
                  <div className="flex gap-3">
                    {([
                      { id: 'indigo',  label: 'Indigo',  hex: '#6366F1' },
                      { id: 'violet',  label: 'Violet',  hex: '#8B5CF6' },
                      { id: 'emerald', label: 'Emerald', hex: '#10B981' },
                      { id: 'amber',   label: 'Amber',   hex: '#F59E0B' },
                    ] as { id: ThemeAccent; label: string; hex: string }[]).map(({ id, label, hex }) => (
                      <button
                        key={id}
                        onClick={() => setThemeAccent(id)}
                        title={label}
                        className={cn(
                          'relative flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all',
                          themeAccent === id
                            ? 'border-[#C9A24E] scale-110 ring-2 ring-offset-2 ring-[rgba(201,162,78,0.40)]'
                            : 'border-transparent hover:scale-105',
                        )}
                        style={{ backgroundColor: hex }}
                      >
                        {themeAccent === id && <span className="text-white font-bold text-xs">✓</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </SettingBlock>
            </div>
          </section>

          <AIProviderStatusCard />

          {/* ── Account ── */}
          <section className="space-y-3">
            <p className="df-eyebrow">Konto</p>
            <div className="flex flex-col gap-3">
              <InstallAppButton variant="settings" />
              <button
                onClick={() => signOut()}
                className="flex w-full items-center justify-between rounded-2xl border border-[rgba(179,35,42,0.20)] bg-white dark:bg-[#16315A] p-5 text-[#B3232A] transition-colors hover:bg-[rgba(179,35,42,0.04)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(179,35,42,0.08)]">
                    <LogOut size={16} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold">Abmelden</p>
                    <p className="text-[11px] font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{profile.email}</p>
                  </div>
                </div>
              </button>
              <DeleteAccountSection />
            </div>
          </section>
        </div>
      </div>

      {openProfileUid && (
        <UserProfileModal
          uid={openProfileUid}
          onClose={() => {
            setOpenProfileUid(null);
            setCountRefreshKey((k) => k + 1);
          }}
          onOpenProfile={setOpenProfileUid}
        />
      )}

      {showAvatarPicker && (
        <AvatarPicker
          uid={profile.id}
          currentPhotoURL={profile.photoURL}
          onSelect={async (url) => {
            await updateProfile({ photoURL: url, updatedAt: new Date().toISOString() });
          }}
          onClose={() => setShowAvatarPicker(false)}
        />
      )}
    </>
  );
}
