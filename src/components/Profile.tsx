import { useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../lib/i18n';
import {
  AtSign,
  Check,
  ChevronRight,
  FileText,
  Flame,
  Globe,
  GraduationCap,
  Lightbulb,
  LogOut,
  MoonStar,
  QrCode,
  Settings2,
  Shield,
  SunMedium,
  Trophy,
  User,
  Volume2,
  Zap,
} from 'lucide-react';
import { userApi } from '../lib/api/index';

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
  getStoredLanguage,
  getStoredThemeAccent,
  getStoredThemePreference,
  setStoredAudioRate,
  setStoredLanguage,
  setStoredThemeAccent,
  setStoredThemePreference,
  type AppLanguage,
  type ThemeAccent,
  type ThemePreference,
} from '../lib/preferences';
import { cn } from '../lib/utils';
import { AIProviderStatusCard } from './AIProviderStatusCard';
import { CreditStatusCard } from './billing/CreditStatusCard';
import { useCredits } from '../hooks/useCredits';
import { formatCredits } from '../lib/billing/creditTypes';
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
  children,
  className,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn('rounded-2xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60', className)}>
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200">{icon}</div>
        <h3 className="text-sm font-black text-slate-900 dark:text-white">{title}</h3>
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
  const { t } = useTranslation();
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
        <p className="mt-3 text-sm font-bold text-slate-500">{t('profile.noEntriesYet')}</p>
      </div>
    );
  }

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
              ? 'bg-[#FF6B47] text-white'
              : 'hover:bg-slate-50 dark:hover:bg-slate-800',
          )}
        >
          <div className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black',
            entry.uid === currentUid ? 'bg-white/15' : 'bg-slate-100 text-slate-500 dark:bg-slate-800',
          )}>
            {index + 1}
          </div>
          <div className="min-w-0 flex-1">
            <p className={cn('truncate text-sm font-black', entry.uid === currentUid ? 'text-white' : 'text-slate-900 dark:text-white')}>
              {entry.displayName}
            </p>
            <p className={cn('text-[10px] font-black uppercase tracking-widest', entry.uid === currentUid ? 'text-[#C9A24E]' : 'text-[#FF6B47]')}>
              {entry.level}
            </p>
          </div>
          <div className="text-right">
            <p className={cn('text-base font-black leading-none', entry.uid === currentUid ? 'text-white' : 'text-[#FF6B47]')}>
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
  const { t } = useTranslation();
  const { user, profile, signOut, refreshProfile } = useAuth();
  const [themePreference, setThemePreference] = useState<ThemePreference>(getStoredThemePreference());
  const [themeAccent, setThemeAccent] = useState<ThemeAccent>(getStoredThemeAccent());
  const [audioRate, setAudioRate] = useState(getStoredAudioRate());
  const [appLanguage, setAppLanguage] = useState<AppLanguage>(getStoredLanguage());
  const { tipsEnabled, setTipsEnabled } = useDailyTip();
  const [activeSocialList, setActiveSocialList] = useState<SocialListType | null>(null);
  const [openProfileUid, setOpenProfileUid] = useState<string | null>(null);
  const [usernameDraft, setUsernameDraft] = useState('');
  const [usernameMessage, setUsernameMessage] = useState<string | null>(null);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [leagueUsers, setLeagueUsers] = useState<SocialUserSummary[]>([]);
  const [loadingLeague, setLoadingLeague] = useState(true);
  const [countRefreshKey, setCountRefreshKey] = useState(0);
  const [showOnLeaderboard, setShowOnLeaderboard] = useState(profile?.showOnLeaderboard !== false);
  const [selectedLevel, setSelectedLevel] = useState(profile?.level ?? 'A1');
  const [selectedGoal, setSelectedGoal] = useState<number>(profile?.dailyGoalMinutes ?? 10);
  const realCounts = useRelationshipCounts(profile?.id, countRefreshKey);
  const { query, setQuery, results, loading: searchLoading, error: searchError, recentSearches } = useUserSearch(user?.uid);
  const { balance: creditBalance, loading: creditsLoading } = useCredits();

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
    setStoredLanguage(appLanguage);
    void i18n.changeLanguage(appLanguage);
  }, [appLanguage]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const openStoredProfile = () => {
      const uid = window.sessionStorage.getItem('sprako:social:profileUid');
      if (uid) {
        window.sessionStorage.removeItem('sprako:social:profileUid');
        setOpenProfileUid(uid);
      }
    };

    const openFromEvent = (event: Event) => {
      const uid = (event as CustomEvent<string>).detail;
      if (uid) setOpenProfileUid(uid);
    };

    openStoredProfile();
    window.addEventListener('sprako:open-social-profile', openFromEvent);
    return () => window.removeEventListener('sprako:open-social-profile', openFromEvent);
  }, []);

  useEffect(() => {
    setLoadingLeague(true);
    userApi.leaderboard()
      .then((results) => {
        setLeagueUsers(results.slice(0, 10).map((u) => mapProfileDoc(u.id, u as unknown as Partial<UserProfile>)));
      })
      .catch((err) => console.error('League load failed:', err))
      .finally(() => setLoadingLeague(false));
  }, []);

  const updateProfile = async (fields: Record<string, unknown>) => {
    if (!profile) return;
    try {
      await userApi.updateMe(fields as Parameters<typeof userApi.updateMe>[0]);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleLevelChange = async (level: typeof selectedLevel) => {
    setSelectedLevel(level);
    try {
      await userApi.updateMe({ level });
      await refreshProfile();
      // Reload so tips, learning path, and all level-dependent content refresh
      setTimeout(() => window.location.reload(), 400);
    } catch (error) {
      console.error('Error updating level:', error);
      setSelectedLevel(profile?.level ?? 'A1');
    }
  };

  const handleGoalChange = async (minutes: number) => {
    setSelectedGoal(minutes);
    try {
      await userApi.updateMe({ dailyGoalMinutes: minutes } as Parameters<typeof userApi.updateMe>[0]);
      await refreshProfile();
    } catch (error) {
      console.error('Error updating daily goal:', error);
      setSelectedGoal(profile?.dailyGoalMinutes ?? 10);
    }
  };

  const toggleLeaderboard = async () => {
    const next = !showOnLeaderboard;
    setShowOnLeaderboard(next);
    await updateProfile({ showOnLeaderboard: next });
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
      <div className="mx-auto max-w-3xl space-y-4 p-3 pb-28 sm:p-5 sm:pb-32">

        {/* ── Hero card ── */}
        <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0E2547] to-[#0b1d39] p-4 shadow-lg shadow-[#0E2547]/15 sm:p-5">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setShowAvatarPicker(true)}
                className="group relative block h-20 w-20 rounded-3xl focus:outline-none"
                aria-label="Change avatar"
              >
                <img
                  src={profile.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.id}`}
                  className="h-20 w-20 rounded-3xl border-4 border-white/20 shadow-xl"
                  alt="Profile"
                />
                <span className="absolute inset-0 flex items-center justify-center rounded-3xl bg-black/0 transition-colors group-hover:bg-black/25">
                  <span className="rounded-xl bg-black/60 px-2 py-1 text-[9px] font-black uppercase tracking-widest text-white opacity-0 transition-opacity group-hover:opacity-100">
                    Change
                  </span>
                </span>
              </button>
              <div className="absolute -bottom-2 -right-2 rounded-xl bg-[#C9A24E] p-2 text-[#0E2547] shadow-lg ring-4 ring-[#0E2547]">
                <User size={16} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl font-black tracking-tight text-white sm:text-2xl">{profile.displayName}</h1>
              <p className="mt-1 text-sm font-bold text-[#C9A24E]">
                {profile.username ? `@${profile.username}` : t('profile.chooseUsername')}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-white">
                  {profile.level}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-white">
                  {(profile.xp ?? 0).toLocaleString()} XP
                </span>
                <span className="rounded-full bg-amber-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-amber-300">
                  {t('profile.dayStreak', { count: profile.streak ?? 0 })}
                </span>
                <button
                  type="button"
                  onClick={() => setView?.('credits')}
                  className="flex items-center gap-1 rounded-full bg-indigo-500/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-300 transition-colors hover:bg-indigo-500/30"
                >
                  <Zap size={10} fill="currentColor" />
                  {creditsLoading ? '…' : formatCredits(creditBalance)}
                </button>
              </div>
              <div className="mt-4 grid max-w-sm grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSocialList('followers')}
                  className="rounded-2xl bg-white/10 px-3 py-3 text-center transition-colors hover:bg-white/20"
                >
                  <p className="text-lg font-black text-white">{realCounts.followersCount ?? socialProfile.followersCount}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/60">{t('profile.followers')}</p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSocialList('following')}
                  className="rounded-2xl bg-white/10 px-3 py-3 text-center transition-colors hover:bg-white/20"
                >
                  <p className="text-lg font-black text-white">{realCounts.followingCount ?? socialProfile.followingCount}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/60">{t('profile.following')}</p>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* ── Community (search + suggested) ── */}
        <section className="space-y-3">
          <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('profile.community')}</p>
          <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <UserSearchBar value={query} onChange={setQuery} loading={searchLoading} />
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
          <div className="flex items-center justify-between px-1">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('profile.league')}</p>
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#C9A24E]">
              <Trophy size={12} />
              {t('profile.top10')}
            </div>
          </div>
          <LeagueList currentUid={user.uid} users={leagueUsers} loading={loadingLeague} onOpenProfile={setOpenProfileUid} />
          {!showOnLeaderboard && (
            <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{t('profile.leaderboardHiddenNote')}</p>
              <button
                type="button"
                onClick={() => void toggleLeaderboard()}
                className="text-[10px] font-black uppercase tracking-widest text-[#FF6B47] transition-colors hover:text-[#FF6B47]/70"
              >
                {t('profile.leaderboardRejoin')}
              </button>
            </div>
          )}
        </section>

        {/* ── Connect ── */}
        <section className="space-y-3">
          <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('profile.connect')}</p>
          <div className="grid gap-3 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <SettingBlock
                icon={<AtSign size={18} />}
                title={t('profile.username')}
                description={t('profile.usernameDesc')}
              >
                <div className="flex gap-2">
                  <input
                    value={usernameDraft}
                    onChange={(e) => setUsernameDraft(e.target.value)}
                    placeholder={usernamePlaceholder}
                    className="h-12 min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-950 outline-none focus:border-[#FF6B47] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => void updateUsername()}
                    disabled={!usernameDraft.trim()}
                    className="rounded-2xl bg-[#FF6B47] px-4 text-[10px] font-black uppercase tracking-widest text-white disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800"
                  >
                    {t('common.save')}
                  </button>
                </div>
                {usernameDraft && (
                  <p className="text-xs font-bold text-slate-400 dark:text-slate-500">
                    {t('profile.usernamePreview', { username: cleanUsernameDraft || 'username' })}
                  </p>
                )}
                {usernameMessage && <p className="text-xs font-bold text-[#FF6B47]">{usernameMessage}</p>}
              </SettingBlock>
            </div>

            <div className="space-y-3">
              <InviteFriendCard profile={socialProfile} />
              <ProfileQRCode profile={socialProfile} />
              <button
                type="button"
                onClick={() => setView?.('qr-scanner')}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 text-[10px] font-black uppercase tracking-widest text-white dark:bg-white dark:text-slate-950"
              >
                <QrCode size={15} />
                {t('profile.scanFriendQR')}
              </button>
            </div>
          </div>
        </section>

        {/* ── Learning settings ── */}
        <section className="space-y-3">
          <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('profile.learningSettings')}</p>
          <div className="grid gap-3 md:grid-cols-2">
            <SettingBlock
              icon={<GraduationCap size={18} />}
              title={t('profile.germanLevel')}
              description={t('profile.germanLevelDesc')}
            >
              <div className="grid grid-cols-3 gap-2">
                {CEFR_LEVELS.map((level) => (
                  <button
                    key={level}
                    onClick={() => void handleLevelChange(level)}
                    className={cn(
                      'rounded-2xl border px-3 py-3 text-sm font-black transition-colors',
                      selectedLevel === level
                        ? 'border-[#FF6B47] bg-[#FF6B47] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                    )}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </SettingBlock>

            <SettingBlock
              icon={<Settings2 size={18} />}
              title={t('profile.dailyGoal')}
              description={t('profile.dailyGoalDesc')}
            >
              <div className="grid grid-cols-4 gap-2">
                {DAILY_GOAL_OPTIONS.map((minutes) => (
                  <button
                    key={minutes}
                    onClick={() => void handleGoalChange(minutes)}
                    className={cn(
                      'rounded-2xl border px-3 py-3 text-sm font-black transition-colors',
                      selectedGoal === minutes
                        ? 'border-[#FF6B47] bg-[#FF6B47] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                    )}
                  >
                    {minutes}m
                  </button>
                ))}
              </div>
            </SettingBlock>

            <SettingBlock
              icon={<Volume2 size={18} />}
              title={t('profile.audioSpeed')}
              description={t('profile.audioSpeedDesc')}
            >
              <div className="space-y-3">
                <input
                  type="range"
                  min="0.7"
                  max="1.1"
                  step="0.05"
                  value={audioRate}
                  onChange={(e) => setAudioRate(Number(e.target.value))}
                  className="w-full accent-[#FF6B47]"
                />
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                  <span>{t('profile.slower')}</span>
                  <span>{audioRate.toFixed(2)}x</span>
                  <span>{t('profile.faster')}</span>
                </div>
              </div>
            </SettingBlock>

            <SettingBlock
              icon={<Lightbulb size={18} />}
              title={t('profile.dailyTips')}
              description={t('profile.dailyTipsDesc')}
            >
              <button
                type="button"
                role="switch"
                aria-checked={tipsEnabled}
                onClick={() => setTipsEnabled(!tipsEnabled)}
                className={cn(
                  'relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200',
                  tipsEnabled ? 'bg-[#FF6B47]' : 'bg-slate-200 dark:bg-slate-700',
                )}
              >
                <span
                  className={cn(
                    'pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200',
                    tipsEnabled ? 'translate-x-5' : 'translate-x-0',
                  )}
                />
              </button>
            </SettingBlock>

            <SettingBlock
              icon={<Trophy size={18} />}
              title={t('profile.leaderboardVisibility')}
              description={t('profile.leaderboardVisibilityDesc')}
            >
              <button
                type="button"
                role="switch"
                aria-checked={showOnLeaderboard}
                onClick={() => void toggleLeaderboard()}
                className={cn(
                  'relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200',
                  showOnLeaderboard ? 'bg-[#FF6B47]' : 'bg-slate-200 dark:bg-slate-700',
                )}
              >
                <span
                  className={cn(
                    'pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200',
                    showOnLeaderboard ? 'translate-x-5' : 'translate-x-0',
                  )}
                />
              </button>
            </SettingBlock>

            <SettingBlock
              icon={themePreference === 'dark' || themePreference === 'obsidian' ? <MoonStar size={18} /> : <SunMedium size={18} />}
              title={t('profile.appearance')}
              description={t('profile.appearanceDesc')}
              className="md:col-span-2"
            >
              <div className="grid grid-cols-5 gap-1.5">
                {([
                  { id: 'light',    label: t('profile.themes.light'),   preview: 'bg-white border-slate-200' },
                  { id: 'paper',    label: t('profile.themes.paper'),   preview: 'bg-[#F5F0E8] border-[#DDD4C2]' },
                  { id: 'dark',     label: t('profile.themes.dark'),    preview: 'bg-slate-900 border-slate-700' },
                  { id: 'obsidian', label: t('profile.themes.void'),    preview: 'bg-[#06080F] border-slate-800' },
                  { id: 'system',   label: t('profile.themes.auto'),    preview: 'bg-gradient-to-br from-white to-slate-900 border-slate-300' },
                ] as { id: ThemePreference; label: string; preview: string }[]).map(({ id, label, preview }) => (
                  <button
                    key={id}
                    onClick={() => setThemePreference(id)}
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    <div className={cn(
                      'w-full aspect-video rounded-xl border-2 transition-all',
                      preview,
                      themePreference === id
                        ? 'border-[#FF6B47] ring-2 ring-[#FF6B47]/30 scale-105'
                        : 'opacity-70 group-hover:opacity-100',
                    )} />
                    <span className={cn(
                      'text-[10px] font-black uppercase tracking-wider transition-colors',
                      themePreference === id ? 'text-[#FF6B47]' : 'text-slate-400 dark:text-slate-500',
                    )}>
                      {label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-2 pt-1">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{t('profile.accentColour')}</p>
                <div className="flex gap-3">
                  {([
                    { id: 'indigo',  label: t('profile.accents.indigo'),  hex: '#6366F1' },
                    { id: 'violet',  label: t('profile.accents.violet'),  hex: '#8B5CF6' },
                    { id: 'emerald', label: t('profile.accents.emerald'), hex: '#10B981' },
                    { id: 'amber',   label: t('profile.accents.amber'),   hex: '#F59E0B' },
                  ] as { id: ThemeAccent; label: string; hex: string }[]).map(({ id, label, hex }) => (
                    <button
                      key={id}
                      onClick={() => setThemeAccent(id)}
                      title={label}
                      className={cn(
                        'relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all',
                        themeAccent === id
                          ? 'border-slate-900 dark:border-white scale-110 ring-2 ring-offset-2 ring-slate-300 dark:ring-slate-700'
                          : 'border-transparent hover:scale-105',
                      )}
                      style={{ backgroundColor: hex }}
                    >
                      {themeAccent === id && <Check size={14} className="text-white" strokeWidth={3} />}
                    </button>
                  ))}
                </div>
              </div>
            </SettingBlock>
            <SettingBlock
              icon={<Globe size={18} />}
              title={t('profile.language')}
              description={t('profile.languageDesc')}
            >
              <div className="grid grid-cols-2 gap-2">
                {(['en', 'de'] as AppLanguage[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setAppLanguage(lang)}
                    className={cn(
                      'rounded-2xl border px-3 py-3 text-sm font-black transition-colors',
                      appLanguage === lang
                        ? 'border-[#FF6B47] bg-[#FF6B47] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                    )}
                  >
                    {t(`profile.languages.${lang}`)}
                  </button>
                ))}
              </div>
            </SettingBlock>
          </div>
        </section>

        <AIProviderStatusCard />

        <CreditStatusCard onBuyCredits={() => setView?.('credits')} />

        {/* ── Legal ── */}
        <section className="space-y-3">
          <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('profile.legal')}</p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setView?.('privacy-policy')}
              className="flex w-full items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/60"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-indigo-50 p-3 dark:bg-indigo-950/40">
                  <Shield size={18} className="text-indigo-500 dark:text-indigo-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-slate-800 dark:text-slate-100">{t('profile.privacyPolicy')}</p>
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{t('profile.privacyPolicyDesc')}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-400 dark:text-slate-600" />
            </button>
            <button
              onClick={() => setView?.('terms-of-service')}
              className="flex w-full items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/60"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
                  <FileText size={18} className="text-slate-500 dark:text-slate-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-slate-800 dark:text-slate-100">{t('profile.termsOfService')}</p>
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{t('profile.termsOfServiceDesc')}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-400 dark:text-slate-600" />
            </button>
          </div>
        </section>

        {/* ── Account ── */}
        <section className="space-y-3">
          <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('profile.account')}</p>
          <div className="flex flex-col gap-3">
            <InstallAppButton variant="settings" />
            <button
              onClick={() => signOut()}
              className="flex w-full items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 text-rose-600 shadow-sm transition-colors hover:bg-rose-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-rose-950/20"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-rose-50 p-3 dark:bg-rose-950/40">
                  <LogOut size={18} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-black">{t('profile.signOut')}</p>
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{profile.email}</p>
                </div>
              </div>
            </button>
            <DeleteAccountSection />
          </div>
        </section>
      </div>

      {openProfileUid && (
        <UserProfileModal
          uid={openProfileUid}
          onClose={() => {
            setOpenProfileUid(null);
            setCountRefreshKey((k) => k + 1);
          }}
          onOpenProfile={setOpenProfileUid}
          onLearnWords={setView ? () => { setOpenProfileUid(null); setView('srs'); } : undefined}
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
