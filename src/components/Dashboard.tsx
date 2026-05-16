import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowRight, BookOpen, Bell, Brain, ChevronRight,
  GraduationCap, Mic2, Sparkles, Star, MessageSquare,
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

function EditorialHeader({ right }: { right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between px-5 h-11">
      <div className="flex items-center gap-2.5">
        <svg width="22" height="22" viewBox="0 0 40 40">
          <rect x="1" y="1" width="38" height="38" rx="9" fill="currentColor" className="text-[#0E2547] dark:text-[#FAF6EC]"/>
          <path d="M11 10h10c5 0 9 4.4 9 10s-4 10-9 10H11V10Zm5 4v12h4.5c2.7 0 4.7-2.6 4.7-6S23.2 14 20.5 14H16Z" fill="#C9A24E"/>
          <rect x="10" y="9" width="3" height="1.5" fill="#C9A24E"/>
          <rect x="10" y="29.5" width="3" height="1.5" fill="#C9A24E"/>
        </svg>
        <span className="font-serif text-lg font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
          Deutsch<em className="text-[#C9A24E] not-italic font-medium">Flow</em>
        </span>
      </div>
      {right}
    </div>
  );
}

function LevelChip({ level }: { level: string }) {
  return (
    <span className="font-sans font-bold text-[11px] tracking-[0.14em] px-2.5 py-1 rounded-[4px] bg-[rgba(201,162,78,0.18)] text-[#A8842F] dark:text-[#E0BC6B] border border-[rgba(201,162,78,0.40)]">
      {level}
    </span>
  );
}

function queueCreateFlashcardIntent() {
  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem('deutschflow:srs:intent', 'create');
  }
}

export function Dashboard({ setView }: { setView: (view: AppView) => void }) {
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

  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  return (
    <div className="mx-auto max-w-lg bg-[#FAF6EC] dark:bg-[#0E2547] min-h-screen">
      {/* Status bar spacer */}
      <div className="h-14" />

      {/* Editorial Header */}
      <EditorialHeader
        right={
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStreakCalendarOpen(true)}
              className="flex items-center justify-center w-9 h-9 rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] text-[#0E2547] dark:text-[#FAF6EC]"
              aria-label="Notifications"
            >
              <Bell size={16} />
            </button>
            <LevelChip level={profile.level} />
          </div>
        }
      />

      {/* Scrollable content */}
      <div className="px-5 pb-28 space-y-6 mt-4">

        {/* Eyebrow date */}
        <div>
          <p className="df-eyebrow">{dayName} · {dateStr}</p>
          <h1 className="mt-1 font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]" style={{ fontSize: '38px', lineHeight: 1.1 }}>
            Guten Morgen,{' '}
            <em style={{ fontStyle: 'italic', color: '#C9A24E' }}>{firstName}.</em>
          </h1>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 divide-x divide-[rgba(14,37,71,0.10)] dark:divide-[rgba(250,246,236,0.10)]">
          <button
            type="button"
            onClick={() => setStreakCalendarOpen(true)}
            className="flex flex-col items-center py-3 gap-0.5 transition-opacity active:opacity-70"
          >
            <span className="font-serif text-[28px] font-semibold leading-none text-[#0E2547] dark:text-[#FAF6EC]">{profile.streak ?? 0}</span>
            <span className="df-eyebrow" style={{ letterSpacing: '0.18em' }}>Streak</span>
          </button>
          <div className="flex flex-col items-center py-3 gap-0.5">
            <span className="font-serif text-[28px] font-semibold leading-none text-[#0E2547] dark:text-[#FAF6EC]">{(profile.xp ?? 0).toLocaleString()}</span>
            <span className="df-eyebrow" style={{ letterSpacing: '0.18em' }}>XP</span>
          </div>
          <div className="flex flex-col items-center py-3 gap-0.5">
            <span className="font-serif text-[28px] font-semibold leading-none text-[#0E2547] dark:text-[#FAF6EC]">{progress.estimatedMinutesToday}<span className="text-base font-sans">m</span></span>
            <span className="df-eyebrow" style={{ letterSpacing: '0.18em' }}>Today</span>
          </div>
        </div>

        {/* Gold rule divider */}
        <div className="df-gold-rule" />

        {/* Daily Plan card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#16315A] rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] overflow-hidden"
        >
          <div className="px-5 pt-5 pb-4">
            <div className="flex items-center justify-between mb-3">
              <p className="df-eyebrow">Heute · Dein Plan</p>
              <span className="font-sans text-[11px] font-semibold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{goalProgress}%</span>
            </div>
            <p className="font-serif text-[#0E2547] dark:text-[#FAF6EC] font-semibold" style={{ fontSize: '18px', lineHeight: 1.3 }}>
              {dueCount > 0 ? (
                <><em style={{ color: '#C9A24E', fontStyle: 'italic' }}>{dueCount} Karten</em> stehen zur Wiederholung bereit.</>
              ) : (
                <>Keine Karten fällig — <em style={{ color: '#C9A24E', fontStyle: 'italic' }}>weiter so!</em></>
              )}
            </p>
            {/* Progress bar */}
            <div className="mt-4 h-0.5 bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)] rounded-full overflow-hidden">
              <div className="h-full bg-[#C9A24E] transition-all duration-700" style={{ width: `${goalProgress}%` }} />
            </div>
          </div>

          {/* Task rows */}
          {[
            { n: '01', label: dueCount > 0 ? `${dueCount} Flashcards wiederholen` : 'Flashcards — alles erledigt', done: dueCount === 0, onClick: () => setView('srs') },
            { n: '02', label: grammarBite?.title ?? 'Grammatik-Lektion', done: false, onClick: () => setView('learn') },
            { n: '03', label: 'Tagesvokabular ansehen', done: false, onClick: () => setView('dictionary') },
          ].map(({ n, label, done, onClick }) => (
            <button
              key={n}
              type="button"
              onClick={onClick}
              className="w-full flex items-center gap-4 px-5 py-3.5 border-t border-[rgba(14,37,71,0.06)] dark:border-[rgba(250,246,236,0.06)] transition-colors hover:bg-[rgba(201,162,78,0.04)]"
            >
              <span className="font-serif text-[13px] font-semibold italic text-[#C9A24E] shrink-0 w-6">{n}</span>
              <span className={cn(
                'flex-1 text-sm font-medium text-left',
                done ? 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] line-through' : 'text-[#0E2547] dark:text-[#FAF6EC]'
              )}>{label}</span>
              <ChevronRight size={14} className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] shrink-0" />
            </button>
          ))}
        </motion.div>

        {/* Weekly chart card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white dark:bg-[#16315A] rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] p-5"
        >
          <p className="df-eyebrow mb-4">Diese Woche</p>
          <WeeklyLearningChart studySessions={progress.studySessions} />
        </motion.div>

        {/* 2-column bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-3"
        >
          {/* Daily Word card */}
          <button
            onClick={() => setView('dictionary')}
            className="bg-white dark:bg-[#16315A] rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] p-4 text-left transition-colors hover:border-[rgba(201,162,78,0.40)]"
          >
            <p className="df-eyebrow mb-2">Wort des Tages</p>
            {dailyWord ? (
              <>
                <p className="font-serif text-[20px] font-semibold text-[#0E2547] dark:text-[#FAF6EC] leading-tight">{dailyWord.word}</p>
                <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] mt-1">{dailyWord.translation}</p>
              </>
            ) : (
              <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Wörterbuch öffnen</p>
            )}
            {dailyWords.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDailyWordIndex((i) => (i + 1) % dailyWords.length);
                  setVocabBrowseCount((c) => c + 1);
                }}
                className="mt-3 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#C9A24E]"
              >
                Nächstes →
              </button>
            )}
          </button>

          {/* Story card */}
          <button
            onClick={() => setView(storyFeature.enabled ? 'story' : 'profile')}
            className="bg-[#0E2547] dark:bg-[#16315A] rounded-2xl border border-[rgba(201,162,78,0.30)] p-4 text-left relative overflow-hidden transition-opacity active:opacity-80"
          >
            <div className="absolute top-2 right-2">
              <span className="font-serif text-[56px] font-semibold italic text-[rgba(201,162,78,0.18)] leading-none select-none">A</span>
            </div>
            <p className="df-eyebrow mb-2">KI-Geschichten</p>
            <p className="font-serif text-[16px] font-semibold text-[#FAF6EC] leading-tight relative z-10">
              {storyFeature.enabled ? (
                <>Neue <em style={{ color: '#C9A24E', fontStyle: 'italic' }}>Geschichte</em> erstellen</>
              ) : (
                <>KI-Schlüssel <em style={{ color: '#C9A24E', fontStyle: 'italic' }}>einrichten</em></>
              )}
            </p>
            <p className="text-[10px] font-medium text-[rgba(250,246,236,0.55)] mt-1 relative z-10">
              {storyFeature.enabled ? 'Immersives Lesen' : 'Gemini API benötigt'}
            </p>
          </button>
        </motion.div>

        {/* Features grid */}
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-3"
        >
          <p className="df-eyebrow">Alle Funktionen</p>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: 'Lernpfad', sub: 'Grammatik', icon: GraduationCap, view: 'learn' as AppView },
              { label: 'Wörterbuch', sub: 'Suche & Speichern', icon: BookOpen, view: 'dictionary' as AppView },
              { label: 'Phrasebook', sub: 'Alltagssätze', icon: MessageSquare, view: 'phrasebook' as AppView },
              { label: 'KI Storys', sub: storyFeature.enabled ? 'Jetzt generieren' : 'Schlüssel nötig', icon: Sparkles, view: (storyFeature.enabled ? 'story' : 'profile') as AppView, badge: storyFeature.enabled ? 'AI' : undefined },
              { label: 'Aussprache', sub: 'Sprechen & Vergleich', icon: Mic2, view: 'quiz' as AppView },
              { label: 'Gespeichert', sub: 'Markierte Wörter', icon: Star, view: 'starred' as AppView },
            ].map(({ label, sub, icon: Icon, view, badge }) => (
              <button
                key={label}
                onClick={() => setView(view)}
                className="relative flex flex-col items-center gap-2 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] py-4 px-2 text-center transition-all hover:border-[rgba(201,162,78,0.40)]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)] text-[#0E2547] dark:text-[#FAF6EC]">
                  <Icon size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#0E2547] dark:text-[#FAF6EC] leading-tight">{label}</p>
                  <p className="text-[9px] font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] mt-0.5 leading-tight">{sub}</p>
                </div>
                {badge && (
                  <span className="absolute right-1.5 top-1.5 rounded-sm bg-[#C9A24E] px-1 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[#0E2547]">
                    {badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Weak Areas */}
        {(progress.weakWords.length > 0 || progress.weakGrammar.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <WeakAreasCard weakWords={progress.weakWords} weakGrammar={progress.weakGrammar} />
          </motion.div>
        )}

        {/* Flashcard quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="space-y-2"
        >
          <motion.button
            onClick={() => setView('srs')}
            className="w-full flex items-center justify-between gap-4 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] px-5 py-4 text-left transition-colors hover:border-[rgba(201,162,78,0.40)]"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
                dueCount > 0 ? 'bg-[#0E2547] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]' : 'bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)] text-[#0E2547] dark:text-[#FAF6EC]',
              )}>
                <Brain size={18} />
              </div>
              <div>
                <p className="df-eyebrow mb-0.5">{dueCount > 0 ? 'Weiterlernen' : 'Flashcards'}</p>
                <p className="text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
                  {dueCount > 0 ? `${dueCount} Karten fällig` : 'Alles erledigt — super!'}
                </p>
              </div>
            </div>
            <ArrowRight size={16} className="shrink-0 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
          </motion.button>

          <button
            onClick={() => { queueCreateFlashcardIntent(); setView('srs'); }}
            className="w-full flex items-center justify-between gap-4 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] px-5 py-4 text-left transition-colors hover:border-[rgba(201,162,78,0.40)]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)] text-[#0E2547] dark:text-[#FAF6EC]">
                <Brain size={18} />
              </div>
              <div>
                <p className="df-eyebrow mb-0.5">Schnellzugang</p>
                <p className="text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Karteikarte erstellen</p>
              </div>
            </div>
            <ChevronRight size={16} className="shrink-0 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
          </button>
        </motion.div>
      </div>

      <StreakCalendarModal
        open={streakCalendarOpen}
        onClose={() => setStreakCalendarOpen(false)}
        streak={profile.streak ?? 0}
        studySessions={progress.studySessions}
      />
    </div>
  );
}
