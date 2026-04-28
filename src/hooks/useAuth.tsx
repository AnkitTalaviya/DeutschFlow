import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db, checkRedirectResult } from '../lib/firebase';
import { UserProfile } from '../types';
import { DEFAULT_AI_PROFILE_METADATA } from '../lib/ai/types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, profile: null, loading: true });

function createDefaultProfileFields(): Omit<UserProfile, 'id'> {
  return {
    email: '',
    displayName: 'New Learner',
    photoURL: '',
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

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkRedirectResult().catch(() => {});

    let unsubProfile: (() => void) | null = null;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (unsubProfile) {
        unsubProfile();
        unsubProfile = null;
      }

      setUser(user);
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        unsubProfile = onSnapshot(userDocRef, async (snapshot) => {
          const defaultProfileFields = createDefaultProfileFields();

          if (snapshot.exists()) {
            setProfile({
              id: user.uid,
              ...defaultProfileFields,
              ...snapshot.data(),
            } as UserProfile);
          } else {
            const initialProfile: Omit<UserProfile, 'id'> = {
              ...defaultProfileFields,
              email: user.email || '',
              displayName: user.displayName || 'New Learner',
              photoURL: user.photoURL || '',
            };
            await setDoc(userDocRef, initialProfile);
          }
          setLoading(false);
        });
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => {
      unsubscribe();
      if (unsubProfile) unsubProfile();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
