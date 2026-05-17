import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import type { Models, RealtimeSubscription } from 'appwrite';

import { account, COLLECTIONS, DATABASE_ID, databases, OAuthProvider, Permission, realtime, Role, persistSession, restoreSession, clearSession } from '../lib/appwrite';
import { parseJsonArray, stringifyJson } from '../lib/appwrite/json';
import { buildMobileOAuth2TokenUrl, getOAuthRedirectUrl, readMobileOAuthCallback } from '../lib/appwrite/oauth';
import { getLocalISODate, getShiftedLocalISODate } from '../lib/date';
import { buildInitialUsernameFields, buildMissingUsernameFields, normalizeSearchText } from '../lib/social/usernameService';
import { DEFAULT_AI_PROFILE_METADATA } from '../lib/ai/types';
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
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  authError: null,
  clearAuthError: () => {},
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

function mapAppwriteUser(u: Models.User<Models.Preferences>): AppUser {
  return {
    uid: u.$id,
    email: u.email ?? null,
    displayName: u.name || null,
    photoURL: (u.prefs as Record<string, string>)?.photoURL ?? null,
  };
}

async function createDefaultProfile(user: AppUser): Promise<Omit<UserProfile, 'id'>> {
  const now = new Date().toISOString();
  const usernameFields = await buildInitialUsernameFields({
    uid: user.uid,
    displayName: user.displayName,
    email: user.email,
  });

  return {
    email: user.email ?? '',
    ...usernameFields,
    onboardingCompleted: false,
    displayName: user.displayName ?? 'New Learner',
    photoURL: user.photoURL ?? '',
    level: 'A1',
    xp: 0,
    streak: 0,
    dailyGoalMinutes: 10,
    lastActive: now,
    lastStudyDate: '',
    badges: [],
    following: [],
    followers: [],
    followersCount: 0,
    followingCount: 0,
    todayWords: [],
    ...DEFAULT_AI_PROFILE_METADATA,
  };
}

function prepareProfileForAppwrite(profile: Omit<UserProfile, 'id'>) {
  const data: Record<string, unknown> = {
    ...profile,
    todayWords: stringifyJson(profile.todayWords),
  };

  for (const [key, value] of Object.entries(data)) {
    if (value === null || typeof value === 'undefined') {
      delete data[key];
    }
  }

  return data;
}

function normalizeProfile(raw: Record<string, unknown>, uid: string): UserProfile {
  const displayName = typeof raw.displayName === 'string' ? raw.displayName : 'New Learner';
  const username = typeof raw.username === 'string' ? raw.username : undefined;

  return {
    id: uid,
    email: typeof raw.email === 'string' ? raw.email : '',
    username,
    usernameLower: typeof raw.usernameLower === 'string' ? raw.usernameLower : username,
    searchableName: typeof raw.searchableName === 'string' ? raw.searchableName : normalizeSearchText(displayName),
    usernameLocked: Boolean(raw.usernameLocked),
    onboardingCompleted: Boolean(raw.onboardingCompleted),
    inviteCode: typeof raw.inviteCode === 'string' ? raw.inviteCode : undefined,
    inviteLink: typeof raw.inviteLink === 'string' ? raw.inviteLink : undefined,
    displayName,
    photoURL: typeof raw.photoURL === 'string' ? raw.photoURL : '',
    level: (raw.level as UserProfile['level']) ?? 'A1',
    xp: typeof raw.xp === 'number' ? raw.xp : 0,
    streak: (() => {
      const rawStreak = typeof raw.streak === 'number' ? raw.streak : 0;
      const lastStudyDate = typeof raw.lastStudyDate === 'string' ? raw.lastStudyDate : '';
      if (!lastStudyDate) return rawStreak;
      const isActiveStreak =
        lastStudyDate === getLocalISODate() || lastStudyDate === getShiftedLocalISODate(-1);
      return isActiveStreak ? rawStreak : 0;
    })(),
    dailyGoalMinutes: (raw.dailyGoalMinutes as UserProfile['dailyGoalMinutes']) ?? 10,
    lastActive: typeof raw.lastActive === 'string' ? raw.lastActive : new Date().toISOString(),
    lastStudyDate: typeof raw.lastStudyDate === 'string' ? raw.lastStudyDate : '',
    badges: Array.isArray(raw.badges) ? raw.badges as string[] : [],
    following: Array.isArray(raw.following) ? raw.following as string[] : [],
    followers: Array.isArray(raw.followers) ? raw.followers as string[] : [],
    followersCount: typeof raw.followersCount === 'number' ? raw.followersCount : 0,
    followingCount: typeof raw.followingCount === 'number' ? raw.followingCount : 0,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : undefined,
    todayWords: parseJsonArray<UserProfile['todayWords'][number]>(raw.todayWords),
    completedGrammarTopics: parseJsonArray<string>(raw.completedGrammarTopics),
    // AI provider metadata
    selectedAIProvider: raw.selectedAIProvider as UserProfile['selectedAIProvider'],
    selectedAIModel: typeof raw.selectedAIModel === 'string' ? raw.selectedAIModel : null,
    aiConnectionMode: (raw.aiConnectionMode as UserProfile['aiConnectionMode']) ?? 'none',
    hasAIConfigured: Boolean(raw.hasAIConfigured),
    hasGeminiConfigured: Boolean(raw.hasGeminiConfigured),
    numberOfKeys: typeof raw.numberOfKeys === 'number' ? raw.numberOfKeys : 0,
    defaultProvider: (raw.defaultProvider as UserProfile['defaultProvider']) ?? null,
    fallbackEnabled: typeof raw.fallbackEnabled === 'boolean' ? raw.fallbackEnabled : true,
    skippedAISetup: Boolean(raw.skippedAISetup),
    aiValidationState: raw.aiValidationState as UserProfile['aiValidationState'],
    aiValidationMessage: typeof raw.aiValidationMessage === 'string' ? raw.aiValidationMessage : null,
    aiLastValidatedAt: typeof raw.aiLastValidatedAt === 'string' ? raw.aiLastValidatedAt : null,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const subRef = useRef<RealtimeSubscription | null>(null);
  const processedOAuthUrlsRef = useRef(new Set<string>());
  const userRef = useRef<AppUser | null>(null);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const loadProfile = useCallback(async (uid: string, appUser: AppUser) => {
    try {
      const doc = await databases.getDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.users,
        documentId: uid,
      });
      const raw = doc as unknown as Record<string, unknown>;
      const normalized = normalizeProfile(raw, uid);
      setProfile(normalized);

      const hasUsername = Boolean(normalized.username);
      const needsUsernameBackfill = hasUsername && (!raw.usernameLower || !raw.inviteCode);
      const needsProfileBackfill = !raw.searchableName || !raw.createdAt || needsUsernameBackfill;

      if (needsProfileBackfill) {
        buildMissingUsernameFields({
          uid,
          displayName: normalized.displayName,
          email: normalized.email,
          currentUsername: normalized.username,
          inviteCode: normalized.inviteCode,
          createdAt: normalized.createdAt,
        })
          .then((fields) =>
            databases.updateDocument({
              databaseId: DATABASE_ID,
              collectionId: COLLECTIONS.users,
              documentId: uid,
              data: fields,
            }),
          )
          .catch((metadataError) => {
            console.warn('Could not backfill social profile fields:', metadataError);
          });
      }
    } catch (err: any) {
      if (err?.code === 404) {
        // First sign-in — create the profile document
        const defaults = await createDefaultProfile(appUser);
        await databases.createDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.users,
          documentId: uid,
          data: prepareProfileForAppwrite(defaults),
          permissions: [
            Permission.read(Role.users()),
            Permission.update(Role.user(uid)),
            Permission.delete(Role.user(uid)),
          ],
        });
        setProfile({ id: uid, ...defaults });
      }
    }
  }, []);

  const subscribeProfile = useCallback(async (uid: string, appUser: AppUser) => {
    void subRef.current?.unsubscribe();
    subRef.current = null;
    void loadProfile(uid, appUser);

    const channel = `databases.${DATABASE_ID}.collections.${COLLECTIONS.users}.documents.${uid}`;
    const sub = await realtime.subscribe(channel, (response) => {
      if (response.events.some((e) => e.includes('.update') || e.includes('.create'))) {
        setProfile(normalizeProfile(response.payload as Record<string, unknown>, uid));
      }
    });

    subRef.current = sub;
  }, [loadProfile]);

  const loadCurrentUser = useCallback(async () => {
    const u = await account.get();
    const appUser = mapAppwriteUser(u);
    userRef.current = appUser;
    setUser(appUser);
    setAuthError(null);
    await subscribeProfile(appUser.uid, appUser);
    return appUser;
  }, [subscribeProfile]);

  // Check existing session on mount and whenever the app comes back into focus
  useEffect(() => {
    let cancelled = false;

    const checkSession = async () => {
      try {
        if (cancelled) return;
        await loadCurrentUser();
      } catch {
        if (!cancelled) {
          userRef.current = null;
          setUser(null);
          setProfile(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    // Handle web OAuth callback: createOAuth2Token redirects back with ?userId=&secret= in URL
    const completeWebOAuthCallback = async (): Promise<boolean> => {
      if (Capacitor.isNativePlatform()) return false;
      const params = new URLSearchParams(window.location.search);
      const userId = params.get('userId');
      const secret = params.get('secret');
      if (!userId || !secret) return false;

      // Remove the OAuth params from the URL immediately so a refresh doesn't replay it
      window.history.replaceState({}, '', window.location.pathname);

      try {
        // Exchange the OAuth2 token via our server function. The server uses an
        // API key so Appwrite returns session.secret — stored and used as
        // X-Appwrite-Session header, which works on iOS Safari without cookies.
        let sessionSecret = '';
        try {
          const resp = await fetch('/api/session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, secret }),
          });
          if (resp.ok) {
            const data = await resp.json() as { secret?: string };
            sessionSecret = data.secret ?? '';
          }
        } catch {
          // /api/session unavailable (e.g. local dev) — fall back to direct call
        }

        if (!sessionSecret) {
          // Fallback: direct browser call (works on Chrome/desktop, may fail on iOS Safari)
          await account.createSession({ userId, secret });
        }

        persistSession(sessionSecret);
        if (!cancelled) await loadCurrentUser();
      } catch (err) {
        if (!cancelled) {
          setUser(null);
          setProfile(null);
          setAuthError(err instanceof Error ? err.message : 'Sign-in failed. Please try again.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
      return true;
    };

    const init = async () => {
      // Restore session header from localStorage so account.get() works on refresh
      restoreSession();
      const handledOAuth = await completeWebOAuthCallback();
      if (!handledOAuth) await checkSession();
    };

    void init();

    // Re-check session only when not logged in (e.g. PWA resumes after OAuth in Safari)
    // Skip if already logged in — avoids tearing down and recreating the WebSocket on every app switch
    const onVisible = () => {
      if (document.visibilityState === 'visible' && !userRef.current) void checkSession();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      void subRef.current?.unsubscribe();
    };
  }, [loadCurrentUser]);

  const completeMobileOAuthSignIn = useCallback(async (url: string) => {
    const callback = readMobileOAuthCallback(url);
    if (!callback) return;
    if (processedOAuthUrlsRef.current.has(url)) return;
    processedOAuthUrlsRef.current.add(url);

    setLoading(true);
    setAuthError(null);

    try {
      await Browser.close();

      if (callback.status === 'failure') {
        throw new Error(callback.message);
      }

      await account.createSession({
        userId: callback.userId,
        secret: callback.secret,
      });
      await loadCurrentUser();
    } catch (err) {
      console.error('Google sign-in failed', err);
      setUser(null);
      setProfile(null);
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [loadCurrentUser]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let handle: { remove: () => void } | null = null;

    CapacitorApp.addListener('appUrlOpen', ({ url }) => {
      void completeMobileOAuthSignIn(url);
    }).then((listenerHandle) => {
      handle = listenerHandle;
    });

    void CapacitorApp.getLaunchUrl().then((launchUrl) => {
      if (launchUrl?.url) {
        void completeMobileOAuthSignIn(launchUrl.url);
      }
    });

    return () => {
      handle?.remove();
    };
  }, [completeMobileOAuthSignIn]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);

    if (Capacitor.isNativePlatform()) {
      await Browser.open({ url: buildMobileOAuth2TokenUrl(OAuthProvider.Google) });
      return;
    }

    const redirectUrl = getOAuthRedirectUrl();
    // createOAuth2Token redirects back with ?userId=&secret= so we can explicitly create
    // the session ourselves — avoids iOS Safari cross-origin cookie (ITP) issues
    account.createOAuth2Token({ provider: OAuthProvider.Google, success: redirectUrl, failure: redirectUrl });
  }, []);

  const signOut = useCallback(async () => {
    void subRef.current?.unsubscribe();
    subRef.current = null;
    try {
      await account.deleteSession({ sessionId: 'current' });
    } catch {
      // Session may already be gone (expired or account deleted) — still clear local state
    }
    // clearSession also wipes sessionStorage (per-user game state, intents, etc.)
    clearSession();
    // Reload the webview so the Appwrite Realtime WebSocket singleton is fully destroyed.
    // Without this, switching accounts on the same device causes a WebSocket error because
    // the stale socket tries to reconnect under the old session credentials.
    window.location.reload();
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading, authError, clearAuthError, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
