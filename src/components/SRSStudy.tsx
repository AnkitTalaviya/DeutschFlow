import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { Brain, CheckCircle2, Download, Filter, Loader2, PlusCircle, RefreshCw, RotateCcw, Sparkles, Star } from 'lucide-react';

import { GERMAN_LEVELS } from '../constants';
import { useAIClient } from '../hooks/useAIClient';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAuth } from '../hooks/useAuth';
import { useDeckPdfExport } from '../hooks/useDeckPdfExport';
import { useFlashcardSession } from '../hooks/useFlashcardSession';
import { useLearningSession } from '../hooks/useLearningSession';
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
import { buildDuplicateKey, isFlashcardEditable } from '../lib/srs/defaults';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { recordFlashcardStudyCompletion } from '../lib/progress/studyProgress';
import {
  clearResumePoint, readResumePoint, resolveResumeIndex, saveResumePoint,
  type ResumePoint,
} from '../lib/progress/resumeStore';
import { flashcardRepository } from '../lib/content/flashcardRepository';
import { learningPathRepository } from '../lib/content/learningPathRepository';
import { mapAIFlashcardToDraft } from '../lib/ai/flashcards';
import { convertContentFlashcardToSRSItem } from '../lib/flashcards/contentDeck';
import { srsItemToExportCard } from '../lib/flashcards/pdfExport';
import { FRIEND_WORDS_INTENT_KEY, LEARN_DECK_INTENT_KEY, type FriendWordsIntent, type LearnDeckIntent } from '../lib/learn/activityIntents';
import { recordLearningActivityProgress } from '../lib/learn/progressService';
import { SRS_PRESET_KEY, takeHandoff } from '../lib/search/keys';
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

const QUICK_PRACTICE_STORAGE_PREFIX = 'sprako:srs:quick-practice';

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
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const { items, loading, error, upsertCard, bulkAddCards, updateCard, toggleStar, reviewCard, resetCards } = useSRSDeck();
  // Keep a ref so the deck-intent effect always reads the latest items without
  // re-running (and cancelling mid-flight) every time the realtime subscription
  // delivers a new card after bulkAddCards writes to Appwrite.
  const itemsRef = useRef(items);
  useEffect(() => { itemsRef.current = items; }, [items]);
  const { speak, error: speechError, mobileTip } = useSpeechSynthesis();
  const ls = useLearningSession();
  const [filters, setFilters] = useState<DeckFiltersState>(DEFAULT_DECK_FILTERS);
  const [activeQuickPreset, setActiveQuickPreset] = useState<QuickPracticePreset | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<SRSItem | null>(null);
  const { generateFlashcardsByTheme } = useAIClient();
  const { getFeatureAvailability } = useAIProvider();
  const aiFlashcardsEnabled = getFeatureAvailability('themed_flashcards').enabled;
  const [aiGenerating, setAiGenerating] = useState(false);
  const completionKeyRef = useRef('');
  const learningDeckIntentRef = useRef<LearnDeckIntent | null>(null);
  // Accumulate session XP — ref for async finalizeSession, state for the completion screen
  const sessionXpRef = useRef(0);
  const [sessionDisplayXp, setSessionDisplayXp] = useState(0);

  // Resuming a part-finished deck. `pendingResume` holds a deck that is ready to
  // start but is waiting on the learner's choice; `exitPrompt` asks before a
  // half-finished deck is abandoned.
  const [pendingResume, setPendingResume] =
    useState<{ items: SRSItem[]; title: string; point: ResumePoint } | null>(null);
  const [exitPrompt, setExitPrompt] = useState(false);


  // Helper — award XP silently (no toast) and add to session totals
  const addCardXp = useCallback((eventType: Parameters<typeof ls.trackEvent>[0]) => {
    const award = ls.trackEvent(eventType, undefined, true); // silent: no per-card toast
    if (award) {
      sessionXpRef.current += award.finalXp;
      setSessionDisplayXp((prev) => prev + award.finalXp);
    }
  }, [ls]);

  const reviewWithXp = useCallback(async (item: SRSItem, rating: SRSRating) => {
    ls.signalInteraction();
    const result = await reviewCard(item, rating);

    const eventType =
      rating === 'easy'  ? 'flashcard_easy'
      : rating === 'good'  ? 'flashcard_good'
      : rating === 'hard'  ? 'flashcard_hard'
      : 'flashcard_again';

    addCardXp(eventType);

    // Extra mastery bonus when the card graduates to mastered
    if (result.status === 'mastered') addCardXp('flashcard_mastered');

    return result;
  }, [ls, reviewCard, addCardXp]);

  const session = useFlashcardSession({
    onReview: reviewWithXp,
  });

  const currentItemEditable = session.currentItem ? isFlashcardEditable(session.currentItem) : false;

  /**
   * Open a deck, offering to resume if the learner left this same deck
   * part-way through. The deck title is the key: it is what the learner sees,
   * and it is stable for a given filter/theme combination.
   */
  const beginSession = useCallback((items: SRSItem[], title: string) => {
    const saved = user ? readResumePoint(user.uid, 'flashcards', title) : null;
    if (saved && items.length > 1) {
      setPendingResume({ items, title, point: saved });
      return;
    }
    session.startSession(items, { title });
  }, [session, user]);

  // Save the place on every card change, not only on exit: a closed tab or a
  // killed app must not cost the learner their position.
  useEffect(() => {
    if (!user || !session.currentItem || session.completed) return;
    saveResumePoint(user.uid, {
      kind: 'flashcards',
      key: session.sessionTitle,
      label: session.sessionTitle,
      index: session.currentIndex,
      total: session.queue.length,
      itemId: session.currentItem.id,
      // Lets the dashboard reopen this exact deck rather than just the screen.
      data: filters.theme ? { theme: filters.theme } : undefined,
    });
  }, [filters.theme,
    user, session.currentItem, session.completed, session.currentIndex,
    session.queue.length, session.sessionTitle,
  ]);

  // A finished deck has nothing left to resume.
  useEffect(() => {
    if (session.completed && user) {
      clearResumePoint(user.uid, 'flashcards', session.sessionTitle);
    }
  }, [session.completed, session.sessionTitle, user]);

  useBodyScrollLock(exitPrompt);

  // Escape backs out of the sheet rather than out of the deck: the destructive
  // choice should never be the one a stray key press makes.
  useEffect(() => {
    if (!exitPrompt) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExitPrompt(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [exitPrompt]);

  const leaveSession = useCallback(() => {
    learningDeckIntentRef.current = null;
    session.resetSession();
    setSessionError(null);
    setExitPrompt(false);
  }, [session]);

  const themes = useMemo(() => collectDeckThemes(items), [items]);
  const filteredDeck = useMemo(() => filterDeck(items, filters), [items, filters]);
  const fullFilteredDeck = useMemo(() => getMatchingDeck(items, filters), [items, filters]);

  const { exporting: pdfExporting, error: pdfError, clearError: clearPdfError, exportPdf } = useDeckPdfExport();

  // Exports the full filtered set, not `filteredDeck` — that one is capped to a
  // session's worth of cards, and a PDF should contain the whole deck.
  const handleExportPdf = useCallback(() => {
    const facts: string[] = [];
    if (filters.dueOnly) facts.push(t('srs.preset.due'));
    if (filters.starredOnly) facts.push(t('srs.preset.starred'));
    if (filters.status !== 'all') facts.push(t(`srs.status_${filters.status}`, { defaultValue: filters.status }));
    if (filters.level !== 'all') facts.push(filters.level);
    if (filters.partOfSpeech !== 'all') {
      facts.push(t(`srs.pos_${filters.partOfSpeech}`, { defaultValue: filters.partOfSpeech }));
    }
    if (filters.theme) facts.push(filters.theme);

    void exportPdf({
      title: t('srs.pdf.myDeckTitle'),
      subtitle: facts.length > 0 ? facts.join(' · ') : undefined,
      facts,
      cards: fullFilteredDeck.map(srsItemToExportCard),
    });
  }, [exportPdf, filters, fullFilteredDeck, t]);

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

  // ── Per-bucket reset (Due / Starred / Learn again) ─────────────────────────
  type ResettableBucket = 'due' | 'starred' | 'learn_again';
  const [resetScope, setResetScope] = useState<ResettableBucket | null>(null);
  const [resetting, setResetting] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleReset = async (scope: ResettableBucket) => {
    setResetting(true);
    setSessionError(null);
    try {
      const result = await resetCards(scope);
      session.resetSession();
      if (activeQuickPreset === scope) resetQuickPracticePreset();
      setResetMessage(t('srs.reset.done', { count: result.reset }));
    } catch (e) {
      setSessionError(e instanceof Error ? e.message : t('srs.reset.failed'));
    } finally {
      setResetting(false);
      setResetScope(null);
    }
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
    sessionXpRef.current = 0;
    setSessionDisplayXp(0);
    completionKeyRef.current = '';
    learningDeckIntentRef.current = null;
    beginSession(nextDeck, buildSessionTitle(nextFilters));
    return true;
  };

  // Nothing due and nothing new: the deck really is ahead of schedule. "Study
  // ahead" has to drop the due-only filter, or the only button on the hero is a
  // dead one — which is exactly what a freshly saved deck used to show.
  const startStudyAhead = () => {
    const nextFilters: DeckFiltersState = { ...DEFAULT_DECK_FILTERS, dueOnly: false };
    setFilters(nextFilters);
    resetQuickPracticePreset();
    startStudyWithFilters(nextFilters);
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

  // Arrived here from a screen that named a specific problem (the weak-areas
  // card, the learn path's trouble spots). Drill that, rather than dropping the
  // user on a generic deck and making them rebuild the filter themselves.
  useEffect(() => {
    if (typeof window === 'undefined' || loading || session.currentItem) return;
    const preset = takeHandoff(SRS_PRESET_KEY);
    if (preset === 'due' || preset === 'new' || preset === 'starred' || preset === 'learn_again') {
      applyQuickPracticePreset(preset);
    }
  // Runs on arrival; applyQuickPracticePreset is recreated every render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, session.currentItem]);

  useEffect(() => {
    if (typeof window === 'undefined' || session.currentItem || createModalOpen || editingCard) {
      return;
    }

    const nextIntent = window.sessionStorage.getItem('sprako:srs:intent');
    if (nextIntent === 'create') {
      window.sessionStorage.removeItem('sprako:srs:intent');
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
    const currentItems = itemsRef.current;
    // Match a chapter's decks by theme, not by level: C1/C2 chapters deliberately
    // recycle the rich B2 topical decks (Rhetoric & Argumentation, Academic &
    // Higher Education, …), which live at B2. Deck theme names are unique, so a
    // theme-only match can't pull in an unrelated level's cards.
    const existingDeck = sortDeckForStudy(currentItems)
      .filter((item) => themes.includes(item.theme ?? ''))
      .slice(0, 20);

    let cancelled = false;

    void Promise.all(
      themes.map((theme) => flashcardRepository.getFlashcardsForTheme(theme)),
    )
      .then(async (packs) => {
        const existingWords = new Set(currentItems.map((item) => item.word.toLowerCase()));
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
          // No static cards at all — generate with AI if available
          if (!aiFlashcardsEnabled) {
            throw new Error('No flashcards are available for this chapter yet.');
          }

          if (cancelled) return { items: [] as typeof existingDeck, existingOnly: true };
          setAiGenerating(true);

          const aiDrafts: FlashcardDraft[] = [];
          const themesToGenerate = themes.length > 0 ? themes : [`${level} German Vocabulary`];
          for (const theme of themesToGenerate) {
            try {
              const result = await generateFlashcardsByTheme({ level, theme, count: 10 });
              aiDrafts.push(...result.map((e) => mapAIFlashcardToDraft(e, { level, theme, source: 'ai' })));
            } catch (aiErr) {
              console.warn(`AI flashcard generation failed for theme "${theme}":`, aiErr);
            }
          }

          if (cancelled) { setAiGenerating(false); return { items: [] as typeof existingDeck, existingOnly: true }; }
          setAiGenerating(false);

          const aiDeduped = aiDrafts
            .filter((d) => !existingWords.has(d.word.toLowerCase()))
            .slice(0, 20);

          if (aiDeduped.length === 0) {
            throw new Error('Could not generate flashcards for this chapter. Please try again.');
          }

          return bulkAddCards(aiDeduped).then((result) => ({ items: result.items, existingOnly: false }));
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
        beginSession(studyDeck, title);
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
  }, [aiFlashcardsEnabled, bulkAddCards, createModalOpen, editingCard, generateFlashcardsByTheme, loading, profile?.level, session, session.currentItem]);

  // Handle "learn friend's words" intent set by UserProfileModal
  useEffect(() => {
    if (typeof window === 'undefined' || loading || session.currentItem || createModalOpen || editingCard) return;

    const rawIntent = window.sessionStorage.getItem(FRIEND_WORDS_INTENT_KEY);
    if (!rawIntent) return;

    window.sessionStorage.removeItem(FRIEND_WORDS_INTENT_KEY);

    let intent: FriendWordsIntent;
    try {
      intent = JSON.parse(rawIntent) as FriendWordsIntent;
    } catch {
      setSessionError('Could not read the friend words request.');
      return;
    }

    if (!intent.words.length) return;

    const title = `${intent.friendName}'s Words`;
    const existingWordSet = new Set(items.map((item) => item.word.toLowerCase()));

    const newDrafts: FlashcardDraft[] = intent.words
      .filter((w) => !existingWordSet.has(w.word.toLowerCase()))
      .map((w) => ({ word: w.word, translation: w.translation, source: 'manual' as const }));

    const existingItems = sortDeckForStudy(
      items.filter((item) => intent.words.some((w) => w.word.toLowerCase() === item.word.toLowerCase()))
    );

    let cancelled = false;

    if (newDrafts.length === 0) {
      const deck = existingItems.slice(0, 20);
      if (deck.length > 0) {
        setSessionError(null);
        beginSession(deck, title);
      }
      return;
    }

    void bulkAddCards(newDrafts)
      .then((result) => {
        if (cancelled) return;
        const deck = sortDeckForStudy([...existingItems, ...result.items]).slice(0, 20);
        setSessionError(null);
        completionKeyRef.current = '';
        learningDeckIntentRef.current = null;
        beginSession(deck, title);
      })
      .catch((err: Error) => {
        if (!cancelled) setSessionError(err.message);
      });

    return () => { cancelled = true; };
  }, [bulkAddCards, createModalOpen, editingCard, items, loading, session]);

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
        addCardXp('flashcard_easy');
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

  /**
   * Cards reviewed but never finished still count.
   *
   * The completion write below is gated on `session.completed`, so a learner
   * who reviewed forty cards and closed the tab had the entire session
   * discarded — no row, no streak credit — while the background focus timer had
   * already banked their streak day for five minutes of idling. The real work
   * was the part being thrown away.
   *
   * This flushes whatever was reviewed when the screen goes away. It shares
   * `completionKeyRef` with the completion effect, so a session that finishes
   * normally and then unmounts is recorded exactly once.
   */
  const sessionRef = useRef(session);
  sessionRef.current = session;

  useEffect(() => {
    if (!user) return;

    const flushPartial = () => {
      const live = sessionRef.current;
      if (live.reviewLog.length === 0) return;

      const key = `${live.sessionTitle}:${live.reviewLog
        .map((entry) => `${entry.itemId}:${entry.rating}`)
        .join('|')}`;
      if (completionKeyRef.current === key) return;
      completionKeyRef.current = key;

      const xpEarned = sessionXpRef.current > 0 ? sessionXpRef.current : live.stats.xpEarned;
      sessionXpRef.current = 0;
      if (xpEarned <= 0) return;

      void recordFlashcardStudyCompletion({
        uid: user.uid,
        sessionTitle: live.sessionTitle,
        totalWords: live.reviewLog.length,
        forgotCount: live.stats.learnAgainCount,
        masteredCount: live.stats.knowCount,
        xpEarned,
        sessionWords: live.queue.map((item) => ({ word: item.word, translation: item.translation })),
      }).catch((err) => console.error('Recording a partial flashcard session failed:', err));
    };

    // pagehide covers closing the tab and mobile backgrounding, where unmount
    // never runs; the unmount cleanup covers navigating inside the app.
    window.addEventListener('pagehide', flushPartial);
    return () => {
      window.removeEventListener('pagehide', flushPartial);
      flushPartial();
    };
  }, [user]);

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
      // Use XP accumulated per-card via the session engine (attention-adjusted)
      const xpEarned = sessionXpRef.current > 0 ? sessionXpRef.current : session.stats.xpEarned;
      sessionXpRef.current = 0;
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
    sessionXpRef.current = 0;
    setSessionDisplayXp(0);
    completionKeyRef.current = '';
    learningDeckIntentRef.current = null;
    beginSession(filteredDeck, buildSessionTitle(filters));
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

  const handleSaveGeneratedCards = async (drafts: FlashcardDraft[]) => {
    const preparedDrafts = drafts.map((draft) => ({
      ...draft,
      level: draft.level ?? profile?.level ?? GERMAN_LEVELS[0],
    }));

    completionKeyRef.current = '';
    learningDeckIntentRef.current = null;
    const sessionTitle = `${drafts[0]?.theme ?? 'Generated Deck'} / ${drafts[0]?.level ?? profile?.level ?? 'A1'}`;
    const result = await bulkAddCards(preparedDrafts);

    // bulkAddCards returns only the cards it *created*. Re-opening a deck that is
    // already saved creates nothing, so starting the session from that list left
    // the learner back on this screen with a "saved!" message and no session.
    // Resolve every previewed card against the deck instead — saved just now, or
    // saved on an earlier visit.
    const deckByKey = new Map(
      [...itemsRef.current, ...result.items].map((item) => [
        buildDuplicateKey({ word: item.word, article: item.article, level: item.level, theme: item.theme }),
        item,
      ]),
    );
    const deck = preparedDrafts
      .map((draft) => deckByKey.get(
        buildDuplicateKey({ word: draft.word, article: draft.article, level: draft.level, theme: draft.theme }),
      ))
      .filter((item): item is SRSItem => Boolean(item));

    if (deck.length === 0) {
      throw new Error(t('srs.studyNowEmpty'));
    }

    beginSession(deck, sessionTitle);
  };

  // Asked before a part-finished deck reopens: carry on, or start clean.
  if (pendingResume) {
    const resumeAt = resolveResumeIndex(pendingResume.point, pendingResume.items.map((i) => i.id));
    return (
      <div className="mx-auto max-w-md px-4 py-10">
        <div className="rounded-3xl border border-df-line bg-df-s1 p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-df-coral/15 text-df-coral">
            <RotateCcw size={22} />
          </div>
          <h2 className="text-lg font-black tracking-tight text-df-tx">{t('srs.resume.title')}</h2>
          <p className="mt-2 text-sm font-medium leading-relaxed text-df-tx3">
            {t('srs.resume.body', {
              deck: pendingResume.title,
              index: resumeAt + 1,
              total: pendingResume.items.length,
            })}
          </p>
          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                session.startSession(pendingResume.items, {
                  title: pendingResume.title,
                  startIndex: resumeAt,
                });
                setPendingResume(null);
              }}
              className="w-full rounded-2xl bg-df-coral px-4 py-3.5 text-[11px] font-black uppercase tracking-widest text-white transition-transform active:scale-95"
            >
              {t('srs.resume.continue', { index: resumeAt + 1 })}
            </button>
            <button
              type="button"
              onClick={() => {
                if (user) clearResumePoint(user.uid, 'flashcards', pendingResume.title);
                session.startSession(pendingResume.items, { title: pendingResume.title });
                setPendingResume(null);
              }}
              className="w-full rounded-2xl border border-df-line bg-df-s2 px-4 py-3.5 text-[11px] font-black uppercase tracking-widest text-df-tx2 transition-colors hover:bg-df-s3"
            >
              {t('srs.resume.restart')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (session.completed) {
    return (
      <div className="mx-auto max-w-lg space-y-6 p-4 sm:p-6">
        <FlashcardSessionComplete
          title={session.sessionTitle}
          hardCount={session.stats.hardCount}
          knownCount={session.stats.knownCount}
          xpEarned={sessionDisplayXp > 0 ? sessionDisplayXp : session.stats.xpEarned}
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
        {exitPrompt && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-save-heading"
          >
            <div className="w-full max-w-md rounded-3xl border border-df-line bg-df-s1 p-6">
              <h3 id="exit-save-heading" className="text-base font-black tracking-tight text-df-tx">
                {t('srs.exitSave.title')}
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-df-tx3">
                {t('srs.exitSave.body', {
                  index: session.currentIndex + 1,
                  total: session.queue.length,
                })}
              </p>
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  autoFocus
                  onClick={() => {
                    // The autosave effect has already written this position;
                    // the button exists so leaving feels deliberate.
                    leaveSession();
                  }}
                  className="w-full rounded-2xl bg-df-coral px-4 py-3.5 text-[11px] font-black uppercase tracking-widest text-white transition-transform active:scale-95"
                >
                  {t('srs.exitSave.save')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (user) clearResumePoint(user.uid, 'flashcards', session.sessionTitle);
                    leaveSession();
                  }}
                  className="w-full rounded-2xl border border-df-line bg-df-s2 px-4 py-3.5 text-[11px] font-black uppercase tracking-widest text-df-tx2 transition-colors hover:bg-df-s3"
                >
                  {t('srs.exitSave.discard')}
                </button>
                <button
                  type="button"
                  onClick={() => setExitPrompt(false)}
                  className="w-full px-4 py-2 text-[11px] font-black uppercase tracking-widest text-df-tx4 transition-colors hover:text-df-tx2"
                >
                  {t('srs.exitSave.cancel')}
                </button>
              </div>
            </div>
          </div>
        )}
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
            // Mid-deck: ask before the position is lost. At the very start
            // there is nothing worth saving, so just leave.
            if (session.currentIndex > 0 && !session.completed) {
              setExitPrompt(true);
              return;
            }
            leaveSession();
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
            addCardXp('flashcard_easy'); // right swipe = knew it = easy XP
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
          title={t('srs.editFlashcard')}
          submitLabel={t('srs.saveChanges')}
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

  // "Caught up" means nothing to do right now: no reviews due AND no new cards
  // waiting to be learned. A fresh library full of new cards is NOT caught up.
  const allCaughtUp = !loading && items.length > 0 && stats.due === 0 && stats.newCards === 0;

  const PRESETS = [
    { preset: 'due' as const,         label: t('srs.preset.due'),         count: stats.due,        color: 'text-df-rose bg-df-rose/10' },
    { preset: 'new' as const,         label: t('srs.preset.new'),         count: stats.newCards,   color: 'text-[#0E2547] bg-[#0E2547]/8 dark:text-[#C9A24E] dark:bg-[#C9A24E]/10' },
    { preset: 'starred' as const,     label: t('srs.preset.starred'),     count: stats.starred,    color: 'text-df-amber bg-df-amber/10' },
    { preset: 'learn_again' as const, label: t('srs.preset.learnAgain'), count: stats.learnAgain, color: 'text-orange-600 bg-orange-50 dark:text-orange-300 dark:bg-orange-950/40' },
  ];

  return (
    <div className="mx-auto max-w-lg space-y-5 px-1 pt-2 pb-28">

      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-3xl font-black tracking-tight text-df-tx">{t('srs.title')}</h1>
          <p className="mt-1 text-sm font-medium text-df-tx4">{t('srs.subtitle')}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={pdfExporting || fullFilteredDeck.length === 0}
            className="rounded-2xl bg-df-s2 p-3 text-df-tx3 transition-colors hover:bg-df-s3 disabled:opacity-40"
            aria-label={t('srs.pdf.downloadDeck')}
            title={t('srs.pdf.downloadDeck')}
          >
            {pdfExporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="rounded-2xl bg-df-s2 p-3 text-df-tx3 transition-colors hover:bg-df-s3"
            aria-label="Filters"
          >
            <Filter size={18} />
          </button>
          <button
            type="button"
            onClick={() => setCreateModalOpen(true)}
            className="rounded-2xl bg-[#0E2547] p-3 text-white transition-colors hover:bg-[#0b1d39]"
            aria-label="Add flashcard"
          >
            <PlusCircle size={18} />
          </button>
        </div>
      </header>

      {/* ── Hero card ──────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0E2547] to-[#0b1d39] p-5 text-white shadow-lg shadow-[#0E2547]/30"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-df-s1/15 p-2">
              <Brain size={16} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/70">{t('srs.deckLabel')}</span>
          </div>
          <span className="rounded-xl bg-df-s1/15 px-3 py-1 text-sm font-black">
            {t('srs.cardsCount', { count: items.length })}
          </span>
        </div>

        {allCaughtUp ? (
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle2 size={28} className="text-df-mint shrink-0" />
            <div>
              <p className="text-xl font-black leading-tight">{t('srs.allCaughtUp')}</p>
              <p className="text-sm font-medium text-white/70 mt-0.5">{t('srs.allCaughtUpStudy')}</p>
            </div>
          </div>
        ) : (
          <div className="mb-4">
            {/* "You are ahead" is a lie while new cards sit unlearned — and it was
                the line a learner saw right after saving their first deck. */}
            <p className="text-3xl font-black tracking-tight">
              {loading ? '—'
                : stats.due > 0 ? t('srs.dueCount', { count: stats.due })
                : stats.newCards > 0 ? t('srs.newWaiting', { count: stats.newCards })
                : t('srs.noCardsDue')}
            </p>
            <p className="mt-1 text-sm font-medium text-white/70">
              {t('srs.masteryStats', { mastery: masteryPercent, new: stats.newCards, revisit: stats.learnAgain })}
            </p>
          </div>
        )}

        {/* Mastery progress bar */}
        <div className="mb-4 space-y-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-df-s1/20">
            <div
              className="h-full rounded-full bg-df-s1/80 transition-all duration-700"
              style={{ width: `${masteryPercent}%` }}
            />
          </div>
        </div>

        {/* Primary CTA */}
        {!loading && (
          <div className="flex gap-2">
            {stats.due > 0 ? (
              <button
                type="button"
                onClick={() => applyQuickPracticePreset('due')}
                className="flex-1 rounded-2xl bg-df-s1 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#0E2547] transition-colors hover:bg-[#FAF6EC] active:scale-[0.98]"
              >
                {t('srs.reviewDue', { count: stats.due })}
              </button>
            ) : stats.newCards > 0 ? (
              // New cards are deliberately not "due" (filters.ts), so the due-only
              // deck is empty and this used to render a disabled "Study All".
              // Learning them is the one thing there is to do here.
              <button
                type="button"
                onClick={() => applyQuickPracticePreset('new')}
                className="flex-1 rounded-2xl bg-df-s1 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#0E2547] transition-colors hover:bg-[#FAF6EC] active:scale-[0.98]"
              >
                {t('srs.learnNew', { count: stats.newCards })}
              </button>
            ) : (
              <button
                type="button"
                onClick={startStudyAhead}
                disabled={items.length === 0}
                className="flex-1 rounded-2xl bg-df-s1 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#0E2547] transition-colors hover:bg-[#FAF6EC] active:scale-[0.98] disabled:opacity-50"
              >
                {t('srs.studyAhead')}
              </button>
            )}
            {stats.due > 0 && items.length > stats.due && (
              <button
                type="button"
                onClick={startStudy}
                className="rounded-2xl bg-df-s1/15 px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-df-s1/25 active:scale-[0.98]"
              >
                {t('srs.all')}
              </button>
            )}
          </div>
        )}
      </motion.section>

      {/* ── AI generating chapter flashcards ──────────────────────── */}
      {aiGenerating && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-violet-200 bg-violet-50 px-4 py-8 dark:border-violet-900/40 dark:bg-violet-950/20">
          <Loader2 size={28} className="animate-spin text-violet-600 dark:text-violet-400" />
          <div className="text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              {t('srs.generatingChapterCards')}
            </p>
            <p className="mt-1 text-xs font-medium text-violet-500 dark:text-violet-500">
              {t('srs.generatingChapterCardsDesc')}
            </p>
          </div>
        </div>
      )}

      {/* ── Error ──────────────────────────────────────────────────── */}
      {!aiGenerating && sessionError && (
        <div className="rounded-2xl border border-df-rose/25 bg-df-rose/10 px-4 py-3 text-sm font-medium text-df-rose">
          {sessionError}
        </div>
      )}

      {pdfError && (
        <button
          type="button"
          onClick={clearPdfError}
          className="w-full rounded-2xl border border-df-rose/25 bg-df-rose/10 px-4 py-3 text-left text-sm font-medium text-df-rose"
        >
          {pdfError}
        </button>
      )}

      {/* ── Loading skeleton ───────────────────────────────────────── */}
      {loading && (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-[1.75rem] bg-df-s2" />
          ))}
        </div>
      )}

      {/* ── Empty / error states ───────────────────────────────────── */}
      {!loading && error && (
        <FlashcardEmptyState title={t('srs.deckUnavailable')} description={error} />
      )}
      {!loading && !error && items.length === 0 && (
        <FlashcardEmptyState
          title={t('srs.deckEmpty')}
          description={t('srs.deckEmptyDesc')}
          actionLabel={t('srs.createFirstCard')}
          onAction={() => setCreateModalOpen(true)}
        />
      )}

      {/* ── Quick practice presets ─────────────────────────────────── */}
      {!loading && items.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="space-y-2"
        >
          <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
            {t('srs.quickPractice')}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {PRESETS.map(({ preset, label, count, color }) => {
              const isActive = activeQuickPreset === preset;
              // Every bucket except New gets a reset icon (New IS the reset state).
              const canReset = preset !== 'new' && count > 0;
              return (
                <div key={preset} className="relative">
                  <button
                    type="button"
                    onClick={() => applyQuickPracticePreset(preset)}
                    disabled={count === 0}
                    className={[
                      'flex w-full items-center justify-between rounded-[1.6rem] border px-4 py-3.5 text-left transition-all',
                      isActive
                        ? 'border-[#C9A24E]/30 bg-[#0E2547]/5 dark:border-[#C9A24E]/30 dark:bg-[#C9A24E]/5'
                        : 'border-df-line bg-df-s1',
                      count === 0
                        ? 'cursor-not-allowed opacity-40'
                        : 'hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]',
                    ].join(' ')}
                  >
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-df-tx4">
                        {label}
                      </p>
                      <p className="mt-0.5 text-2xl font-black text-df-tx">{count}</p>
                    </div>
                    <div className={`self-end rounded-xl p-2 ${color}`}>
                      {preset === 'due'         && <RefreshCw size={15} />}
                      {preset === 'new'         && <Brain size={15} />}
                      {preset === 'starred'     && <Star size={15} />}
                      {preset === 'learn_again' && <RefreshCw size={15} />}
                    </div>
                  </button>
                  {canReset && (
                    <button
                      type="button"
                      onClick={() => setResetScope(preset as ResettableBucket)}
                      aria-label={t('srs.reset.aria', { label })}
                      title={t('srs.reset.aria', { label })}
                      className="absolute right-2 top-2 rounded-full border border-df-line bg-df-s1/90 p-1.5 text-df-tx4 shadow-sm backdrop-blur transition-colors hover:border-df-rose/50 hover:text-df-rose"
                    >
                      <RotateCcw size={12} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {resetMessage && (
            <p className="px-1 text-xs font-semibold text-df-mint">{resetMessage}</p>
          )}
        </motion.section>
      )}

      {/* ── Reset confirmation (portaled to escape the view's transform) ── */}
      {resetScope && createPortal(
        (() => {
          const resetCount =
            resetScope === 'due' ? stats.due
            : resetScope === 'starred' ? stats.starred
            : stats.learnAgain;
          const resetLabel =
            resetScope === 'due' ? t('srs.preset.due')
            : resetScope === 'starred' ? t('srs.preset.starred')
            : t('srs.preset.learnAgain');
          const resetBody =
            resetScope === 'starred' ? t('srs.reset.confirmStarred', { count: resetCount })
            : resetScope === 'due' ? t('srs.reset.confirmDue', { count: resetCount })
            : t('srs.reset.confirmLearnAgain', { count: resetCount });
          return (
            <div
              className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
              onClick={() => { if (!resetting) setResetScope(null); }}
            >
              <div
                className="w-full max-w-sm rounded-3xl border border-df-line bg-df-s1 p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-df-rose/10 text-df-rose">
                  <RotateCcw size={20} />
                </div>
                <h3 className="text-lg font-black text-df-tx">{t('srs.reset.confirmTitle', { label: resetLabel })}</h3>
                <p className="mt-2 text-sm font-medium text-df-tx3">{resetBody}</p>
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setResetScope(null)}
                    disabled={resetting}
                    className="flex-1 rounded-xl border border-df-line bg-df-s1 px-4 py-2.5 text-sm font-bold text-df-tx2 hover:bg-df-s2 disabled:opacity-50 bg-df-s2 hover:bg-df-s3"
                  >
                    {t('srs.reset.cancel')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleReset(resetScope)}
                    disabled={resetting}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-df-rose px-4 py-2.5 text-sm font-bold text-white hover:bg-df-rose/80 disabled:bg-df-rose/50"
                  >
                    {resetting ? <Loader2 size={15} className="animate-spin" /> : <RotateCcw size={15} />}
                    {t('srs.reset.confirmButton')}
                  </button>
                </div>
              </div>
            </div>
          );
        })(),
        document.body,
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
              window.sessionStorage.setItem('sprako:story:intent', 'review');
            }
            setView('story');
          }}
          className="flex w-full items-center justify-between gap-4 rounded-[2rem] border border-df-line bg-df-s1 px-5 py-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#C9A24E]/30 hover:shadow-md"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0E2547] text-white">
              <Sparkles size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-df-tx4">{t('srs.aiReview')}</p>
              <p className="font-black text-df-tx">{t('srs.generateReviewStory')}</p>
              <p className="text-xs font-medium text-df-tx3 mt-0.5">
                {t('srs.reinforceWeakWords')}
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-[#C9A24E]/15 px-3 py-1 text-[10px] font-black text-[#0E2547] dark:bg-[#C9A24E]/10 dark:text-[#C9A24E]">
            {t('srs.wordsCount', { count: stats.learnAgain + stats.starred })}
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
        title={t('srs.createFlashcard')}
        submitLabel={t('srs.saveFlashcard')}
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
