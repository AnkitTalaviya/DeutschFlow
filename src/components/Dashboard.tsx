import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight, BookOpen, Brain, ChevronRight,
  Flame, Gamepad2, GraduationCap, Mic2, Sparkles, Star, Trophy, MessageSquare,
} from 'lucide-react';
import { motion } from 'motion/react';

import { Capacitor } from '@capacitor/core';
import { getDailyVocabularyCacheKey, getLegacyDailyVocabularyCacheKey } from '../lib/date';
import { cn } from '../lib/utils';
import { useAIProvider } from '../hooks/useAIProvider';
import { VocabWidget } from '../plugins/VocabWidget';
import { useAuth } from '../hooks/useAuth';
import { ACTIVITY_XP, claimDailyReward, recordActivity } from '../lib/progress/activityRewards';
import { useDailyPlan } from '../hooks/useDailyPlan';
import { useGrammarTopics } from '../hooks/useGrammarTopics';
import { useProgress } from '../hooks/useProgress';
import { useSRSDeck } from '../hooks/useSRSDeck';
import type { AppView } from '../types';
import { StreakCalendarModal } from './dashboard/StreakCalendarModal';
import { WeeklyLearningChart } from './dashboard/WeeklyLearningChart';
import { WeakAreasCard } from './dashboard/WeakAreasCard';
import logo from '../assets/icon-mark.svg?url';

function queueCreateFlashcardIntent() {
  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem('deutschflow:srs:intent', 'create');
  }
}

export function Dashboard({ setView }: { setView: (view: AppView) => void }) {
  const { t } = useTranslation();
  const { profile, user } = useAuth();
  const { items } = useSRSDeck();
  const { getFeatureAvailability } = useAIProvider();
  const storyFeature = getFeatureAvailability('story_generation');
  const { topics: dailyGrammarTopics } = useGrammarTopics(profile?.level ?? 'A1');
  const [dailyWords, setDailyWords] = useState<Array<{ word: string; translation: string }>>([]);
  const [dailyWordIndex, setDailyWordIndex] = useState(0);
  const [streakCalendarOpen, setStreakCalendarOpen] = useState(false);
  const [vocabBrowseCount, setVocabBrowseCount] = useState(0);

  const dueCount = useMemo(
    () => items.filter((item) => new Date(item.nextReview) <= new Date()).length,
    [items],
  );
  const progress = useProgress(items);
  const dailyPlan = useDailyPlan({
    dueCount,
    todayReviewCount: progress.todayReviewCount,
    grammarCompletedToday: progress.grammarCompletionsToday,
  });
  const grammarBite = useMemo(() => {
    if (!dailyGrammarTopics.length) return null;
    const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    return dailyGrammarTopics[dayIndex % dailyGrammarTopics.length];
  }, [dailyGrammarTopics]);

  useEffect(() => {
    if (!profile?.level) { setDailyWords([]); setDailyWordIndex(0); return; }
    const saved =
      window.localStorage.getItem(getDailyVocabularyCacheKey(profile.level)) ??
      window.localStorage.getItem(getLegacyDailyVocabularyCacheKey(profile.level));
    if (!saved) { setDailyWords([]); setDailyWordIndex(0); return; }
    try {
      const parsed = JSON.parse(saved);
      const words = Array.isArray(parsed) ? parsed : [];
      setDailyWords(words);
      setDailyWordIndex(0);
      // Push to Android widget (no-op on web/iOS)
      if (Capacitor.isNativePlatform() && words.length > 0) {
        VocabWidget.setWords({ wordsJson: JSON.stringify(words) }).catch(() => undefined);
      }
    } catch { setDailyWords([]); setDailyWordIndex(0); }
  }, [profile?.level]);

  // Award vocab XP after browsing ≥3 different daily words (once per day)
  useEffect(() => {
    if (!user || dailyWords.length === 0 || vocabBrowseCount < Math.min(3, dailyWords.length)) return;
    if (claimDailyReward('vocab')) {
      void recordActivity({
        uid: user.uid,
        activityType: 'vocab',
        theme: 'vocab:daily',
        xpEarned: ACTIVITY_XP.vocab_reviewed,
      });
    }
  }, [vocabBrowseCount, dailyWords.length, user]);

  // Sync words starred from the widget into the SRS starred list
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    VocabWidget.getStarredWords()
      .then(({ starredJson }) => {
        const words: Array<{ word: string; translation: string }> = JSON.parse(starredJson);
        if (!words.length) return;
        const existing = new Set<string>(
          JSON.parse(window.localStorage.getItem('deutschflow:starred') ?? '[]'),
        );
        let changed = false;
        words.forEach(({ word }) => { if (!existing.has(word)) { existing.add(word); changed = true; } });
        if (changed) window.localStorage.setItem('deutschflow:starred', JSON.stringify([...existing]));
      })
      .catch(() => undefined);
  // Run once on mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!profile) return null;

  const dailyWord = dailyWords[dailyWordIndex] ?? null;
  const firstName = profile.displayName.split(' ')[0] || 'Learner';
  const goalProgress = Math.min(100, Math.round((progress.estimatedMinutesToday / Math.max(dailyPlan.goalMinutes, 1)) * 100));

  return (
    <div className="mx-auto max-w-lg space-y-5 px-1 pt-2 pb-28">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#0E2547] to-[#0b1d39] p-5 text-white shadow-lg shadow-[#0E2547]/30"
      >
        {/* Top row: brand + level */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt="" className="w-6 h-6 object-contain opacity-90 brightness-0 invert" />
            <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/70">DeutschFlow AI</span>
          </div>
          <span className="rounded-xl bg-white/15 px-3 py-1 text-sm font-black">{profile.level}</span>
        </div>

        {/* Greeting */}
        <h1 className="text-2xl font-black tracking-tight">{t('dashboard.greeting', { name: firstName })} 👋</h1>

        {/* Stats row */}
        <div className="mt-3 flex items-center gap-4 text-sm font-bold text-white/80">
          <button
            type="button"
            onClick={() => setStreakCalendarOpen(true)}
            className="flex items-center gap-1.5 transition-opacity active:opacity-70"
          >
            <Flame size={14} className="text-amber-300" />
            {t('dashboard.streakDays', { count: profile.streak ?? 0 })}
          </button>
          <span className="text-white/30">·</span>
          <span className="flex items-center gap-1.5">
            <Trophy size={14} className="text-yellow-300" />
            {(profile.xp ?? 0).toLocaleString()} XP
          </span>
          {dueCount > 0 && (
            <>
              <span className="text-white/30">·</span>
              <button
                type="button"
                onClick={() => setView('srs')}
                className="flex items-center gap-1.5 text-rose-300 underline-offset-2 hover:underline active:opacity-70 transition-opacity"
              >
                <Brain size={14} />
                {t('dashboard.dueNow', { count: dueCount })}
              </button>
            </>
          )}
        </div>

        {/* Progress bar */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-white/60">
            <span>{t('dashboard.todayGoal')}</span>
            <span>{progress.estimatedMinutesToday}/{dailyPlan.goalMinutes}m · {goalProgress}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white/80 transition-all duration-700"
              style={{ width: `${goalProgress}%` }}
            />
          </div>
        </div>
      </motion.section>

      {/* ── Primary CTA ──────────────────────────────────────────────── */}
      <motion.button
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        onClick={() => setView('srs')}
        className="w-full flex items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center gap-4">
          <div className={cn(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
            dueCount > 0
              ? 'bg-[#0E2547] text-white'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
          )}>
            <Brain size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
              {dueCount > 0 ? t('dashboard.continueStudying') : t('dashboard.flashcards')}
            </p>
            <p className="mt-0.5 font-black text-slate-950 dark:text-white">
              {dueCount > 0 ? t('dashboard.cardsDue', { count: dueCount }) : t('dashboard.queueClear')}
            </p>
          </div>
        </div>
        <ArrowRight size={18} className="shrink-0 text-slate-300 dark:text-slate-600" />
      </motion.button>

      {/* ── Feature Grid ─────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-2"
      >
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
          {t('dashboard.allFeatures')}
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            {
              label: t('dashboard.learnPath'),
              sub: t('dashboard.grammarLessons'),
              icon: GraduationCap,
              color: 'text-emerald-600 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/40',
              view: 'learn' as AppView,
            },
            {
              label: t('dashboard.dictionary'),
              sub: t('dashboard.searchSave'),
              icon: BookOpen,
              color: 'text-amber-600 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/40',
              view: 'dictionary' as AppView,
            },
            {
              label: t('dashboard.phrasebook'),
              sub: t('dashboard.realScenarios'),
              icon: MessageSquare,
              color: 'text-sky-600 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/40',
              view: 'phrasebook' as AppView,
            },
            {
              label: t('dashboard.aiStories'),
              sub: storyFeature.enabled ? t('dashboard.generateNow') : t('common.needsAIKey'),
              icon: Sparkles,
              color: storyFeature.enabled
                ? 'text-[#0E2547] bg-[#0E2547]/8 dark:text-[#C9A24E] dark:bg-[#C9A24E]/10'
                : 'text-slate-400 bg-slate-100 dark:text-slate-500 dark:bg-slate-800',
              view: (storyFeature.enabled ? 'story' : 'profile') as AppView,
              badge: storyFeature.enabled ? t('common.ai') : undefined,
            },
            {
              label: t('dashboard.pronunciation'),
              sub: t('dashboard.speakCompare'),
              icon: Mic2,
              color: 'text-rose-600 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/40',
              view: 'quiz' as AppView,
            },
            {
              label: t('dashboard.starred'),
              sub: t('dashboard.savedWords'),
              icon: Star,
              color: 'text-yellow-600 bg-yellow-50 dark:text-yellow-300 dark:bg-yellow-950/40',
              view: 'starred' as AppView,
            },
          ].map(({ label, sub, icon: Icon, color, view, badge }) => (
            <button
              key={label}
              onClick={() => setView(view)}
              className="relative flex flex-col items-center gap-2 rounded-[1.8rem] border border-slate-200 bg-white py-4 px-2 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#C9A24E]/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#C9A24E]/20"
            >
              <div className={cn('rounded-2xl p-3', color)}>
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xs font-black text-slate-900 dark:text-white leading-tight">{label}</p>
                <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{sub}</p>
              </div>
              {badge && (
                <span className="absolute right-2 top-2 rounded-full bg-[#C9A24E] px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider text-[#0E2547]">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </motion.section>

      {/* ── Today Snapshot ───────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-2"
      >
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
          {t('dashboard.today')}
        </p>

        {/* Word of the day */}
        <button
          onClick={() => setView('dictionary')}
          className="w-full flex items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
              <BookOpen size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{t('dashboard.wordOfDay')}</p>
              {dailyWord ? (
                <>
                  <p className="font-black text-slate-950 dark:text-white truncate">{dailyWord.word}</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">{dailyWord.translation}</p>
                </>
              ) : (
                <p className="font-black text-slate-400 dark:text-slate-500">{t('dashboard.openDictionary')}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {dailyWords.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDailyWordIndex((i) => (i + 1) % dailyWords.length);
                  setVocabBrowseCount((c) => c + 1);
                }}
                className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:text-slate-400"
              >
                {t('common.next')}
              </button>
            )}
            <ChevronRight size={16} className="text-slate-300 dark:text-slate-600" />
          </div>
        </button>

        {/* Grammar bite */}
        <button
          onClick={() => setView('learn')}
          className="w-full flex items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
              <GraduationCap size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{t('dashboard.grammarBite')}</p>
              <p className="font-black text-slate-950 dark:text-white truncate">
                {grammarBite?.title ?? t('dashboard.openLearningPath')}
              </p>
              {grammarBite?.summary && (
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">{grammarBite.summary}</p>
              )}
            </div>
          </div>
          <ChevronRight size={16} className="shrink-0 text-slate-300 dark:text-slate-600" />
        </button>

        {/* Create flashcard quick action */}
        <button
          onClick={() => { queueCreateFlashcardIntent(); setView('srs'); }}
          className="w-full flex items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#C9A24E]/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0E2547]/8 text-[#0E2547] dark:bg-[#C9A24E]/10 dark:text-[#C9A24E]">
              <Brain size={16} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{t('dashboard.quickAdd')}</p>
              <p className="font-black text-slate-950 dark:text-white">{t('dashboard.createFlashcard')}</p>
            </div>
          </div>
          <ChevronRight size={16} className="shrink-0 text-slate-300 dark:text-slate-600" />
        </button>
      </motion.section>

      {/* ── Games Banner ─────────────────────────────────────────────── */}
      <motion.button
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        onClick={() => setView('games')}
        className="w-full flex items-center justify-between gap-4 rounded-[2rem] overflow-hidden bg-gradient-to-r from-[#0E2547] to-[#1a3a6b] px-5 py-4 text-left shadow-lg shadow-[#0E2547]/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
            <Gamepad2 size={22} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60">
              {t('games.playNow')}
            </p>
            <p className="mt-0.5 font-black text-white">{t('games.title')}</p>
            <p className="text-xs font-medium text-white/60">{t('games.dashboardDesc')}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="rounded-xl bg-[#C9A24E] px-2 py-0.5 text-[8px] font-black uppercase tracking-wider text-[#0E2547]">
            {t('games.new')}
          </span>
          <ArrowRight size={18} className="text-white/60" />
        </div>
      </motion.button>

      {/* ── Weekly Activity ──────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <WeeklyLearningChart studySessions={progress.studySessions} />
      </motion.div>

      {/* ── Weak Areas ──────────────────────────────────────────────── */}
      {(progress.weakWords.length > 0 || progress.weakGrammar.length > 0) && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <WeakAreasCard weakWords={progress.weakWords} weakGrammar={progress.weakGrammar} />
        </motion.div>
      )}

      <StreakCalendarModal
        open={streakCalendarOpen}
        onClose={() => setStreakCalendarOpen(false)}
        streak={profile.streak ?? 0}
        studySessions={progress.studySessions}
      />
    </div>
  );
}
