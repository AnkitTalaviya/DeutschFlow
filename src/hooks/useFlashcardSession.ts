import { useCallback, useMemo, useState } from 'react';

import { getNextReviewLabel } from '../lib/srs/sm2';
import type { SRSItem, SRSRating } from '../types';

interface SessionReviewLog {
  itemId: string;
  word: string;
  rating: SRSRating;
  nextReview: string;
}

interface SessionStartOptions {
  title: string;
  /**
   * Card to open on. Used to resume a deck the learner left part-way through;
   * clamped into range so a stale saved position can never open an empty card.
   */
  startIndex?: number;
}

export function useFlashcardSession({
  onReview,
}: {
  onReview: (item: SRSItem, rating: SRSRating) => Promise<{
    nextReview: string;
    interval: number;
    easeFactor: number;
    repetitionCount: number;
    status: SRSItem['status'];
    correctCount: number;
    mistakeCount: number;
    lastReviewedAt: string;
    reviewHistory: NonNullable<SRSItem['reviewHistory']>;
    leech?: boolean;
    lapseCount?: number;
  }>;
}) {
  const [sessionTitle, setSessionTitle] = useState('Review Session');
  const [queue, setQueue] = useState<SRSItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [pending, setPending] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [reviewLog, setReviewLog] = useState<SessionReviewLog[]>([]);
  const [againCardIds, setAgainCardIds] = useState<string[]>([]);
  const [knownCount, setKnownCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const startSession = useCallback((items: SRSItem[], options?: SessionStartOptions) => {
    setQueue(items);
    setSessionTitle(options?.title ?? 'Review Session');
    const start = options?.startIndex ?? 0;
    setCurrentIndex(items.length === 0 ? 0 : Math.min(Math.max(start, 0), items.length - 1));
    setFlipped(false);
    setPending(false);
    setCompleted(false);
    setReviewLog([]);
    setAgainCardIds([]);
    setKnownCount(0);
    setError(null);
  }, []);

  const resetSession = useCallback(() => {
    setQueue([]);
    setCurrentIndex(0);
    setFlipped(false);
    setPending(false);
    setCompleted(false);
    setReviewLog([]);
    setAgainCardIds([]);
    setKnownCount(0);
    setError(null);
  }, []);

  const currentItem = queue[currentIndex] ?? null;
  const progress = queue.length > 0 ? (currentIndex + (completed ? 1 : 0)) / queue.length : 0;

  const answerCard = useCallback(
    async (rating: SRSRating) => {
      if (!currentItem || pending) {
        return;
      }

      setFlipped(false);
      setPending(true);
      setError(null);

      try {
        const result = await onReview(currentItem, rating);
        const updatedItem: SRSItem = {
          ...currentItem,
          ...result,
          nextReview: result.nextReview,
        };

        setReviewLog((prev) => [
          ...prev,
          {
            itemId: currentItem.id,
            word: currentItem.word,
            rating,
            nextReview: result.nextReview,
          },
        ]);

        if (rating === 'again') {
          setAgainCardIds((prev) => (prev.includes(currentItem.id) ? prev : [...prev, currentItem.id]));

          // Re-insert 'again' card 3 positions ahead
          setQueue((prev) => {
            const rest = prev.map((item) => (item.id === updatedItem.id ? updatedItem : item));
            const currentPos = currentIndex;
            const insertAt = Math.min(currentPos + 3, rest.length);
            const without = rest.filter((_, i) => i !== currentPos);
            without.splice(insertAt - 1, 0, updatedItem);
            return without;
          });

          setFlipped(false);
        } else {
          setQueue((prev) => prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)));

          if (currentIndex >= queue.length - 1) {
            setCompleted(true);
            setFlipped(false);
            return;
          }

          setCurrentIndex((prev) => prev + 1);
          setFlipped(false);
        }
      } catch (reviewError) {
        console.error('Reviewing flashcard failed:', reviewError);
        setError(reviewError instanceof Error ? reviewError.message : 'Could not save this review. Please try again.');
      } finally {
        setPending(false);
      }
    },
    [currentIndex, currentItem, onReview, pending, queue.length],
  );

  const skipCard = useCallback(() => {
    if (!currentItem || pending) return;

    setFlipped(false);
    setKnownCount((prev) => prev + 1);

    if (currentIndex >= queue.length - 1) {
      setCompleted(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  }, [currentIndex, currentItem, pending, queue.length]);

  const retryAgainCards = useCallback(() => {
    const againItems = queue.filter((item) => againCardIds.includes(item.id));
    if (againItems.length === 0) return;
    startSession(againItems, { title: 'Retry Again Cards' });
  }, [againCardIds, queue, startSession]);

  const patchItem = useCallback((itemId: string, patch: Partial<SRSItem>) => {
    setQueue((prev) => prev.map((item) => (item.id === itemId ? { ...item, ...patch } : item)));
  }, []);

  const appendToSession = useCallback((items: SRSItem[]) => {
    if (items.length === 0) {
      return;
    }

    setQueue((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const nextItems = items.filter((item) => !existingIds.has(item.id));
      return nextItems.length > 0 ? [...prev, ...nextItems] : prev;
    });
  }, []);

  const stats = useMemo(() => {
    const hardCount = reviewLog.filter((e) => e.rating === 'hard').length;
    return {
      hardCount,
      knownCount,
      // Legacy compat fields
      againCount: 0,
      goodCount: knownCount,
      easyCount: 0,
      knowCount: knownCount,
      learnAgainCount: hardCount,
      xpEarned: hardCount * 5,
      reviewedCount: hardCount + knownCount,
    };
  }, [knownCount, reviewLog]);

  const nextReviewSummary = useMemo(() => {
    if (reviewLog.length === 0) {
      return 'Your next review schedule will appear here.';
    }

    return reviewLog
      .slice(-3)
      .map((entry) => `${entry.word}: ${getNextReviewLabel(entry.nextReview)}`)
      .join(' · ');
  }, [reviewLog]);

  return {
    sessionTitle,
    queue,
    currentItem,
    currentIndex,
    flipped,
    pending,
    error,
    completed,
    progress,
    stats,
    reviewLog,
    againCardIds,
    // Legacy alias
    missedCardIds: againCardIds,
    nextReviewSummary,
    startSession,
    resetSession,
    setFlipped,
    answerCard,
    skipCard,
    retryAgainCards,
    // Legacy alias
    retryMissedCards: retryAgainCards,
    patchItem,
    appendToSession,
  };
}
