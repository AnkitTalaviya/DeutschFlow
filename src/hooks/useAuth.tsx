import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { authClient, signInWithGoogle as apiSignInWithGoogle, signOut as apiSignOut } from '../lib/api/auth';
import { clearUserScopedStorage, syncStorageOwner } from '../lib/storage/userScopedStorage';
import { userApi } from '../lib/api/index';
import { ApiError } from '../lib/api/client';
import { DEFAULT_AI_PROFILE_METADATA } from '../lib/ai/types';
import { CURRENT_TOS_VERSION } from '../lib/tos';
import type { UserProfile } from '../types';

// ── AppUser — drop-in for Firebase's User with uid ────────────────────────
export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: AppUser | null;
  profile: UserProfile | null;
  loading: boolean;
  authError: string | null;
  /**
   * Set when the profile fetch failed for a reason other than "not created yet".
   * Distinct from `profile === null`, which is also the normal state for a
   * brand-new account — conflating the two dropped a signed-in user onto the
   * consent gate permanently after one transient 500.
   */
  profileError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  acceptTos: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user:             null,
  profile:          null,
  loading:          true,
  authError:        null,
  profileError:     null,
  clearAuthError:   () => {},
  signInWithGoogle: async () => {},
  signOut:          async () => {},
  acceptTos:        async () => {},
  refreshProfile:   async () => {},
});

function mapSessionUser(u: { id: string; email: string; name: string; image?: string | null }): AppUser {
  return {
    uid:         u.id,
    email:       u.email ?? null,
    displayName: u.name || null,
    photoURL:    u.image ?? null,
  };
}

function buildUserProfile(
  apiProfile: Awaited<ReturnType<typeof userApi.me>>,
  appUser: AppUser,
): UserProfile {
  return {
    id:                  apiProfile.id,
    email:               appUser.email ?? '',
    username:            apiProfile.username ?? undefined,
    usernameLower:       apiProfile.username?.toLowerCase() ?? undefined,
    searchableName:      apiProfile.displayName?.toLowerCase() ?? undefined,
    usernameLocked:      Boolean(apiProfile.username),
    onboardingCompleted: Boolean(apiProfile.onboardingCompleted) || localStorage.getItem(`sprako:onboarding:${apiProfile.id}`) === 'done',
    showOnLeaderboard:   apiProfile.showOnLeaderboard !== false,
    displayName:         apiProfile.displayName ?? appUser.displayName ?? 'New Learner',
    photoURL:            apiProfile.photoURL ?? appUser.photoURL ?? '',
    level:               apiProfile.level ?? 'A1',
    xp:                  apiProfile.xp ?? 0,
    streak:              apiProfile.streak ?? 0,
    lastStudyDate:       apiProfile.lastStudyDate ?? '',
    lastActive:          apiProfile.updatedAt ?? new Date().toISOString(),
    badges:              [],
    dailyGoalMinutes:    (apiProfile.dailyGoal as UserProfile['dailyGoalMinutes']) ?? 10,
    following:           [],
    followers:           [],
    followersCount:      0,
    followingCount:      0,
    todayWords:          [],
    completedGrammarTopics: [],
    createdAt:           apiProfile.createdAt,
    tosAcceptedAt:       apiProfile.tosAcceptedAt ?? null,
    tosVersion:          apiProfile.tosVersion ?? null,
    ...DEFAULT_AI_PROFILE_METADATA,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = authClient.useSession();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const profilePollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Stable primitive — changes only when the signed-in user actually switches
  const sessionUserId = session.data?.user?.id ?? null;
  // Only show "loading" when we have no cached session data yet OR the initial
  // profile fetch hasn't completed. This prevents hooks from firing before ToS
  // is checked — without it, hooks would call APIs and get 403 TOS_REQUIRED
  // when the user needs to accept an updated policy.
  const loading = (session.isPending && !session.data) || profileLoading;

  // Memoized so consumers get a stable object reference between renders;
  // only recreated when the user ID changes (not on every authClient render tick)
  const user = useMemo<AppUser | null>(
    () => {
      const su = session.data?.user;
      return su ? mapSessionUser(su as Parameters<typeof mapSessionUser>[0]) : null;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sessionUserId],
  );

  // Always-current ref so loadProfile never closes over a stale session object
  const sessionRef = useRef(session);
  sessionRef.current = session;

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const loadProfile = useCallback(async () => {
    const su = sessionRef.current.data?.user ?? null;
    if (!su) {
      setProfile(null);
      return;
    }
    try {
      const appUser = mapSessionUser(su as Parameters<typeof mapSessionUser>[0]);
      const apiProfile = await userApi.me();
      setProfile((prev) => {
        const next = buildUserProfile(apiProfile, appUser);
        // Return the same reference when UI-relevant fields are unchanged so that
        // context consumers (e.g. SuggestedFriends) don't re-render needlessly.
        if (
          prev &&
          prev.xp                  === next.xp &&
          prev.streak              === next.streak &&
          prev.level               === next.level &&
          prev.displayName         === next.displayName &&
          prev.photoURL            === next.photoURL &&
          prev.tosAcceptedAt       === next.tosAcceptedAt &&
          prev.onboardingCompleted === next.onboardingCompleted &&
          prev.showOnLeaderboard   === next.showOnLeaderboard &&
          prev.dailyGoalMinutes    === next.dailyGoalMinutes &&
          prev.username            === next.username
        ) {
          return prev;
        }
        return next;
      });
      setProfileError(null);
    } catch (err) {
      // A 404 is normal: the profile may not exist yet for a brand-new user, and
      // the server auto-creates it on GET /me. Anything else means we genuinely
      // could not load it — record that, because leaving profile null silently
      // drops the user onto the consent gate with no way past it.
      const status = err instanceof ApiError ? err.status : 0;
      if (status !== 404) {
        setProfileError(err instanceof Error ? err.message : 'Could not load your profile.');
      }
    }
  }, []); // No object deps — reads latest session via ref

  useEffect(() => {
    if (!sessionUserId) {
      setProfile(null);
      setProfileLoading(false); // signed out — nothing to load
      if (profilePollRef.current) {
        clearInterval(profilePollRef.current);
        profilePollRef.current = null;
      }
      return;
    }

    // Catches the case sign-out cannot: a session that simply expired, where
    // nobody ever signed out and the next learner just signs in on top of the
    // leftovers. Runs before the gates open, so no screen has read storage yet.
    syncStorageOwner(sessionUserId);

    let cancelled = false;
    setProfileLoading(true);

    // Initial load: clear profileLoading once the first fetch settles (success or error).
    // The 60s background poll does NOT set profileLoading so the app stays mounted.
    void loadProfile().finally(() => {
      if (!cancelled) setProfileLoading(false);
    });

    // Poll profile every 60 seconds to pick up XP/streak changes from backend
    profilePollRef.current = setInterval(() => { void loadProfile(); }, 60_000);

    return () => {
      cancelled = true;
      if (profilePollRef.current) {
        clearInterval(profilePollRef.current);
        profilePollRef.current = null;
      }
    };
  }, [sessionUserId, loadProfile]); // stable string — never loops

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await apiSignInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed. Please try again.');
    }
  }, []);

  const signOut = useCallback(async () => {
    // Clear local data FIRST, before anything that can hang or fail.
    //
    // The reload throws away React state, but browser storage outlives it —
    // without this the next person on the device inherits the previous learner's
    // drafts, exam plan, search history and daily XP budget. Doing it after the
    // network call meant a slow or unreachable server left the data sitting
    // there, and someone who gave up and closed the tab mid-request never got
    // cleaned up at all. Wiping first is synchronous and cannot fail; ending the
    // server session is the part allowed to be best-effort.
    clearUserScopedStorage();
    setProfile(null);

    try {
      await apiSignOut();
    } catch { /* the cookie still expires below, and the local data is already gone */ }

    window.location.reload();
  }, []);

  const acceptTos = useCallback(async () => {
    await userApi.acceptTos(CURRENT_TOS_VERSION);
    // Optimistically update local profile so the gate disappears instantly
    setProfile((prev) => prev
      ? { ...prev, tosAcceptedAt: new Date().toISOString(), tosVersion: CURRENT_TOS_VERSION }
      : prev
    );
  }, []);

  const contextValue = useMemo(
    () => ({ user, profile, loading, authError, profileError, clearAuthError, signInWithGoogle, signOut, acceptTos, refreshProfile: loadProfile }),
    [user, profile, loading, authError, profileError, clearAuthError, signInWithGoogle, signOut, acceptTos, loadProfile],
  );

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
