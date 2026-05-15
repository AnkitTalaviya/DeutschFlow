import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Brain, Languages, Sparkles, Star } from 'lucide-react';

import { getDailyVocabularyCacheKey, getLegacyDailyVocabularyCacheKey } from '../lib/date';
import { cn } from '../lib/utils';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAuth } from '../hooks/useAuth';
import { useDailyPlan } from '../hooks/useDailyPlan';
import { useGrammarTopics } from '../hooks/useGrammarTopics';
import { useProgress } from '../hooks/useProgress';
import { useSRSDeck } from '../hooks/useSRSDeck';
import type { AppView } from '../types';
import { DashboardHero } from './dashboard/DashboardHero';
import { DailyPlanCard } from './dashboard/DailyPlanCard';
import { QuickActionsGrid } from './dashboard/QuickActionsGrid';
import { WeeklyLearningChart } from './dashboard/WeeklyLearningChart';
import { WeakAreasCard } from './dashboard/WeakAreasCard';
import { DailyTipCard } from './tips/DailyTipCard';

function queueCreateFlashcardIntent() {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.setItem('deutschflow:srs:intent', 'create');
}

export function Dashboard({ setView }: { setView: (view: AppView) => void }) {
  const { profile } = useAuth();
  const { items } = useSRSDeck();
  const { getFeatureAvailability } = useAIProvider();
  const storyFeature = getFeatureAvailability('story_generation');
  const { topics: dailyGrammarTopics } = useGrammarTopics(profile?.level ?? 'A1');
  const [dailyWords, setDailyWords] = useState<Array<{ word: string; translation: string }>>([]);
  const [dailyWordIndex, setDailyWordIndex] = useState(0);

  const dueCount = useMemo(() => items.filter((item) => new Date(item.nextReview) <= new Date()).length, [items]);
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
    if (!profile?.level) {
      setDailyWords([]);
      setDailyWordIndex(0);
      return;
    }

    const saved =
      window.localStorage.getItem(getDailyVocabularyCacheKey(profile.level)) ??
      window.localStorage.getItem(getLegacyDailyVocabularyCacheKey(profile.level));

    if (!saved) {
      setDailyWords([]);
      setDailyWordIndex(0);
      return;
    }

    try {
      const parsed = JSON.parse(saved);
      setDailyWords(Array.isArray(parsed) ? parsed : []);
      setDailyWordIndex(0);
    } catch {
      setDailyWords([]);
      setDailyWordIndex(0);
    }
  }, [profile?.level]);

  if (!profile) {
    return null;
  }

  const dailyWord = dailyWords[dailyWordIndex] ?? null;
  const firstName = profile.displayName.split(' ')[0] || 'Learner';
  const earnedBadges = progress.badgeDefinitions.filter((badge) => badge.earned).slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 pb-28 sm:p-6 sm:pb-32">
      <DashboardHero
        firstName={firstName}
        level={profile.level}
        xp={profile.xp ?? 0}
        streak={profile.streak ?? 0}
        dueCount={dueCount}
        masteryPercent={progress.masteryPercent}
        estimatedMinutesToday={progress.estimatedMinutesToday}
        goalMinutes={dailyPlan.goalMinutes}
      />

      <section className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <button
          onClick={() => setView('srs')}
          className="rounded-[2rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Continue Learning</p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">Review flashcards</h2>
            </div>
            <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
              <Brain size={18} />
            </div>
          </div>
          <p className="mt-3 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {dueCount > 0
              ? `${dueCount} cards are due right now, with your quick-practice presets ready to go.`
              : 'Your due queue is clear. Run a quick maintenance session or create fresh cards.'}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">
            Open flashcards
            <ArrowRight size={14} />
          </div>
        </button>

        <button
          onClick={() => setView('learn')}
          className="rounded-[2rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Today’s Grammar Bite</p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
                {grammarBite?.title ?? 'Open your learning path'}
              </h2>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
              <Languages size={18} />
            </div>
          </div>
          <p className="mt-3 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {grammarBite?.summary ?? 'Work through one static grammar topic and save difficult points for later review.'}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">
            Practice grammar
            <ArrowRight size={14} />
          </div>
        </button>
      </section>

      <section className="grid gap-4 md:grid-cols-[1fr_0.95fr]">
        <button
          onClick={() => setView('dictionary')}
          className="rounded-[2rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Today’s Word</p>
              <h2 className="mt-1 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                {dailyWord?.word ?? 'Noch keine Auswahl'}
              </h2>
            </div>
            <div className="rounded-2xl bg-amber-50 p-3 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
              <BookOpen size={18} />
            </div>
          </div>
          <p className="mt-2 text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {dailyWord?.translation ?? 'Open dictionary to load your daily vocabulary'}
          </p>
          {dailyWords.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setDailyWordIndex((current) => (current + 1) % dailyWords.length);
              }}
              className="mt-4 rounded-full border border-slate-200 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:border-slate-700 dark:text-slate-300"
            >
              Next word
            </button>
          )}
        </button>

        <button
          onClick={() => setView('phrasebook')}
          className="rounded-[2rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Phrasebook</p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">Real-life German scenarios</h2>
            </div>
            <div className="rounded-2xl bg-sky-50 p-3 text-sky-600 dark:bg-sky-950/40 dark:text-sky-300">
              <Star size={18} />
            </div>
          </div>
          <p className="mt-3 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            Practice useful phrases for restaurants, housing, doctor visits, transport, work, and emergencies.
          </p>
        </button>
      </section>

      {earnedBadges.length > 0 && (
        <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Achievements</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {earnedBadges.map((badge) => (
              <div key={badge.id} className="rounded-full bg-slate-100 px-4 py-2 text-xs font-black text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {badge.name}
              </div>
            ))}
          </div>
        </section>
      )}

      <DailyTipCard setView={setView} />

      <QuickActionsGrid
        onOpenView={setView}
        onCreateFlashcard={() => {
          queueCreateFlashcardIntent();
          setView('srs');
        }}
        storyUsesAI={storyFeature.enabled}
      />

      <DailyPlanCard tasks={dailyPlan.tasks} onOpenView={setView} />

      <WeeklyLearningChart data={progress.weeklyActivity} />

      <WeakAreasCard weakWords={progress.weakWords} weakGrammar={progress.weakGrammar} />

      <section
        className={cn(
          'rounded-[2rem] p-5 shadow-sm transition-all',
          storyFeature.enabled
            ? 'border border-indigo-200 bg-indigo-600 text-white dark:border-indigo-900/60 dark:bg-indigo-700'
            : 'border border-slate-200 bg-slate-950 text-white dark:border-slate-800 dark:bg-slate-900',
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-2xl font-black tracking-tight">Story practice</h2>
          {storyFeature.enabled && (
            <div className="rounded-full bg-white/15 p-2 text-white">
              <Sparkles size={14} />
            </div>
          )}
        </div>
        <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-white/80">
          {storyFeature.enabled
            ? 'Generate a level-aware story, extract vocabulary, and keep your reading practice fresh.'
            : 'Add a Gemini API key when you want story generation. The rest of your learning flow keeps working without it.'}
        </p>
        <button
          onClick={() => setView(storyFeature.enabled ? 'story' : 'profile')}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-950"
        >
          {storyFeature.enabled ? 'Open stories' : 'Manage AI setup'}
          <ArrowRight size={14} />
        </button>
      </section>
    </div>
  );
}
