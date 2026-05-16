import { useEffect, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';
import { BookOpen, X } from 'lucide-react';
import { motion } from 'motion/react';

import { useAuth } from '../../hooks/useAuth';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFollowState } from '../../hooks/useFollowState';
import { COLLECTIONS, DATABASE_ID, databases, realtime } from '../../lib/appwrite';
import { documentChannel } from '../../lib/appwrite/ids';
import { Query } from 'appwrite';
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
        const [doc, followersRes, followingRes] = await Promise.all([
          databases.getDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, documentId: uid }),
          databases.listDocuments({
            databaseId: DATABASE_ID,
            collectionId: COLLECTIONS.userFollowers,
            queries: [Query.equal('userId', uid), Query.limit(1)],
          }),
          databases.listDocuments({
            databaseId: DATABASE_ID,
            collectionId: COLLECTIONS.userFollowing,
            queries: [Query.equal('userId', uid), Query.limit(1)],
          }),
        ]);
        if (!cancelled) {
          const raw = doc as unknown as Record<string, unknown>;
          const summary = profileToSocialSummary({ id: doc.$id, ...raw, todayWords: parseJsonArray(raw.todayWords), completedGrammarTopics: parseJsonArray(raw.completedGrammarTopics) } as unknown as UserProfile);
          summary.followersCount = followersRes.total;
          summary.followingCount = followingRes.total;
          setProfile(summary);
          setLoading(false);
        }

        const sub = await realtime.subscribe(documentChannel(COLLECTIONS.users, uid), async (response) => {
          if (response.events.some((e) => e.includes('.update') || e.includes('.create'))) {
            const raw = response.payload as unknown as Record<string, unknown>;
            const summary = profileToSocialSummary({ id: uid, ...raw, todayWords: parseJsonArray(raw.todayWords), completedGrammarTopics: parseJsonArray(raw.completedGrammarTopics) } as unknown as UserProfile);
            const [fwrs, fwng] = await Promise.all([
              databases.listDocuments({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.userFollowers, queries: [Query.equal('userId', uid), Query.limit(1)] }),
              databases.listDocuments({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.userFollowing, queries: [Query.equal('userId', uid), Query.limit(1)] }),
            ]).catch(() => [null, null]);
            if (fwrs) summary.followersCount = fwrs.total;
            if (fwng) summary.followingCount = fwng.total;
            setProfile(summary);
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
  const completedGrammarTopics = profile?.completedGrammarTopics ?? [];

  return (
    <>
      <div className="fixed inset-0 z-[85] flex items-end justify-center bg-[#0E2547]/50 p-3 backdrop-blur-sm sm:items-center">
        <motion.section
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="max-h-[86dvh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 shadow-2xl dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]"
        >
          <div className="mb-3 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[rgba(14,37,71,0.10)] w-10 h-10 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
            >
              <X size={18} />
            </button>
          </div>

          {loading ? (
            <div className="h-56 animate-pulse rounded-2xl bg-white dark:bg-[#16315A]" />
          ) : profile ? (
            <div className="space-y-4">
              <UserProfileCard
                profile={profile}
                onFollowers={() => setActiveList('followers')}
                onFollowing={() => setActiveList('following')}
              />

              {canSeeWords && (
                <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Learned today</p>
                  {todayWords.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {todayWords.map((entry, index) => (
                        <span key={`${entry.word}-${index}`} className="rounded-full bg-[rgba(14,37,71,0.06)] px-3 py-1.5 text-xs font-medium text-[#0E2547] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#C9A24E]">
                          {entry.word} / {entry.translation}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 rounded-xl border border-dashed border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] px-4 py-3 text-xs font-medium text-[rgba(14,37,71,0.38)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.38)]">
                      No words shared today yet.
                    </p>
                  )}
                </section>
              )}

              {canSeeWords && completedGrammarTopics.length > 0 && (
                <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
                  <div className="flex items-center gap-2">
                    <BookOpen size={13} className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Grammar completed</p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {completedGrammarTopics.slice(0, 10).map((title) => (
                      <span
                        key={title}
                        className="rounded-full bg-[rgba(201,162,78,0.12)] px-3 py-1.5 text-xs font-medium text-[#A8842F] dark:bg-[rgba(201,162,78,0.18)] dark:text-[#C9A24E]"
                      >
                        {title}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-8 text-center dark:bg-[#16315A]">
              <p className="text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">This profile could not be found.</p>
            </div>
          )}
        </motion.section>
      </div>

      {profile && activeList && (
        <div className="fixed inset-0 z-[90] overflow-y-auto bg-[#FAF6EC] dark:bg-[#0E2547]">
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
