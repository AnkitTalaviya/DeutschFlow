import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Models, RealtimeSubscription } from 'appwrite';

import { account, COLLECTIONS, DATABASE_ID, databases, OAuthProvider, Permission, realtime, Role } from '../lib/appwrite';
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
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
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

function createDefaultProfile(user: AppUser): Omit<UserProfile, 'id'> {
  return {
    email: user.email ?? '',
    displayName: user.displayName ?? 'New Learner',
    photoURL: user.photoURL ?? '',
    level: 'A1',
    xp: 0,
    streak: 0,
    dailyGoalMinutes: 10,
    lastActive: new Date().toISOString(),
    lastStudyDate: '',
    badges: [],
    allowFriendsToSeeVocab: true,
    following: [],
    followers: [],
    followersCount: 0,
    followingCount: 0,
    showFollowersList: true,
    showFollowingList: true,
    showStatsPublicly: false,
    allowEmailSearch: false,
    todayWords: [],
    ...DEFAULT_AI_PROFILE_METADATA,
  };
}

function normalizeProfile(raw: Record<string, unknown>, uid: string): UserProfile {
  return {
    id: uid,
    email: typeof raw.email === 'string' ? raw.email : '',
    displayName: typeof raw.displayName === 'string' ? raw.displayName : 'New Learner',
    photoURL: typeof raw.photoURL === 'string' ? raw.photoURL : '',
    level: (raw.level as UserProfile['level']) ?? 'A1',
    xp: typeof raw.xp === 'number' ? raw.xp : 0,
    streak: typeof raw.streak === 'number' ? raw.streak : 0,
    dailyGoalMinutes: (raw.dailyGoalMinutes as UserProfile['dailyGoalMinutes']) ?? 10,
    lastActive: typeof raw.lastActive === 'string' ? raw.lastActive : new Date().toISOString(),
    lastStudyDate: typeof raw.lastStudyDate === 'string' ? raw.lastStudyDate : '',
    badges: Array.isArray(raw.badges) ? raw.badges as string[] : [],
    allowFriendsToSeeVocab: raw.allowFriendsToSeeVocab !== false,
    following: Array.isArray(raw.following) ? raw.following as string[] : [],
    followers: Array.isArray(raw.followers) ? raw.followers as string[] : [],
    followersCount: typeof raw.followersCount === 'number' ? raw.followersCount : 0,
    followingCount: typeof raw.followingCount === 'number' ? raw.followingCount : 0,
    showFollowersList: raw.showFollowersList !== false,
    showFollowingList: raw.showFollowingList !== false,
    showStatsPublicly: Boolean(raw.showStatsPublicly),
    allowEmailSearch: Boolean(raw.allowEmailSearch),
    todayWords: Array.isArray(raw.todayWords) ? raw.todayWords as UserProfile['todayWords'] : [],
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
  const subRef = useRef<RealtimeSubscription | null>(null);

  const loadProfile = useCallback(async (uid: string, appUser: AppUser) => {
    try {
      const doc = await databases.getDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.users,
        documentId: uid,
      });
      setProfile(normalizeProfile(doc as unknown as Record<string, unknown>, uid));
    } catch (err: any) {
      if (err?.code === 404) {
        // First sign-in — create the profile document
        const defaults = createDefaultProfile(appUser);
        await databases.createDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.users,
          documentId: uid,
          data: defaults,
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
    void loadProfile(uid, appUser);

    const channel = `databases.${DATABASE_ID}.collections.${COLLECTIONS.users}.documents.${uid}`;
    const sub = await realtime.subscribe(channel, (response) => {
      if (response.events.some((e) => e.includes('.update') || e.includes('.create'))) {
        setProfile(normalizeProfile(response.payload as Record<string, unknown>, uid));
      }
    });

    subRef.current = sub;
  }, [loadProfile]);

  // Check existing session on mount
  useEffect(() => {
    let cancelled = false;

    const checkSession = async () => {
      try {
        const u = await account.get();
        if (cancelled) return;
        const appUser = mapAppwriteUser(u);
        setUser(appUser);
        await subscribeProfile(appUser.uid, appUser);
      } catch {
        if (!cancelled) {
          setUser(null);
          setProfile(null);
          setLoading(false);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void checkSession();

    return () => {
      cancelled = true;
      void subRef.current?.unsubscribe();
    };
  }, [subscribeProfile]);

  const signInWithGoogle = useCallback(async () => {
    const origin = window.location.origin;
    account.createOAuth2Session({ provider: OAuthProvider.Google, success: origin, failure: origin });
  }, []);

  const signOut = useCallback(async () => {
    void subRef.current?.unsubscribe();
    subRef.current = null;
    await account.deleteSession({ sessionId: 'current' });
    setUser(null);
    setProfile(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
