import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { Brain, Filter, PlusCircle, RefreshCw, Sparkles, Star } from 'lucide-react';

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
import { isFlashcardEditable } from '../lib/srs/defaults';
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
      .then(async (packs) => {
        const existingWords = new Set(items.map((item) => item.word.toLowerCase()));
        let contentCards = packs
          .flat()
          .filter((card) => !existingWords.has(card.word.toLowerCase()))
          .slice(0, Math.max(0, 20 - existingDeck.length));

        if (existingDeck.length > 0 && contentCards.length === 0) {
          return { items: [] as typeof existingDeck, existingOnly: true };
        }

        if (contentCards.length === 0) {
          // Theme-specific cards not found — fall back to level-wide cards
          const fallbackPack = await flashcardRepository.getFlashcards({ level });
          contentCards = fallbackPack
            .filter((card) => !existingWords.has(card.word.toLowerCase()))
            .slice(0, 20);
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

      // ← Hard, → Known
      if (event.key === 'ArrowLeft' && session.flipped) {
        event.preventDefault();
        triggerHaptic([16, 24, 16]);
        void session.answerCard('hard');
        return;
      }

      if (event.key === 'ArrowRight' && session.flipped) {
        event.preventDefault();
        triggerHaptic(18);
        session.skipCard();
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
          hardCount={session.stats.hardCount}
          knownCount={session.stats.knownCount}
          xpEarned={session.stats.xpEarned}
          nextReviewSummary={session.nextReviewSummary}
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
      <div className="mx-auto max-w-md">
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
            triggerHaptic([16, 24, 16]);
            void session.answerCard(rating);
          }}
          onKnown={() => {
            triggerHaptic(18);
            session.skipCard();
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

  const masteryPercent = items.length
    ? Math.round((items.filter((i) => i.status === 'mastered').length / items.length) * 100)
    : 0;

  const allCaughtUp = !loading && items.length > 0 && stats.due === 0;

  const PRESETS = [
    { preset: 'due' as const,         label: 'Due',         count: stats.due,        color: 'text-rose-600 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/40' },
    { preset: 'new' as const,         label: 'New',         count: stats.newCards,   color: 'text-[#0E2547] bg-[#0E2547]/8 dark:text-[#C9A24E] dark:bg-[#C9A24E]/10' },
    { preset: 'starred' as const,     label: 'Starred',     count: stats.starred,    color: 'text-amber-600 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/40' },
    { preset: 'learn_again' as const, label: 'Learn Again', count: stats.learnAgain, color: 'text-orange-600 bg-orange-50 dark:text-orange-300 dark:bg-orange-950/40' },
  ];

  return (
    <div className="mx-auto max-w-lg bg-[#FAF6EC] dark:bg-[#0E2547] min-h-screen">
      {/* Status bar spacer */}
      <div className="h-14" />

      {/* Editorial header */}
      <div className="flex items-center justify-between px-5 h-11 mb-4">
        <div>
          <p className="df-eyebrow">Studiensitzung</p>
          <h1 className="font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
            Karteikarten
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] text-[#0E2547] dark:text-[#FAF6EC]"
            aria-label="Filters"
          >
            <Filter size={16} />
          </button>
          <button
            type="button"
            onClick={() => setCreateModalOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E2547] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]"
            aria-label="Add flashcard"
          >
            <PlusCircle size={16} />
          </button>
        </div>
      </div>

      <div className="px-5 pb-28 space-y-5">

        {/* ── Hero card ──────────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-2xl bg-[#0E2547] dark:bg-[#16315A] p-5 border border-[rgba(201,162,78,0.20)]"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="df-eyebrow mb-1">SRS-Deck</p>
              <p className="font-serif text-[32px] font-semibold text-[#FAF6EC] leading-none">
                {loading ? '—' : allCaughtUp ? (
                  <span className="text-[#C9A24E]">Alles erledigt</span>
                ) : stats.due > 0 ? (
                  <><em style={{ color: '#C9A24E', fontStyle: 'italic' }}>{stats.due}</em> fällig</>
                ) : 'Keine fällig'}
              </p>
              <p className="mt-1 text-sm font-medium text-[rgba(250,246,236,0.55)]">
                {masteryPercent}% gemeistert · {stats.newCards} neu · {stats.learnAgain} wiederholen
              </p>
            </div>
            <span className="font-sans font-bold text-[11px] tracking-[0.14em] px-2.5 py-1 rounded-[4px] bg-[rgba(201,162,78,0.18)] text-[#E0BC6B] border border-[rgba(201,162,78,0.40)]">
              {items.length} Karten
            </span>
          </div>

          {/* Gold progress bar */}
          <div className="mb-5 h-0.5 bg-[rgba(250,246,236,0.15)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C9A24E] transition-all duration-700"
              style={{ width: `${masteryPercent}%` }}
            />
          </div>

          {/* CTAs */}
          {!loading && (
            <div className="flex gap-2">
              {stats.due > 0 ? (
                <button
                  type="button"
                  onClick={() => applyQuickPracticePreset('due')}
                  className="flex-1 rounded-xl bg-[#C9A24E] py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0E2547] transition-colors hover:bg-[#E0BC6B] active:scale-[0.98]"
                >
                  {stats.due} fällige wiederholen
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startStudy}
                  disabled={filteredDeck.length === 0}
                  className="flex-1 rounded-xl bg-[#C9A24E] py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0E2547] disabled:opacity-50"
                >
                  Alle lernen ({items.length})
                </button>
              )}
              {stats.due > 0 && items.length > stats.due && (
                <button
                  type="button"
                  onClick={startStudy}
                  className="rounded-xl bg-[rgba(250,246,236,0.12)] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FAF6EC] hover:bg-[rgba(250,246,236,0.20)] active:scale-[0.98]"
                >
                  Alle
                </button>
              )}
            </div>
          )}
        </motion.section>

        {/* ── Error ──────────────────────────────────────────────────── */}
        {sessionError && (
          <div className="rounded-2xl border border-[rgba(179,35,42,0.30)] bg-[rgba(179,35,42,0.08)] px-4 py-3 text-sm font-medium text-[#B3232A]">
            {sessionError}
          </div>
        )}

        {/* ── Loading skeleton ───────────────────────────────────────── */}
        {loading && (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded-2xl bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
            ))}
          </div>
        )}

        {/* ── Empty / error states ───────────────────────────────────── */}
        {!loading && error && (
          <FlashcardEmptyState title="Deck unavailable" description={error} />
        )}
        {!loading && !error && items.length === 0 && (
          <FlashcardEmptyState
            title="Your flashcard deck is empty"
            description="Create your first card manually, or generate a themed pack below."
            actionLabel="Create first card"
            onAction={() => setCreateModalOpen(true)}
          />
        )}

        {/* ── Quick practice presets ─────────────────────────────────── */}
        {!loading && items.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="space-y-3"
          >
            <p className="df-eyebrow">Schnellübung</p>
            <div className="grid grid-cols-2 gap-2.5">
              {PRESETS.map(({ preset, label, count }) => {
                const isActivePreset = activeQuickPreset === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => applyQuickPracticePreset(preset)}
                    disabled={count === 0}
                    className={[
                      'flex items-center justify-between rounded-2xl border px-4 py-4 text-left transition-all',
                      isActivePreset
                        ? 'border-[rgba(201,162,78,0.40)] bg-[rgba(201,162,78,0.08)] dark:bg-[rgba(201,162,78,0.08)]'
                        : 'border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A]',
                      count === 0 ? 'cursor-not-allowed opacity-40' : 'hover:border-[rgba(201,162,78,0.40)] active:scale-[0.98]',
                    ].join(' ')}
                  >
                    <div>
                      <p className="df-eyebrow mb-1" style={{ letterSpacing: '0.18em' }}>{label}</p>
                      <p className="font-serif text-[28px] font-semibold leading-none text-[#0E2547] dark:text-[#FAF6EC]">{count}</p>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)] text-[#0E2547] dark:text-[#FAF6EC]">
                      {preset === 'due'         && <RefreshCw size={14} />}
                      {preset === 'new'         && <Brain size={14} />}
                      {preset === 'starred'     && <Star size={14} />}
                      {preset === 'learn_again' && <RefreshCw size={14} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.section>
        )}

        {/* ── AI review story ────────────────────────────────────────── */}
        {!loading && (stats.learnAgain + stats.starred) > 0 && (
          <motion.button
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.sessionStorage.setItem('deutschflow:story:intent', 'review');
              }
              setView('story');
            }}
            className="flex w-full items-center justify-between gap-4 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] px-5 py-4 text-left transition-colors hover:border-[rgba(201,162,78,0.40)]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E2547] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]">
                <Sparkles size={16} />
              </div>
              <div className="min-w-0">
                <p className="df-eyebrow mb-0.5">KI-Wiederholung</p>
                <p className="text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Wiederholungsgeschichte erstellen</p>
                <p className="text-[11px] font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] mt-0.5">
                  Schwache Wörter im Kontext festigen
                </p>
              </div>
            </div>
            <span className="shrink-0 font-sans font-bold text-[10px] tracking-[0.14em] px-2 py-1 rounded-sm bg-[rgba(201,162,78,0.18)] text-[#A8842F] dark:text-[#E0BC6B] border border-[rgba(201,162,78,0.40)]">
              {stats.learnAgain + stats.starred}
            </span>
          </motion.button>
        )}

        {/* ── AI theme generator ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <FlashcardThemeGenerator
            defaultLevel={profile?.level ?? 'A1'}
            existingItems={items}
            onSaveCards={handleSaveGeneratedCards}
          />
        </motion.div>

        {/* ── Modals ─────────────────────────────────────────────────── */}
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
    </div>
  );
}
