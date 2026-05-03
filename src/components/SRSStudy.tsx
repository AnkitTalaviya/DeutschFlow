import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowLeft, BookOpenText, Filter, Layers3, PlusCircle, RotateCcw, Sparkles, Star } from 'lucide-react';

import { GERMAN_LEVELS } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { useFlashcardSession } from '../hooks/useFlashcardSession';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useSRSDeck } from '../hooks/useSRSDeck';
import {
  collectDeckThemes,
  DEFAULT_DECK_FILTERS,
  filterDeck,
  isCardDue,
  matchesDeckFilters,
  sortDeckForStudy,
  type DeckFiltersState,
} from '../lib/srs/filters';
import { buildDisplayWord, isFlashcardEditable } from '../lib/srs/defaults';
import { recordFlashcardStudyCompletion } from '../lib/progress/studyProgress';
import { flashcardRepository } from '../lib/content/flashcardRepository';
import { learningPathRepository } from '../lib/content/learningPathRepository';
import { convertContentFlashcardToSRSItem } from '../lib/flashcards/contentDeck';
import { LEARN_DECK_INTENT_KEY, type LearnDeckIntent } from '../lib/learn/activityIntents';
import { recordLearningActivityProgress } from '../lib/learn/progressService';
import type { AppView, FlashcardDraft, SRSItem, SRSRating } from '../types';
import { FlashcardCreateModal } from './flashcards/FlashcardCreateModal';
import { FlashcardEmptyState } from './flashcards/FlashcardEmptyState';
import { FlashcardFilters } from './flashcards/FlashcardFilters';
import { FlashcardSessionComplete } from './flashcards/FlashcardSessionComplete';
import { FlashcardStudy } from './flashcards/FlashcardStudy';
import { FlashcardThemeGenerator } from './flashcards/FlashcardThemeGenerator';

function triggerHaptic(pattern: number | number[]) {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
}

function buildSessionTitle(filters: DeckFiltersState) {
  const labels: string[] = [];

  if (filters.dueOnly) labels.push('Due');
  if (filters.starredOnly) labels.push('Starred');
  if (filters.status !== 'all') labels.push(filters.status.replace('_', ' '));
  if (filters.level !== 'all') labels.push(filters.level);
  if (filters.partOfSpeech !== 'all') labels.push(filters.partOfSpeech);
  if (filters.theme) labels.push(filters.theme);

  return labels.length > 0 ? labels.join(' / ') : 'All Flashcards';
}

type QuickPracticePreset = 'due' | 'new' | 'starred' | 'learn_again';

const QUICK_PRACTICE_STORAGE_PREFIX = 'deutschflow:srs:quick-practice';

function getQuickPracticeStorageKey(userId: string) {
  return `${QUICK_PRACTICE_STORAGE_PREFIX}:${userId}`;
}

function buildFiltersForPreset(preset: QuickPracticePreset): DeckFiltersState {
  switch (preset) {
    case 'due':
      return { ...DEFAULT_DECK_FILTERS, dueOnly: true, status: 'all', starredOnly: false, theme: '', partOfSpeech: 'all', level: 'all' };
    case 'new':
      return { ...DEFAULT_DECK_FILTERS, dueOnly: false, status: 'new', starredOnly: false, theme: '', partOfSpeech: 'all', level: 'all' };
    case 'starred':
      return { ...DEFAULT_DECK_FILTERS, dueOnly: false, status: 'all', starredOnly: true, theme: '', partOfSpeech: 'all', level: 'all' };
    case 'learn_again':
      return { ...DEFAULT_DECK_FILTERS, dueOnly: false, status: 'learn_again', starredOnly: false, theme: '', partOfSpeech: 'all', level: 'all' };
  }
}

function getMatchingDeck(items: SRSItem[], filters: DeckFiltersState) {
  return sortDeckForStudy(items).filter((item) => matchesDeckFilters(item, filters));
}

export function SRSStudy({ setView }: { setView: (view: AppView) => void }) {
  const { user, profile } = useAuth();
  const { items, loading, error, upsertCard, bulkAddCards, updateCard, toggleStar, reviewCard } = useSRSDeck();
  const { speak, error: speechError, mobileTip } = useSpeechSynthesis();
  const [filters, setFilters] = useState<DeckFiltersState>(DEFAULT_DECK_FILTERS);
  const [activeQuickPreset, setActiveQuickPreset] = useState<QuickPracticePreset | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<SRSItem | null>(null);
  const completionKeyRef = useRef('');
  const learningDeckIntentRef = useRef<LearnDeckIntent | null>(null);

  const session = useFlashcardSession({
    onReview: reviewCard,
  });

  const currentItemEditable = session.currentItem ? isFlashcardEditable(session.currentItem) : false;

  const themes = useMemo(() => collectDeckThemes(items), [items]);
  const filteredDeck = useMemo(() => filterDeck(items, filters), [items, filters]);
  const fullFilteredDeck = useMemo(() => getMatchingDeck(items, filters), [items, filters]);

  const stats = useMemo(() => {
    return {
      due: items.filter((item) => isCardDue(item)).length,
      newCards: items.filter((item) => item.status === 'new').length,
      starred: items.filter((item) => item.isStarred).length,
      learnAgain: items.filter((item) => item.status === 'learn_again').length,
    };
  }, [items]);

  const persistQuickPracticePreset = (preset: QuickPracticePreset | null) => {
    if (!user || typeof window === 'undefined') {
      return;
    }

    const storageKey = getQuickPracticeStorageKey(user.uid);
    if (preset) {
      window.localStorage.setItem(storageKey, preset);
      return;
    }

    window.localStorage.removeItem(storageKey);
  };

  const resetQuickPracticePreset = () => {
    setActiveQuickPreset(null);
    persistQuickPracticePreset(null);
  };

  const updateFilters = (patch: Partial<DeckFiltersState>) => {
    setFilters((current) => ({ ...current, ...patch }));
    resetQuickPracticePreset();
    setSessionError(null);
  };

  const resetFilters = () => {
    setFilters({ ...DEFAULT_DECK_FILTERS });
    resetQuickPracticePreset();
    setSessionError(null);
  };

  const startStudyWithFilters = (nextFilters: DeckFiltersState) => {
    const nextDeck = filterDeck(items, nextFilters);

    if (nextDeck.length === 0) {
      setSessionError('No flashcards match this practice group yet.');
      return false;
    }

    setSessionError(null);
    completionKeyRef.current = '';
    learningDeckIntentRef.current = null;
    session.startSession(nextDeck, { title: buildSessionTitle(nextFilters) });
    return true;
  };

  const applyQuickPracticePreset = (preset: QuickPracticePreset) => {
    const nextFilters = buildFiltersForPreset(preset);
    setFilters(nextFilters);
    setActiveQuickPreset(preset);
    persistQuickPracticePreset(preset);
    startStudyWithFilters(nextFilters);
  };

  useEffect(() => {
    if (!user || typeof window === 'undefined') {
      setActiveQuickPreset(null);
      setFilters({ ...DEFAULT_DECK_FILTERS });
      return;
    }

    const savedPreset = window.localStorage.getItem(getQuickPracticeStorageKey(user.uid));
    if (savedPreset === 'mastered') {
      const migratedPreset: QuickPracticePreset = 'learn_again';
      window.localStorage.setItem(getQuickPracticeStorageKey(user.uid), migratedPreset);
      setActiveQuickPreset(migratedPreset);
      setFilters(buildFiltersForPreset(migratedPreset));
      return;
    }

    if (savedPreset === 'due' || savedPreset === 'new' || savedPreset === 'starred' || savedPreset === 'learn_again') {
      setActiveQuickPreset(savedPreset);
      setFilters(buildFiltersForPreset(savedPreset));
      return;
    }

    setActiveQuickPreset(null);
    setFilters({ ...DEFAULT_DECK_FILTERS });
  }, [user]);

  useEffect(() => {
    if (typeof window === 'undefined' || session.currentItem || createModalOpen || editingCard) {
      return;
    }

    const nextIntent = window.sessionStorage.getItem('deutschflow:srs:intent');
    if (nextIntent === 'create') {
      window.sessionStorage.removeItem('deutschflow:srs:intent');
      setCreateModalOpen(true);
    }
  }, [createModalOpen, editingCard, session.currentItem]);

  useEffect(() => {
    if (typeof window === 'undefined' || loading || session.currentItem || createModalOpen || editingCard) {
      return;
    }

    const rawIntent = window.sessionStorage.getItem(LEARN_DECK_INTENT_KEY);
    if (!rawIntent) {
      return;
    }

    window.sessionStorage.removeItem(LEARN_DECK_INTENT_KEY);

    let intent: LearnDeckIntent;
    try {
      intent = JSON.parse(rawIntent) as LearnDeckIntent;
    } catch {
      setSessionError('Could not read the learning deck request.');
      return;
    }

    const level = intent.level ?? profile?.level ?? 'A1';
    const themes = Array.isArray(intent.themes) ? intent.themes.filter(Boolean) : [];
    const title = intent.chapterTitle ? `${intent.chapterTitle} Flashcards` : 'Learning Path Flashcards';
    const existingDeck = sortDeckForStudy(items)
      .filter((item) => item.level === level && themes.includes(item.theme ?? ''))
      .slice(0, 20);

    let cancelled = false;

    void Promise.all(
      themes.map((theme) => flashcardRepository.getFlashcards({ level, theme })),
    )
      .then((packs) => {
        const existingWords = new Set(items.map((item) => item.word.toLowerCase()));
        const contentCards = packs
          .flat()
          .filter((card) => !existingWords.has(card.word.toLowerCase()))
          .slice(0, Math.max(0, 20 - existingDeck.length));

        if (existingDeck.length > 0 && contentCards.length === 0) {
          return { items: [] as typeof existingDeck, existingOnly: true };
        }

        if (contentCards.length === 0) {
          throw new Error('No content flashcards are available for this chapter yet.');
        }

        const drafts = contentCards.map((card) => convertContentFlashcardToSRSItem(card) as FlashcardDraft);
        return bulkAddCards(drafts).then((result) => ({ items: result.items, existingOnly: false }));
      })
      .then((result) => {
        if (cancelled) {
          return;
        }

        const studyDeck = result.existingOnly
          ? existingDeck
          : sortDeckForStudy([...existingDeck, ...result.items]).slice(0, 20);
        setFilters({ ...DEFAULT_DECK_FILTERS, dueOnly: false, status: 'all', starredOnly: false, level, theme: themes[0] ?? '', partOfSpeech: 'all' });
        setSessionError(null);
        completionKeyRef.current = '';
        learningDeckIntentRef.current = intent;
        session.startSession(studyDeck, { title });
      })
      .catch((deckError) => {
        console.error('Learning path flashcard load failed:', deckError);
        if (!cancelled) {
          setSessionError(deckError instanceof Error ? deckError.message : 'Could not load this chapter deck right now.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [bulkAddCards, createModalOpen, editingCard, items, loading, profile?.level, session, session.currentItem]);

  useEffect(() => {
    if (!session.currentItem || session.completed || createModalOpen || editingCard) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) {
        return;
      }

      if (event.code === 'Space') {
        event.preventDefault();
        triggerHaptic(10);
        session.setFlipped(!session.flipped);
        return;
      }

      // 1=Again, 2=Hard, 3=Good, 4=Easy  (keyboard shortcuts shown in UI hint)
      const ratingKey: Record<string, SRSRating> = { '1': 'again', '2': 'hard', '3': 'good', '4': 'easy' };
      if (ratingKey[event.key] && session.flipped) {
        event.preventDefault();
        const r = ratingKey[event.key]!;
        triggerHaptic(r === 'again' ? [16, 24, 16] : 18);
        void session.answerCard(r);
        return;
      }

      // Arrow key fallback: ← Hard, → Good
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        triggerHaptic([16, 24, 16]);
        void session.answerCard('hard');
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        triggerHaptic(18);
        void session.answerCard('good');
        return;
      }

      if (event.key.toLowerCase() === 's') {
        event.preventDefault();
        void toggleStar(session.currentItem.id, !session.currentItem.isStarred);
        session.patchItem(session.currentItem.id, { isStarred: !session.currentItem.isStarred });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [createModalOpen, editingCard, session, toggleStar]);

  useEffect(() => {
    if (!session.completed || session.reviewLog.length === 0 || !user) {
      return;
    }

    const completionKey = `${session.sessionTitle}:${session.reviewLog
      .map((entry) => `${entry.itemId}:${entry.rating}`)
      .join('|')}`;

    if (completionKeyRef.current === completionKey) {
      return;
    }

    completionKeyRef.current = completionKey;

    const finalizeSession = async () => {
      const knowCount = session.stats.knowCount;
      const learnAgainCount = session.stats.learnAgainCount;
      const xpEarned = session.stats.xpEarned;
      const sessionWords = session.queue.map((item) => ({ word: item.word, translation: item.translation }));

      try {
        await recordFlashcardStudyCompletion({
          uid: user.uid,
          sessionTitle: session.sessionTitle,
          totalWords: session.reviewLog.length,
          forgotCount: learnAgainCount,
          masteredCount: knowCount,
          xpEarned,
          sessionWords,
        });
      } catch (completionError) {
        console.error('Completing flashcard session failed:', completionError);
      }

      try {
        const learningDeckIntent = learningDeckIntentRef.current;
        if (learningDeckIntent?.chapterId) {
          const chapter = await learningPathRepository.getChapterById(learningDeckIntent.chapterId);
          if (chapter) {
            await recordLearningActivityProgress({
              userId: user.uid,
              chapter,
              flashcardsReviewedDelta: session.reviewLog.length,
            });
          }
        }
      } catch (learningProgressError) {
        console.error('Saving learning path flashcard progress failed:', learningProgressError);
      } finally {
        learningDeckIntentRef.current = null;
      }

      confetti({
        particleCount: 140,
        spread: 72,
        origin: { y: 0.6 },
      });
    };

    void finalizeSession();
  }, [session.completed, session.queue, session.reviewLog, session.sessionTitle, session.stats, user]);

  const startStudy = () => {
    if (filteredDeck.length === 0) {
      setSessionError('No flashcards match your current filters yet.');
      return;
    }

    setSessionError(null);
    completionKeyRef.current = '';
    learningDeckIntentRef.current = null;
    session.startSession(filteredDeck, { title: buildSessionTitle(filters) });
  };

  const handleSaveDraft = async (draft: FlashcardDraft) => {
    if (editingCard) {
      const updated = await updateCard(editingCard.id, draft);
      session.patchItem(editingCard.id, updated);
      setEditingCard(null);
      return;
    }

    await upsertCard({
      ...draft,
      level: draft.level ?? profile?.level ?? GERMAN_LEVELS[0],
    });
  };

  const handleSaveGeneratedCards = async (drafts: FlashcardDraft[], studyNow: boolean) => {
    const preparedDrafts = drafts.map((draft) => ({
      ...draft,
      level: draft.level ?? profile?.level ?? GERMAN_LEVELS[0],
    }));

    if (!studyNow) {
      await bulkAddCards(preparedDrafts);
      return;
    }

    completionKeyRef.current = '';
    learningDeckIntentRef.current = null;
    const sessionTitle = `${drafts[0]?.theme ?? 'Generated Deck'} / ${drafts[0]?.level ?? profile?.level ?? 'A1'}`;
    const result = await bulkAddCards(preparedDrafts);
    session.startSession(result.items, { title: sessionTitle });
  };

  if (session.completed) {
    return (
      <div className="mx-auto max-w-lg space-y-6 p-4 sm:p-6">
        <FlashcardSessionComplete
          title={session.sessionTitle}
          againCount={session.stats.againCount}
          hardCount={session.stats.hardCount}
          goodCount={session.stats.goodCount}
          easyCount={session.stats.easyCount}
          xpEarned={session.stats.xpEarned}
          nextReviewSummary={session.nextReviewSummary}
          canRetryAgain={session.againCardIds.length > 0}
          onRetryAgain={() => {
            completionKeyRef.current = '';
            session.retryAgainCards();
          }}
          onBackToHub={() => {
            learningDeckIntentRef.current = null;
            session.resetSession();
            setSessionError(null);
          }}
        />
      </div>
    );
  }

  if (session.currentItem) {
    return (
      <div className="mx-auto max-w-md p-3 sm:p-5">
        <FlashcardStudy
          title={session.sessionTitle}
          item={session.currentItem}
          queueLength={session.queue.length}
          currentIndex={session.currentIndex}
          progress={session.progress}
          flipped={session.flipped}
          pending={session.pending}
          error={session.error}
          editable={currentItemEditable}
          speechError={speechError}
          speechTip={mobileTip}
          onBack={() => {
            learningDeckIntentRef.current = null;
            session.resetSession();
            setSessionError(null);
          }}
          onFlip={() => {
            triggerHaptic(10);
            session.setFlipped(!session.flipped);
          }}
          onRate={(rating) => {
            triggerHaptic(rating === 'again' ? [16, 24, 16] : 18);
            void session.answerCard(rating);
          }}
          onSuspendCard={async (item) => {
            await reviewCard(item, 'again'); // persist lapse, then mark suspended
            session.patchItem(item.id, { suspended: true, status: 'suspended' });
          }}
          onToggleStar={() => {
            const nextStarred = !session.currentItem?.isStarred;
            void toggleStar(session.currentItem.id, nextStarred);
            session.patchItem(session.currentItem.id, { isStarred: nextStarred });
          }}
          onEdit={() => {
            if (currentItemEditable) {
              setEditingCard(session.currentItem);
            }
          }}
          onSpeakWord={() => {
            speak(session.currentItem.word, { lang: 'de-DE' });
          }}
          onSpeakExample={(text) => {
            speak(text, { lang: 'de-DE' });
          }}
        />

        <FlashcardCreateModal
          open={Boolean(editingCard)}
          title="Edit Flashcard"
          submitLabel="Save Changes"
          initialDraft={
            editingCard
              ? {
                  word: editingCard.word,
                  translation: editingCard.translation,
                  article: editingCard.article,
                  gender: editingCard.gender,
                  partOfSpeech: editingCard.partOfSpeech,
                  pronunciation: editingCard.pronunciation,
                  examples: editingCard.examples,
                  example: editingCard.example,
                  level: editingCard.level,
                  theme: editingCard.theme,
                  tags: editingCard.tags,
                  notes: editingCard.notes,
                  isStarred: editingCard.isStarred,
                  source: editingCard.source,
                }
              : {
                  word: '',
                  translation: '',
                }
          }
          onClose={() => setEditingCard(null)}
          onSave={handleSaveDraft}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg space-y-6 p-4 sm:p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Flashcards</h1>
        <button
          onClick={() => setView('dashboard')}
          className="rounded-2xl bg-slate-100 p-3 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
          aria-label="Back to dashboard"
        >
          <ArrowLeft size={18} />
        </button>
      </header>

      <section className="grid grid-cols-2 gap-3">
        {[
          { label: 'Due', value: stats.due, icon: RotateCcw, preset: 'due' as const },
          { label: 'New', value: stats.newCards, icon: PlusCircle, preset: 'new' as const },
          { label: 'Starred', value: stats.starred, icon: Star, preset: 'starred' as const },
          { label: 'Learn Again', value: stats.learnAgain, icon: RotateCcw, preset: 'learn_again' as const },
        ].map((entry) => {
          const Icon = entry.icon;
          const isActive = activeQuickPreset === entry.preset;
          return (
            <button
              key={entry.label}
              type="button"
              onClick={() => applyQuickPracticePreset(entry.preset)}
              disabled={loading || entry.value === 0}
              aria-label={`Practice ${entry.label.toLowerCase()} flashcards`}
              className={[
                'rounded-[1.75rem] border p-4 text-left shadow-sm transition-all',
                isActive
                  ? 'border-indigo-200 bg-indigo-50 shadow-indigo-100 dark:border-indigo-800/60 dark:bg-indigo-950/30 dark:shadow-none'
                  : 'border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900',
                loading || entry.value === 0
                  ? 'cursor-not-allowed opacity-60'
                  : 'hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]',
              ].join(' ')}
            >
              <div className="flex items-center justify-between">
                <div
                  className={[
                    'rounded-2xl p-3',
                    isActive
                      ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                      : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300',
                  ].join(' ')}
                >
                  <Icon size={18} />
                </div>
                <p className="text-2xl font-black text-slate-900 dark:text-white">{entry.value}</p>
              </div>
              <p className="mt-3 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                {entry.label}
              </p>
            </button>
          );
        })}
      </section>

      {(stats.learnAgain + stats.starred) > 0 && (
        <button
          type="button"
          onClick={() => {
            if (typeof window !== 'undefined') {
              window.sessionStorage.setItem('deutschflow:story:intent', 'review');
            }
            setView('story');
          }}
          className="flex w-full items-center justify-between gap-4 rounded-[1.75rem] border border-indigo-100 bg-indigo-50 p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-indigo-900/40 dark:bg-indigo-950/20"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-2xl bg-indigo-600 p-3 text-white">
              <Sparkles size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black text-slate-900 dark:text-white">Create review story</p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                Practice Learn Again and starred words in one AI story with fresh examples.
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[10px] font-black text-indigo-600 dark:bg-slate-900 dark:text-indigo-300">
            {stats.learnAgain + stats.starred}
          </span>
        </button>
      )}

      <section className="space-y-4 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Choose what to study</h2>
          </div>
          <button
            onClick={() => setFiltersOpen(true)}
            className="rounded-2xl bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            aria-label="Open flashcard filters"
          >
            <Filter size={18} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Due Now', onClick: () => updateFilters({ dueOnly: true, status: 'all', starredOnly: false }) },
            { label: 'New Cards', onClick: () => updateFilters({ dueOnly: false, status: 'new', starredOnly: false }) },
            { label: 'Starred', onClick: () => updateFilters({ dueOnly: false, status: 'all', starredOnly: true }) },
            { label: 'Learn Again', onClick: () => updateFilters({ dueOnly: false, status: 'learn_again', starredOnly: false }) },
          ].map((entry) => (
            <button
              key={entry.label}
              onClick={entry.onClick}
              className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-slate-500 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
            >
              {entry.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              filters.dueOnly && 'Due',
              filters.starredOnly && 'Starred',
              filters.status !== 'all' ? filters.status.replace('_', ' ') : '',
              filters.level !== 'all' ? filters.level : '',
              filters.partOfSpeech !== 'all' ? filters.partOfSpeech : '',
              filters.theme,
            ].filter(Boolean) as string[]
          ).map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-indigo-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300"
              >
                {chip}
              </span>
            ))}
        </div>

        {sessionError && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
            {sessionError}
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            onClick={startStudy}
            disabled={loading || filteredDeck.length === 0}
            className="rounded-2xl bg-slate-900 px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white disabled:bg-slate-300 dark:bg-white dark:text-slate-900 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
          >
            Start Session ({filteredDeck.length})
          </button>
          <button
            onClick={() => setCreateModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <PlusCircle size={16} />
            Create Flashcard
          </button>
        </div>
      </section>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((index) => (
            <div key={index} className="h-28 animate-pulse rounded-[1.75rem] bg-slate-100 dark:bg-slate-800" />
          ))}
        </div>
      ) : error ? (
        <FlashcardEmptyState title="Deck unavailable" description={error} />
      ) : items.length === 0 ? (
        <FlashcardEmptyState
          title="Your flashcard deck is empty"
          description="Create your first card manually, or generate a themed pack and save it to your SRS deck."
          actionLabel="Create first card"
          onAction={() => setCreateModalOpen(true)}
        />
      ) : filteredDeck.length === 0 ? (
        <FlashcardEmptyState
          title="No cards match these filters"
          description="Try widening the filters, or create a few new cards before starting your next session."
          actionLabel="Reset filters"
          onAction={resetFilters}
        />
      ) : (
        <section className="space-y-4 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <Layers3 size={18} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Session Preview</p>
              <h3 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                {filteredDeck.length} cards ready
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {filteredDeck.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{buildDisplayWord(item.word, item.article)}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.translation}</p>
                </div>
                <div className="flex flex-wrap justify-end gap-2">
                  {item.partOfSpeech && (
                    <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                      {item.partOfSpeech}
                    </span>
                  )}
                  {item.theme && (
                    <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:bg-slate-900 dark:text-indigo-300">
                      {item.theme}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <FlashcardThemeGenerator
        defaultLevel={profile?.level ?? 'A1'}
        existingItems={items}
        onSaveCards={handleSaveGeneratedCards}
      />

      <button
        onClick={() => setView('dashboard')}
        className="flex w-full items-center justify-center gap-2 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 transition-colors hover:text-slate-900 dark:text-slate-600 dark:hover:text-slate-300"
      >
        <BookOpenText size={14} />
        Back to Dashboard
      </button>

      <FlashcardFilters
        open={filtersOpen}
        filters={filters}
        themes={themes}
        matchCount={fullFilteredDeck.length}
        onClose={() => setFiltersOpen(false)}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      <FlashcardCreateModal
        open={createModalOpen}
        title="Create Flashcard"
        submitLabel="Save Flashcard"
        initialDraft={{
          word: '',
          translation: '',
          level: profile?.level ?? 'A1',
          examples: [{ de: '', en: '' }, { de: '', en: '' }],
          isStarred: true,
          source: 'custom',
        }}
        onClose={() => setCreateModalOpen(false)}
        onSave={handleSaveDraft}
      />
    </div>
  );
}
