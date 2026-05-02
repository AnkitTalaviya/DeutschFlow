import { useEffect, useState, type ReactNode } from 'react';
import {
  AtSign,
  Eye,
  GraduationCap,
  LogOut,
  MapPin,
  MoonStar,
  QrCode,
  School,
  Settings2,
  ShieldCheck,
  SunMedium,
  Trophy,
  User,
  UserSearch,
  Volume2,
} from 'lucide-react';
import { COLLECTIONS, DATABASE_ID, databases } from '../lib/appwrite';

import { DAILY_GOAL_OPTIONS, CEFR_LEVELS } from '../data/cefrLevels';
import { useAuth } from '../hooks/useAuth';
import { profileToSocialSummary } from '../lib/social/followService';
import { changeUsernameOnce, normalizeUsername, suggestUsernameFromIdentity, validateUsername } from '../lib/social/usernameService';
import type { SocialListType } from '../lib/social/socialTypes';
import type { AppView } from '../types';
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
import { InviteFriendCard } from './social/InviteFriendCard';
import { ProfileQRCode } from './social/ProfileQRCode';
import { SocialListPage } from './social/SocialListPage';
import { UserProfileModal } from './social/UserProfileModal';
import { DeleteAccountSection } from './settings/DeleteAccountSection';
import { AvatarPicker } from './settings/AvatarPicker';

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

export function Profile({ setView }: { setView?: (view: AppView) => void } = {}) {
  const { profile, signOut } = useAuth();
  const [themePreference, setThemePreference] = useState<ThemePreference>(getStoredThemePreference());
  const [audioRate, setAudioRate] = useState(getStoredAudioRate());
  const [activeSocialList, setActiveSocialList] = useState<SocialListType | null>(null);
  const [activeSocialPage, setActiveSocialPage] = useState<SocialTab | null>(null);
  const [openProfileUid, setOpenProfileUid] = useState<string | null>(null);
  const [usernameDraft, setUsernameDraft] = useState('');
  const [usernameMessage, setUsernameMessage] = useState<string | null>(null);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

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
      await databases.updateDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, documentId: profile.id, data: fields });
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!profile) {
    return null;
  }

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
      await changeUsernameOnce({
        uid: profile.id,
        currentUsername: profile.username,
        nextUsername: cleanUsernameDraft,
      });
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
            <button
              type="button"
              onClick={() => setShowAvatarPicker(true)}
              className="group relative block h-24 w-24 rounded-[2rem] focus:outline-none"
              aria-label="Change avatar"
            >
              <img
                src={profile.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.id}`}
                className="h-24 w-24 rounded-[2rem] border-4 border-white shadow-xl dark:border-slate-800"
                alt="Profile"
              />
              <span className="absolute inset-0 flex items-center justify-center rounded-[2rem] bg-black/0 transition-colors group-hover:bg-black/20">
                <span className="rounded-xl bg-black/60 px-2 py-1 text-[9px] font-black uppercase tracking-widest text-white opacity-0 transition-opacity group-hover:opacity-100">
                  Change
                </span>
              </span>
            </button>
            <div className="absolute -bottom-2 -right-2 rounded-xl bg-indigo-600 p-2 text-white shadow-lg ring-4 ring-white dark:ring-slate-900">
              <User size={16} />
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">{profile.displayName}</h1>
            <p className="mt-1 text-sm font-bold text-indigo-600 dark:text-indigo-300">
              {profile.username ? `@${profile.username}` : 'Choose your username'}
            </p>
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
            onClick={() => (setView ? setView('find-friends') : setActiveSocialPage('people'))}
            className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-left transition-colors hover:bg-indigo-50 dark:bg-slate-950 dark:hover:bg-indigo-950/30"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white">
              <UserSearch size={19} />
            </span>
            <span>
              <span className="block text-sm font-black text-slate-900 dark:text-white">People Search</span>
              <span className="mt-1 block text-xs font-medium text-slate-500 dark:text-slate-400">Find learners, invite friends, and scan QR codes.</span>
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
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Social identity</p>
        <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <SettingBlock
              icon={<AtSign size={18} />}
              title="Username"
              description="Set the handle people use to find you. We suggest one, but you choose the final username."
            >
              <div className="flex gap-2">
                <input
                  value={usernameDraft}
                  onChange={(event) => setUsernameDraft(event.target.value)}
                  placeholder={usernamePlaceholder}
                  className="h-12 min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-950 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => void updateUsername()}
                  disabled={!usernameDraft.trim()}
                  className="rounded-2xl bg-indigo-600 px-4 text-[10px] font-black uppercase tracking-widest text-white disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800"
                >
                  Save
                </button>
              </div>
              {usernameDraft && (
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Preview: @{cleanUsernameDraft || 'username'}
                </p>
              )}
              {usernameMessage && <p className="text-xs font-bold text-indigo-600 dark:text-indigo-300">{usernameMessage}</p>}
            </SettingBlock>

            <div className="h-px bg-slate-100 dark:bg-slate-800" />

            <SettingBlock
              icon={<School size={18} />}
              title="Discovery details"
              description="Optional fields used for friend suggestions."
            >
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="relative">
                  <School size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                  <input
                    defaultValue={profile.university ?? ''}
                    onBlur={(event) => void updateProfile({ university: event.target.value.trim(), updatedAt: new Date().toISOString() })}
                    placeholder="University"
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm font-bold outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950"
                  />
                </label>
                <label className="relative">
                  <MapPin size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                  <input
                    defaultValue={profile.city ?? ''}
                    onBlur={(event) => void updateProfile({ city: event.target.value.trim(), updatedAt: new Date().toISOString() })}
                    placeholder="City"
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm font-bold outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950"
                  />
                </label>
              </div>
            </SettingBlock>

            <div className="h-px bg-slate-100 dark:bg-slate-800" />

            <SettingBlock
              icon={<ShieldCheck size={18} />}
              title="Privacy"
              description="Control how people can find you and what they can see."
            >
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  ['allowEmailSearch', 'Email search', profile.allowEmailSearch ?? false],
                  ['showStatsPublicly', 'Show stats', profile.showStatsPublicly ?? true],
                  ['showFollowersList', 'Followers list', profile.showFollowersList ?? true],
                  ['showFollowingList', 'Following list', profile.showFollowingList ?? true],
                ].map(([field, label, enabled]) => (
                  <button
                    key={field as string}
                    type="button"
                    onClick={() => void updateProfile({ [field as string]: !(enabled as boolean), updatedAt: new Date().toISOString() })}
                    className={cn(
                      'flex min-h-12 items-center justify-between rounded-2xl border px-4 text-left text-xs font-black uppercase tracking-widest transition-colors',
                      enabled
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-950/20 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-500',
                    )}
                  >
                    <span>{label as string}</span>
                    <span>{enabled ? 'On' : 'Off'}</span>
                  </button>
                ))}
              </div>
            </SettingBlock>
          </div>

          <div className="space-y-4">
            <InviteFriendCard profile={socialProfile} />
            <ProfileQRCode profile={socialProfile} />
            <button
              type="button"
              onClick={() => setView?.('qr-scanner')}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 text-[10px] font-black uppercase tracking-widest text-white dark:bg-white dark:text-slate-950"
            >
              <QrCode size={15} />
              Scan friend QR
            </button>
          </div>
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
        <div className="flex flex-col gap-3">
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
          <DeleteAccountSection />
        </div>
      </section>
      </div>

      {openProfileUid && (
        <UserProfileModal
          uid={openProfileUid}
          onClose={() => setOpenProfileUid(null)}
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
