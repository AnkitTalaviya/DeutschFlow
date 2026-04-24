import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import {
  ArrowLeft,
  Check,
  X,
  Volume2,
  Star,
  Loader2,
  Brain,
  Zap,
  PlusCircle,
  ArrowRight,
} from 'lucide-react';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import confetti from 'canvas-confetti';

import { db } from '../lib/firebase';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAIClient } from '../hooks/useAIClient';
import { SRSItem, AppView } from '../types';
import { AIProviderGate } from './AIProviderGate';

export function SRSStudy({ setView }: { setView: (view: AppView) => void }) {
  const { user, profile } = useAuth();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { generateThemedVocabulary } = useAIClient();
  const [items, setItems] = useState<SRSItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [studyConfig, setStudyConfig] = useState<{ count: number; theme: string } | null>(null);
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);
  const [customCard, setCustomCard] = useState({ word: '', translation: '', example: '' });
  const [savingCustom, setSavingCustom] = useState(false);
  const [sessionStats, setSessionStats] = useState({ forgot: 0, mastered: 0 });
  const themedFeature = getFeatureAvailability('themed_flashcards');

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  const xInput = [-150, 0, 150];
  const color = useTransform(x, xInput, ['#f43f5e', '#6366f1', '#10b981']);

  const startStudy = async (count: number, theme: string) => {
    if (!user) return;

    setLoading(true);
    setError(null);
    setItems([]);
    setCurrentIndex(0);
    setShowAnswer(false);

    try {
      if (theme === 'Review Due') {
        const dueQuery = query(
          collection(db, `users/${user.uid}/srs_items`),
          where('nextReview', '<=', new Date().toISOString()),
          limit(count),
        );
        const snapshot = await getDocs(dueQuery);
        const fetched = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() } as SRSItem));
        setItems(fetched);
      } else {
        if (!themedFeature.enabled || !profile) {
          openSetup(themedFeature.setupMode);
          setLoading(false);
          return;
        }

        const generated = await generateThemedVocabulary({
          level: profile.level,
          theme,
          count,
        });

        const transientItems: SRSItem[] = (Array.isArray(generated) ? generated : []).map((value, index) => ({
          id: `temp-${index}`,
          word: value.word,
          translation: value.translation,
          pronunciation: value.pronunciation,
          example: value.example,
          nextReview: new Date().toISOString(),
          interval: 1,
          easeFactor: 2.5,
          repetitionCount: 0,
          isStarred: false,
        }));
        setItems(transientItems);
      }

      setStudyConfig({ count, theme });
    } catch (studyError) {
      console.error('Study start error:', studyError);
      setError(formatProviderError(studyError));
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleStar = async (itemId: string, currentStarred: boolean) => {
    if (!user) return;

    if (itemId.startsWith('temp')) {
      setItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, isStarred: !currentStarred } : item)));
      return;
    }

    try {
      await updateDoc(doc(db, `users/${user.uid}/srs_items`, itemId), {
        isStarred: !currentStarred,
      });
      setItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, isStarred: !currentStarred } : item)));
    } catch (starError) {
      console.error('Error starring item:', starError);
    }
  };

  const handleScore = async (quality: number) => {
    if (items.length === 0 || !user) return;

    const item = items[currentIndex];

    if (quality >= 3) {
      setSessionStats((prev) => ({ ...prev, mastered: prev.mastered + 1 }));
    } else {
      setSessionStats((prev) => ({ ...prev, forgot: prev.forgot + 1 }));
    }

    if (item.id.startsWith('temp')) {
      try {
        await addDoc(collection(db, `users/${user.uid}/srs_items`), {
          word: item.word,
          translation: item.translation,
          pronunciation: item.pronunciation || '',
          example: item.example,
          interval: 1,
          easeFactor: 2.5,
          repetitionCount: quality >= 3 ? 1 : 0,
          nextReview: new Date(Date.now() + 86400000).toISOString(),
          isStarred: !!item.isStarred,
          createdAt: serverTimestamp(),
        });
      } catch (saveError) {
        console.error('Error adding new word to SRS:', saveError);
      }
    } else {
      let nextInterval = item.interval;
      let nextEase = item.easeFactor;

      if (quality >= 3) {
        if (item.repetitionCount === 0) nextInterval = 1;
        else if (item.repetitionCount === 1) nextInterval = 6;
        else nextInterval = Math.round(item.interval * item.easeFactor);

        nextEase = Math.max(
          1.3,
          item.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
        );
      } else {
        nextInterval = 1;
      }

      const nextReview = new Date();
      nextReview.setDate(nextReview.getDate() + nextInterval);

      const itemRef = doc(db, `users/${user.uid}/srs_items`, item.id);
      await updateDoc(itemRef, {
        nextReview: nextReview.toISOString(),
        interval: nextInterval,
        easeFactor: nextEase,
        repetitionCount: quality >= 3 ? item.repetitionCount + 1 : 0,
        lastReviewed: serverTimestamp(),
      });
    }

    if (currentIndex + 1 < items.length) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
      x.set(0);
      return;
    }

    const finalMastered = quality >= 3 ? sessionStats.mastered + 1 : sessionStats.mastered;
    const finalForgot = quality < 3 ? sessionStats.forgot + 1 : sessionStats.forgot;

    try {
      await addDoc(collection(db, `users/${user.uid}/study_sessions`), {
        date: new Date().toISOString(),
        totalWords: items.length,
        forgotCount: finalForgot,
        masteredCount: finalMastered,
        theme: studyConfig?.theme || 'Custom',
        createdAt: serverTimestamp(),
      });
    } catch (sessionError) {
      console.error('Error saving session log:', sessionError);
    }

    try {
      const todayISO = new Date().toISOString().split('T')[0];
      const yesterdayDate = new Date();
      yesterdayDate.setDate(yesterdayDate.getDate() - 1);
      const yesterdayISO = yesterdayDate.toISOString().split('T')[0];

      const lastStudyDate = profile?.lastStudyDate ?? '';
      const isNewDay = lastStudyDate !== todayISO;

      let newStreak = profile?.streak ?? 0;
      if (isNewDay) {
        newStreak = lastStudyDate === yesterdayISO ? newStreak + 1 : 1;
      }

      const xpEarned = finalMastered * 10 + finalForgot * 2;
      const sessionWords = items.map((entry) => ({ word: entry.word, translation: entry.translation }));
      const todayWords = isNewDay ? sessionWords : [...(profile?.todayWords ?? []), ...sessionWords];

      await updateDoc(doc(db, 'users', user.uid), {
        xp: (profile?.xp ?? 0) + xpEarned,
        streak: newStreak,
        lastActive: new Date().toISOString(),
        lastStudyDate: todayISO,
        todayWords,
      });
    } catch (profileError) {
      console.error('Error updating profile after session:', profileError);
    }

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });
    setView('dashboard');
  };

  const onDragEnd = (_event: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x > 100) {
      void handleScore(5);
    } else if (info.offset.x < -100) {
      void handleScore(1);
    }
  };

  const handleSaveCustom = async (event: FormEvent) => {
    event.preventDefault();
    if (!user || !customCard.word || !customCard.translation) return;

    setSavingCustom(true);

    try {
      await addDoc(collection(db, `users/${user.uid}/srs_items`), {
        ...customCard,
        interval: 1,
        easeFactor: 2.5,
        repetitionCount: 0,
        nextReview: new Date().toISOString(),
        isStarred: true,
        createdAt: serverTimestamp(),
      });
      setCustomCard({ word: '', translation: '', example: '' });
      setIsCreatingCustom(false);
      confetti({ particleCount: 50, spread: 40 });
    } catch (saveError) {
      console.error('Error saving custom card:', saveError);
    } finally {
      setSavingCustom(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F0F4FF] dark:bg-slate-900">
        <div className="space-y-4 text-center">
          <Loader2 size={48} className="mx-auto animate-spin text-indigo-600" />
          <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Curating Session...</p>
        </div>
      </div>
    );
  }

  if (!studyConfig) {
    return (
      <div className="mx-auto max-w-lg space-y-8 p-4 pb-24 transition-colors duration-300 sm:p-6">
        <header className="space-y-2">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
              Session
            </h1>
            <div className="flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white dark:bg-indigo-600">
              <Brain size={12} /> Study Hub
            </div>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest leading-none text-slate-400 dark:text-slate-500">
            Spaced Repetition Practice
          </p>
        </header>

        {error && (
          <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-200">
            {error}
          </div>
        )}

        <section className="space-y-4">
          <div className="flex items-center gap-4 px-1">
            <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Discovery
            </h3>
            <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
          </div>
          <button
            onClick={() => setIsCreatingCustom((current) => !current)}
            className="group flex w-full items-center justify-between rounded-2xl border border-indigo-100 bg-indigo-50 p-5 text-left shadow-sm transition-all hover:bg-indigo-100 dark:border-indigo-900/40 dark:bg-indigo-900/30 dark:hover:bg-indigo-900/50"
          >
            <div className="flex items-center gap-4">
              <PlusCircle size={20} className="text-indigo-600 dark:text-indigo-400" />
              <div>
                <h4 className="mb-0.5 text-lg font-bold leading-tight text-slate-900 dark:text-white">Custom Flashcard</h4>
                <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
                  Add your own words manually
                </p>
              </div>
            </div>
            <ArrowRight size={16} className="text-indigo-300 dark:text-indigo-700" />
          </button>

          <AnimatePresence>
            {isCreatingCustom && (
              <motion.form
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                onSubmit={(event) => {
                  void handleSaveCustom(event);
                }}
                className="space-y-4 overflow-hidden rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-1">
                  <label className="px-1 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    German Word
                  </label>
                  <input
                    required
                    type="text"
                    value={customCard.word}
                    onChange={(event) => setCustomCard({ ...customCard, word: event.target.value })}
                    placeholder="e.g. Fernweh"
                    className="w-full rounded-xl border border-slate-100 bg-slate-50 p-3 font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="px-1 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Translation
                  </label>
                  <input
                    required
                    type="text"
                    value={customCard.translation}
                    onChange={(event) => setCustomCard({ ...customCard, translation: event.target.value })}
                    placeholder="e.g. Wanderlust"
                    className="w-full rounded-xl border border-slate-100 bg-slate-50 p-3 font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="px-1 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Example Sentence
                  </label>
                  <textarea
                    value={customCard.example}
                    onChange={(event) => setCustomCard({ ...customCard, example: event.target.value })}
                    placeholder="e.g. Ich habe Fernweh nach den Alpen."
                    className="w-full rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    rows={2}
                  />
                </div>
                <button
                  disabled={savingCustom}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 p-4 font-bold text-white transition-all hover:bg-indigo-700 disabled:bg-slate-200 dark:disabled:bg-slate-800"
                >
                  {savingCustom ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                  Save to Flashcards
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-4 px-1">
            <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Maintenance
            </h3>
            <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="px-2 text-xs font-medium text-slate-400 dark:text-slate-500">Review words due for practice.</p>
            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 15, 20].map((count) => (
                <button
                  key={count}
                  onClick={() => {
                    void startStudy(count, 'Review Due');
                  }}
                  className="rounded-xl border border-slate-100 bg-slate-50 py-4 text-lg font-bold text-slate-800 transition-all hover:bg-slate-900 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-indigo-600"
                >
                  {count}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-4 px-1">
            <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              New Learning
            </h3>
            <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
          </div>
          <AIProviderGate feature="themed_flashcards" mode="overlay">
            <div className="grid grid-cols-1 gap-3">
              {['At the Bakery', 'Daily Routine', 'Digital World', 'Nature & Climate', 'Emotional Health'].map(
                (theme, index) => (
                  <button
                    key={theme}
                    onClick={() => {
                      void startStudy(10, theme);
                    }}
                    className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 text-left shadow-sm transition-all hover:border-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-400"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-[10px] font-bold text-slate-300 dark:text-slate-700">0{index + 1}</div>
                      <div>
                        <h4 className="mb-0.5 text-lg font-bold leading-tight text-slate-900 dark:text-white">{theme}</h4>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                          Level {profile?.level}
                        </p>
                      </div>
                    </div>
                    <Zap
                      size={16}
                      className="text-slate-200 transition-all group-hover:text-indigo-600 dark:text-slate-800 dark:group-hover:text-indigo-400"
                    />
                  </button>
                ),
              )}
            </div>
          </AIProviderGate>
        </section>

        <button
          onClick={() => setView('dashboard')}
          className="flex w-full items-center justify-center gap-2 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 transition-colors hover:text-slate-900 dark:text-slate-600 dark:hover:text-slate-300"
        >
          <ArrowLeft size={12} /> Back to Dashboard
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex h-screen flex-col items-center justify-center space-y-6 bg-[#F0F4FF] p-6 text-center dark:bg-slate-900">
        <div className="flex h-24 w-24 items-center justify-center rounded-[2.5rem] border-2 border-indigo-50 bg-white text-indigo-600 shadow-xl shadow-indigo-100/50 dark:border-slate-700 dark:bg-slate-800 dark:shadow-none">
          <Brain size={48} className="text-rose-500" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black italic tracking-tighter text-slate-800 dark:text-white">Queue Empty!</h2>
          <p className="px-4 font-medium text-slate-400 dark:text-slate-500">
            You do not have any flashcards due for review right now.
          </p>
        </div>
        <div className="space-y-4 rounded-[2rem] border border-indigo-100 bg-indigo-50 p-6 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <Zap size={24} className="mx-auto text-indigo-600" />
          <p className="text-xs font-bold uppercase tracking-widest leading-relaxed text-indigo-900 dark:text-indigo-300">
            {themedFeature.enabled
              ? 'Why not learn some new words using a themed session?'
              : 'Add a custom flashcard, or connect your AI provider to unlock themed sessions.'}
          </p>
          <button
            onClick={() => {
              if (themedFeature.enabled) {
                setStudyConfig(null);
              } else {
                openSetup(themedFeature.setupMode);
              }
            }}
            className="w-full rounded-2xl bg-indigo-600 p-4 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-200 dark:shadow-none"
          >
            {themedFeature.enabled ? 'Try a Theme' : 'Connect AI'}
          </button>
        </div>
        <button
          onClick={() => setView('dashboard')}
          className="text-[10px] font-black uppercase tracking-widest text-slate-400 transition-colors hover:text-indigo-600"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const currentItem = items[currentIndex];

  return (
    <div className="mx-auto flex h-screen max-w-lg flex-col overflow-hidden bg-[#F0F4FF] transition-colors duration-300 dark:bg-slate-900">
      <header className="flex items-center space-x-4 border-b border-indigo-100 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <button
          onClick={() => setView('dashboard')}
          className="text-slate-400 transition-colors hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-400"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <motion.div
              className="h-full bg-indigo-600 dark:bg-indigo-500"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
            />
          </div>
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {currentIndex + 1}/{items.length}
        </span>
      </header>

      <main className="relative flex flex-1 flex-col items-center justify-center space-y-10 p-6">
        <div
          className="pointer-events-none absolute left-10 top-10 font-black text-rose-500 opacity-0 transition-opacity dark:text-rose-400"
          style={{ opacity: x.get() < -50 ? 1 : 0 }}
        >
          RETRY
        </div>
        <div
          className="pointer-events-none absolute right-10 top-10 font-black text-emerald-500 opacity-0 transition-opacity dark:text-emerald-400"
          style={{ opacity: x.get() > 50 ? 1 : 0 }}
        >
          GOT IT
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentItem.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={onDragEnd}
            style={{ x, rotate, opacity, borderColor: color, perspective: 1000 }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0, x: x.get() < 0 ? -200 : 200 }}
            className="relative aspect-[4/5] w-full cursor-grab preserve-3d active:cursor-grabbing"
          >
            <motion.div
              animate={{ rotateY: showAnswer ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative h-full w-full preserve-3d"
            >
              <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center rounded-[2.5rem] border-4 border-white bg-white p-10 text-center shadow-2xl dark:border-slate-700 dark:bg-slate-800">
                <div className="absolute right-10 top-10 flex space-x-2">
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      void toggleStar(currentItem.id, !!currentItem.isStarred);
                    }}
                    className={cn(
                      'rounded-xl p-2 transition-all',
                      currentItem.isStarred
                        ? 'bg-amber-100 text-amber-500 shadow-sm dark:bg-amber-900/30 dark:text-amber-400'
                        : 'bg-slate-50 text-slate-300 dark:bg-slate-700 dark:text-slate-600',
                    )}
                  >
                    <Star size={18} fill={currentItem.isStarred ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div className="pointer-events-none select-none space-y-6">
                  <h2 className="text-5xl font-black italic leading-none tracking-tighter text-slate-800 dark:text-white">
                    {currentItem.word}
                  </h2>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 dark:text-slate-600">
                    TAP TO FLIP
                  </p>
                </div>

                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    setShowAnswer(true);
                  }}
                  className="mt-12 rounded-2xl bg-indigo-600 px-10 py-4 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-100 transition-all hover:scale-105 active:scale-95 dark:bg-indigo-500 dark:shadow-none"
                >
                  Reveal Answer
                </button>
              </div>

              <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center rounded-[2.5rem] border-4 border-indigo-500 bg-indigo-600 p-10 text-center text-white shadow-2xl [transform:rotateY(180deg)] dark:border-indigo-400 dark:bg-indigo-700">
                <div className="pointer-events-none select-none space-y-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-200 dark:text-indigo-400">
                    TRANSLATION & PRONUNCIATION
                  </p>
                  <div className="space-y-1">
                    <h3 className="text-4xl font-black italic leading-tight tracking-tight">{currentItem.translation}</h3>
                    {currentItem.pronunciation && (
                      <p className="animate-pulse text-xs font-bold uppercase tracking-widest text-indigo-300 dark:text-indigo-400">
                        [{currentItem.pronunciation}]
                      </p>
                    )}
                  </div>
                  <div className="mx-auto h-px w-12 bg-indigo-400 opacity-30" />
                  <p className="line-clamp-4 px-4 text-sm font-medium italic text-indigo-100">
                    {currentItem.example || 'No example provided.'}
                  </p>
                </div>

                <div className="absolute bottom-10 left-10 right-10 flex justify-between gap-4 opacity-50 grayscale">
                  <div className="flex flex-col items-center">
                    <X size={20} />
                    <span className="text-[8px] font-bold">RETRY</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Check size={20} />
                    <span className="text-[8px] font-bold">GOT IT</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <button
              onClick={(event) => {
                event.stopPropagation();
                const utterance = new SpeechSynthesisUtterance(currentItem.word);
                utterance.lang = 'de-DE';
                window.speechSynthesis.speak(utterance);
              }}
              className="absolute bottom-6 left-1/2 z-20 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-xl transition-all hover:bg-indigo-50 dark:bg-slate-700 dark:text-indigo-400 dark:hover:bg-slate-600"
            >
              <Volume2 size={24} />
            </button>
          </motion.div>
        </AnimatePresence>

        <div className="select-none text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 dark:text-slate-600">
          Swipe Left to Retry • Swipe Right for Got It
        </div>
      </main>
    </div>
  );
}
