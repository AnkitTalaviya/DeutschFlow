import { useEffect, useState, type ReactNode } from 'react';
import {
  Eye,
  GraduationCap,
  LogOut,
  MoonStar,
  Settings2,
  SunMedium,
  Trophy,
  User,
  UserSearch,
  Volume2,
} from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';

import { DAILY_GOAL_OPTIONS, CEFR_LEVELS } from '../data/cefrLevels';
import { useAuth } from '../hooks/useAuth';
import { db, signOut } from '../lib/firebase';
import { profileToSocialSummary } from '../lib/social/followService';
import type { SocialListType } from '../lib/social/socialTypes';
import {
  applyThemePreference,
  getStoredAudioRate,
  getStoredThemePreference,
  setStoredAudioRate,
  setStoredThemePreference,
  type ThemePreference,
} from '../lib/preferences';
import { cn } from '../lib/utils';
import { AIProviderStatusCard } from './AIProviderStatusCard';
import { Social, type SocialTab } from './Social';
import { SocialListPage } from './social/SocialListPage';
import { UserProfileModal } from './social/UserProfileModal';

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
        <div className="rounded-2xl bg-slate-100 p-3 text-slate-700 dark:bg-slate-700 dark:text-slate-200">{icon}</div>
        <div>
          <h3 className="text-sm font-black text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function Profile() {
  const { profile } = useAuth();
  const [themePreference, setThemePreference] = useState<ThemePreference>(getStoredThemePreference());
  const [audioRate, setAudioRate] = useState(getStoredAudioRate());
  const [activeSocialList, setActiveSocialList] = useState<SocialListType | null>(null);
  const [activeSocialPage, setActiveSocialPage] = useState<SocialTab | null>(null);
  const [openProfileUid, setOpenProfileUid] = useState<string | null>(null);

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
    setStoredAudioRate(audioRate);
  }, [audioRate]);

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

  const updateProfile = async (fields: Record<string, unknown>) => {
    if (!profile) {
      return;
    }

    try {
      await updateDoc(doc(db, 'users', profile.id), fields);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!profile) {
    return null;
  }

  const socialProfile = profileToSocialSummary(profile);

  if (activeSocialList) {
    return (
      <SocialListPage
        profile={socialProfile}
        type={activeSocialList}
        currentUid={profile.id}
        onBack={() => setActiveSocialList(null)}
        onOpenProfile={(uid) => {
          setOpenProfileUid(uid);
          setActiveSocialList(null);
        }}
      />
    );
  }

  if (activeSocialPage) {
    return (
      <Social
        initialTab={activeSocialPage}
        lockedTab
        onBack={() => setActiveSocialPage(null)}
      />
    );
  }

  return (
    <>
      <div className="mx-auto max-w-3xl space-y-6 p-4 pb-28 sm:p-6 sm:pb-32">
      <header className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <div className="relative">
            <img
              src={profile.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.id}`}
              className="h-24 w-24 rounded-[2rem] border-4 border-white shadow-xl dark:border-slate-800"
              alt="Profile"
            />
            <div className="absolute -bottom-2 -right-2 rounded-xl bg-indigo-600 p-2 text-white shadow-lg ring-4 ring-white dark:ring-slate-900">
              <User size={16} />
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">{profile.displayName}</h1>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                {profile.level}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {(profile.xp ?? 0).toLocaleString()} XP
              </span>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
                {profile.streak ?? 0} day streak
              </span>
            </div>
            <div className="mt-5 grid max-w-sm grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setActiveSocialList('followers')}
                className="rounded-2xl bg-slate-50 px-3 py-3 text-center transition-colors hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-indigo-950/30"
              >
                <p className="text-lg font-black text-slate-950 dark:text-white">{socialProfile.followersCount}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Followers</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveSocialList('following')}
                className="rounded-2xl bg-slate-50 px-3 py-3 text-center transition-colors hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-indigo-950/30"
              >
                <p className="text-lg font-black text-slate-950 dark:text-white">{socialProfile.followingCount}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Following</p>
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="space-y-3">
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Friends</p>
        <div className="grid gap-3 rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveSocialPage('people')}
            className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-left transition-colors hover:bg-indigo-50 dark:bg-slate-950 dark:hover:bg-indigo-950/30"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white">
              <UserSearch size={19} />
            </span>
            <span>
              <span className="block text-sm font-black text-slate-900 dark:text-white">People Search</span>
              <span className="mt-1 block text-xs font-medium text-slate-500 dark:text-slate-400">Find learners and follow them.</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSocialPage('league')}
            className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-left transition-colors hover:bg-amber-50 dark:bg-slate-950 dark:hover:bg-amber-950/20"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-white">
              <Trophy size={19} />
            </span>
            <span>
              <span className="block text-sm font-black text-slate-900 dark:text-white">League</span>
              <span className="mt-1 block text-xs font-medium text-slate-500 dark:text-slate-400">Open XP ranking on its own page.</span>
            </span>
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Learning settings</p>
        <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <SettingBlock
            icon={<GraduationCap size={18} />}
            title="German level"
            description="This controls grammar suggestions, flashcard defaults, stories, and daily recommendations."
          >
            <div className="grid grid-cols-3 gap-2">
              {CEFR_LEVELS.map((level) => (
                <button
                  key={level}
                  onClick={() => void updateProfile({ level })}
                  className={cn(
                    'rounded-2xl border px-3 py-3 text-sm font-black transition-colors',
                    profile.level === level
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                  )}
                >
                  {level}
                </button>
              ))}
            </div>
          </SettingBlock>

          <div className="h-px bg-slate-100 dark:bg-slate-800" />

          <SettingBlock
            icon={<Settings2 size={18} />}
            title="Daily goal"
            description="Used by the dashboard plan and daily progress tracking."
          >
            <div className="grid grid-cols-4 gap-2">
              {DAILY_GOAL_OPTIONS.map((minutes) => (
                <button
                  key={minutes}
                  onClick={() => void updateProfile({ dailyGoalMinutes: minutes })}
                  className={cn(
                    'rounded-2xl border px-3 py-3 text-sm font-black transition-colors',
                    (profile.dailyGoalMinutes ?? 10) === minutes
                      ? 'border-slate-950 bg-slate-950 text-white dark:border-indigo-500 dark:bg-indigo-500'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                  )}
                >
                  {minutes}m
                </button>
              ))}
            </div>
          </SettingBlock>

          <div className="h-px bg-slate-100 dark:bg-slate-800" />

          <SettingBlock
            icon={<Volume2 size={18} />}
            title="Audio speed"
            description="Affects speech playback for words, phrases, and examples across the app."
          >
            <div className="space-y-3">
              <input
                type="range"
                min="0.7"
                max="1.1"
                step="0.05"
                value={audioRate}
                onChange={(event) => setAudioRate(Number(event.target.value))}
                className="w-full accent-indigo-600"
              />
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                <span>Slower</span>
                <span>{audioRate.toFixed(2)}x</span>
                <span>Faster</span>
              </div>
            </div>
          </SettingBlock>

          <div className="h-px bg-slate-100 dark:bg-slate-800" />

          <SettingBlock
            icon={themePreference === 'dark' ? <MoonStar size={18} /> : <SunMedium size={18} />}
            title="Theme"
            description="Choose between light, dark, or follow the system appearance."
          >
            <div className="grid grid-cols-3 gap-2">
              {(['light', 'dark', 'system'] as ThemePreference[]).map((option) => (
                <button
                  key={option}
                  onClick={() => setThemePreference(option)}
                  className={cn(
                    'rounded-2xl border px-3 py-3 text-sm font-black capitalize transition-colors',
                    themePreference === option
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </SettingBlock>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Eye size={18} />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white">Share daily words</h3>
                <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                  Let mutual friends see your daily vocabulary highlights.
                </p>
              </div>
            </div>
            <button
              onClick={() => void updateProfile({ allowFriendsToSeeVocab: !(profile.allowFriendsToSeeVocab ?? true) })}
              className={cn(
                'rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] transition-colors',
                profile.allowFriendsToSeeVocab ?? true
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
              )}
            >
              {(profile.allowFriendsToSeeVocab ?? true) ? 'On' : 'Off'}
            </button>
          </div>
        </div>
      </section>

      <AIProviderStatusCard />

      <section className="space-y-3">
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Account</p>
        <button
          onClick={() => signOut()}
          className="flex w-full items-center justify-between rounded-[2rem] border border-slate-200 bg-white p-5 text-rose-600 shadow-sm transition-colors hover:bg-rose-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-rose-950/20"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-rose-50 p-3 dark:bg-rose-950/40">
              <LogOut size={18} />
            </div>
            <div className="text-left">
              <p className="text-sm font-black">Sign out</p>
            </div>
          </div>
        </button>
      </section>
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
