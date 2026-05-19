import { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';

import { useAuth } from '../../hooks/useAuth';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFollowState } from '../../hooks/useFollowState';
import { userApi } from '../../lib/api/index';
import { profileToSocialSummary } from '../../lib/social/followService';
import { canViewDailyWords } from '../../lib/social/privacy';
import { FRIEND_WORDS_INTENT_KEY, type FriendWordsIntent } from '../../lib/learn/activityIntents';
import type { SocialListType, SocialUserSummary } from '../../lib/social/socialTypes';
import type { UserProfile } from '../../types';
import { SocialListPage } from './SocialListPage';
import { UserProfileCard } from './UserProfileCard';

export function UserProfileModal({
  uid,
  onClose,
  onOpenProfile,
  onLearnWords,
}: {
  uid: string;
  onClose: () => void;
  onOpenProfile: (uid: string) => void;
  onLearnWords?: () => void;
}) {
  useBodyScrollLock(true);
  const { t } = useTranslation();
  const { user, profile: currentProfile } = useAuth();
  const followState = useFollowState(uid);
  const [profile, setProfile] = useState<SocialUserSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeList, setActiveList] = useState<SocialListType | null>(null);

  useEffect(() => {
    setLoading(true);
    let cancelled = false;

    userApi.getById(uid)
      .then((data) => {
        if (cancelled) return;
        const summary = profileToSocialSummary({
          ...data,
          todayWords: data.todayWords ?? [],
          completedGrammarTopics: data.completedGrammarTopics ?? [],
        } as unknown as UserProfile);
        summary.followersCount = data.followersCount;
        summary.followingCount = data.followingCount;
        setProfile(summary);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) { setProfile(null); setLoading(false); }
      });

    return () => { cancelled = true; };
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
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">{t('social.learnedToday')}</p>
                    {todayWords.length > 0 && onLearnWords && (
                      <button
                        type="button"
                        onClick={() => {
                          const intent: FriendWordsIntent = {
                            friendName: profile?.displayName ?? t('social.friend'),
                            words: todayWords,
                          };
                          window.sessionStorage.setItem(FRIEND_WORDS_INTENT_KEY, JSON.stringify(intent));
                          onClose();
                          onLearnWords();
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-indigo-600 transition-colors hover:bg-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-300 dark:hover:bg-indigo-950/60"
                      >
                        <GraduationCap size={12} />
                        {t('social.learnTheseWords')}
                      </button>
                    )}
                  </div>
                  {todayWords.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {todayWords.map((entry, index) => (
                        <span key={`${entry.word}-${index}`} className="rounded-full bg-[#0E2547]/8 px-3 py-1.5 text-xs font-bold text-[#0E2547] dark:bg-[#C9A24E]/15 dark:text-[#C9A24E]">
                          {entry.word} / {entry.translation}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-500">
                      {t('social.noWordsSharedToday')}
                    </p>
                  )}
                </section>
              )}

              {canSeeWords && completedGrammarTopics.length > 0 && (
                <section className="rounded-[2rem] border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-2">
                    <BookOpen size={13} className="text-slate-400" />
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">{t('social.grammarCompleted')}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {completedGrammarTopics.slice(0, 10).map((title) => (
                      <span
                        key={title}
                        className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 dark:bg-amber-950/30 dark:text-amber-300"
                      >
                        {title}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>
          ) : (
            <div className="rounded-[2rem] bg-white p-8 text-center dark:bg-slate-900">
              <p className="text-sm font-bold text-slate-500">{t('social.profileNotFound')}</p>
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
