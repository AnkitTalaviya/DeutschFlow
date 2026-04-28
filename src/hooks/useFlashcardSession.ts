import { useCallback, useMemo, useState } from 'react';

import { getNextReviewLabel, type SRSReviewRating } from '../lib/srs/sm2';
import type { SRSItem } from '../types';

interface SessionReviewLog {
  itemId: string;
  word: string;
  rating: SRSReviewRating;
  nextReview: string;
}

interface SessionStartOptions {
  title: string;
}

export function useFlashcardSession({
  onReview,
}: {
  onReview: (item: SRSItem, rating: SRSReviewRating) => Promise<{
    nextReview: string;
    interval: number;
    easeFactor: number;
    repetitionCount: number;
    status: SRSItem['status'];
    correctCount: number;
    mistakeCount: number;
    lastReviewedAt: string;
    reviewHistory: NonNullable<SRSItem['reviewHistory']>;
  }>;
}) {
  const [sessionTitle, setSessionTitle] = useState('Review Session');
  const [queue, setQueue] = useState<SRSItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [pending, setPending] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [reviewLog, setReviewLog] = useState<SessionReviewLog[]>([]);
  const [missedCardIds, setMissedCardIds] = useState<string[]>([]);

  const startSession = useCallback((items: SRSItem[], options?: SessionStartOptions) => {
    setQueue(items);
    setSessionTitle(options?.title ?? 'Review Session');
    setCurrentIndex(0);
    setFlipped(false);
    setPending(false);
    setCompleted(false);
    setReviewLog([]);
    setMissedCardIds([]);
  }, []);

  const resetSession = useCallback(() => {
    setQueue([]);
    setCurrentIndex(0);
    setFlipped(false);
    setPending(false);
    setCompleted(false);
    setReviewLog([]);
    setMissedCardIds([]);
  }, []);

  const currentItem = queue[currentIndex] ?? null;
  const progress = queue.length > 0 ? (currentIndex + (completed ? 1 : 0)) / queue.length : 0;

  const answerCard = useCallback(
    async (rating: SRSReviewRating) => {
      if (!currentItem || pending) {
        return;
      }

      setPending(true);

      try {
        const result = await onReview(currentItem, rating);
        const updatedItem: SRSItem = {
          ...currentItem,
          ...result,
          nextReview: result.nextReview,
        };

        setQueue((prev) => prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
        setReviewLog((prev) => [
          ...prev,
          {
            itemId: currentItem.id,
            word: currentItem.word,
            rating,
            nextReview: result.nextReview,
          },
        ]);

        if (rating === 'learn_again') {
          setMissedCardIds((prev) => (prev.includes(currentItem.id) ? prev : [...prev, currentItem.id]));
        }

        if (currentIndex >= queue.length - 1) {
          setCompleted(true);
          setFlipped(false);
          return;
        }

        setCurrentIndex((prev) => prev + 1);
        setFlipped(false);
      } finally {
        setPending(false);
      }
    },
    [currentIndex, currentItem, onReview, pending, queue.length],
  );

  const retryMissedCards = useCallback(() => {
    const missedItems = queue.filter((item) => missedCardIds.includes(item.id));
    if (missedItems.length === 0) {
      return;
    }

    startSession(missedItems, { title: 'Retry Missed Cards' });
  }, [missedCardIds, queue, startSession]);

  const patchItem = useCallback((itemId: string, patch: Partial<SRSItem>) => {
    setQueue((prev) => prev.map((item) => (item.id === itemId ? { ...item, ...patch } : item)));
  }, []);

  const stats = useMemo(() => {
    const knowCount = reviewLog.filter((entry) => entry.rating === 'know').length;
    const learnAgainCount = reviewLog.filter((entry) => entry.rating === 'learn_again').length;
    return {
      knowCount,
      learnAgainCount,
      xpEarned: knowCount * 10 + learnAgainCount * 2,
      reviewedCount: reviewLog.length,
    };
  }, [reviewLog]);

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
    completed,
    progress,
    stats,
    reviewLog,
    missedCardIds,
    nextReviewSummary,
    startSession,
    resetSession,
    setFlipped,
    answerCard,
    retryMissedCards,
    patchItem,
  };
}
