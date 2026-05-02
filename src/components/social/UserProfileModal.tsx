import { useEffect, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';
import { X } from 'lucide-react';
import { motion } from 'motion/react';

import { useAuth } from '../../hooks/useAuth';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFollowState } from '../../hooks/useFollowState';
import { COLLECTIONS, DATABASE_ID, databases, realtime } from '../../lib/appwrite';
import { documentChannel } from '../../lib/appwrite/ids';
import { parseJsonArray } from '../../lib/appwrite/json';
import { profileToSocialSummary } from '../../lib/social/followService';
import { canViewDailyWords } from '../../lib/social/privacy';
import type { SocialListType, SocialUserSummary } from '../../lib/social/socialTypes';
import type { UserProfile } from '../../types';
import { SocialListPage } from './SocialListPage';
import { UserProfileCard } from './UserProfileCard';

export function UserProfileModal({
  uid,
  onClose,
  onOpenProfile,
}: {
  uid: string;
  onClose: () => void;
  onOpenProfile: (uid: string) => void;
}) {
  useBodyScrollLock(true);
  const { user, profile: currentProfile } = useAuth();
  const followState = useFollowState(uid);
  const [profile, setProfile] = useState<SocialUserSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeList, setActiveList] = useState<SocialListType | null>(null);
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    setLoading(true);
    let cancelled = false;

    const setup = async () => {
      try {
        const doc = await databases.getDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, documentId: uid });
        if (!cancelled) {
          const raw = doc as unknown as Record<string, unknown>;
          setProfile(profileToSocialSummary({ id: doc.$id, ...raw, todayWords: parseJsonArray(raw.todayWords) } as unknown as UserProfile));
          setLoading(false);
        }

        const sub = await realtime.subscribe(documentChannel(COLLECTIONS.users, uid), (response) => {
          if (response.events.some((e) => e.includes('.update') || e.includes('.create'))) {
            const raw = response.payload as unknown as Record<string, unknown>;
            setProfile(profileToSocialSummary({ id: uid, ...raw, todayWords: parseJsonArray(raw.todayWords) } as unknown as UserProfile));
          } else if (response.events.some((e) => e.includes('.delete'))) {
            setProfile(null);
          }
        });

        if (cancelled) void sub.unsubscribe();
        else subRef.current = sub;
      } catch {
        if (!cancelled) { setProfile(null); setLoading(false); }
      }
    };

    void setup();
    return () => {
      cancelled = true;
      void subRef.current?.unsubscribe();
      subRef.current = null;
    };
  }, [uid]);

  const isSelf = followState.isSelf || user?.uid === uid;
  const currentFollowsProfile = followState.isFollowing || Boolean(currentProfile?.following?.includes(uid));
  const profileFollowsCurrent =
    followState.followsMe ||
    Boolean(user?.uid && (currentProfile?.followers?.includes(uid) || profile?.following?.includes(user.uid)));
  const isMutual = currentFollowsProfile && profileFollowsCurrent;
  const canSeeWords = profile ? canViewDailyWords(profile, isMutual, isSelf) : false;
  const todayWords = profile?.todayWords ?? [];

  return (
    <>
      <div className="fixed inset-0 z-[85] flex items-end justify-center bg-slate-950/45 p-3 backdrop-blur-sm sm:items-center">
        <motion.section
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="max-h-[86dvh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-slate-100 bg-slate-50 p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mb-3 flex justify-end">
            <button type="button" onClick={onClose} className="rounded-2xl bg-white p-2.5 text-slate-500 shadow-sm dark:bg-slate-900 dark:text-slate-300">
              <X size={18} />
            </button>
          </div>

          {loading ? (
            <div className="h-56 animate-pulse rounded-[2rem] bg-white dark:bg-slate-900" />
          ) : profile ? (
            <div className="space-y-4">
              <UserProfileCard
                profile={profile}
                onFollowers={() => setActiveList('followers')}
                onFollowing={() => setActiveList('following')}
              />

              {canSeeWords && (
                <section className="rounded-[2rem] border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">Learned today</p>
                  {todayWords.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {todayWords.map((entry, index) => (
                        <span key={`${entry.word}-${index}`} className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300">
                          {entry.word} / {entry.translation}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-500">
                      No words shared today yet.
                    </p>
                  )}
                </section>
              )}
            </div>
          ) : (
            <div className="rounded-[2rem] bg-white p-8 text-center dark:bg-slate-900">
              <p className="text-sm font-bold text-slate-500">This profile could not be found.</p>
            </div>
          )}
        </motion.section>
      </div>

      {profile && activeList && (
        <div className="fixed inset-0 z-[90] overflow-y-auto bg-slate-50 dark:bg-slate-950">
          <SocialListPage
            profile={profile}
            type={activeList}
            currentUid={user?.uid}
            onBack={() => setActiveList(null)}
            onOpenProfile={(nextUid) => {
              setActiveList(null);
              onOpenProfile(nextUid);
            }}
          />
        </div>
      )}
    </>
  );
}
