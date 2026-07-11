import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useAuth } from './useAuth';
import { srsApi, type SRSCard, type SRSReviewResponse } from '../lib/api/index';
import {
  buildDuplicateKey,
  buildNormalizedWord,
  createSRSItemPayload,
  normalizeArray,
  normalizeArticle,
  normalizeExamples,
  normalizeGender,
  normalizeLevel,
  normalizePartOfSpeech,
  normalizeSRSItem,
  normalizeWhitespace,
  SRS_INITIAL_EASE,
  SRS_INITIAL_INTERVAL,
} from '../lib/srs/defaults';
import { isCardDue } from '../lib/srs/filters';
import type { FlashcardDraft, SRSItem, SRSRating } from '../types';

export type { SRSReviewRating } from '../types';

interface BulkAddResult {
  items: SRSItem[];
  created: number;
  updated: number;
}

function srsCardToItem(card: SRSCard): SRSItem {
  return normalizeSRSItem({
    id:              card.id,
    word:            card.word,
    translation:     card.translation,
    article:         card.article as SRSItem['article'],
    gender:          card.gender as SRSItem['gender'],
    partOfSpeech:    card.partOfSpeech as SRSItem['partOfSpeech'],
    pronunciation:   card.pronunciation,
    plural:          card.plural,
    forms:           card.forms ?? null,
    example:         card.example,
    examples:        card.examples,
    level:           card.level as SRSItem['level'],
    theme:           card.theme,
    tags:            card.tags,
    notes:           card.notes,
    isStarred:       card.isStarred,
    source:          card.source as SRSItem['source'],
    status:          card.status as SRSItem['status'],
    interval:        card.interval,
    easeFactor:      card.easeFactor,
    nextReview:      card.nextReview,
    repetitionCount: card.repetitionCount,
    correctCount:    card.correctCount,
    mistakeCount:    card.mistakeCount,
    lapseCount:      card.lapseCount,
    stability:       card.stability,
    leech:           card.leech,
    reviewHistory:   card.reviewHistory as SRSItem['reviewHistory'],
    createdAt:       card.createdAt,
    updatedAt:       card.updatedAt,
  });
}

function sortItems(items: SRSItem[]): SRSItem[] {
  return [...items].sort((a, b) => a.word.localeCompare(b.word, 'de', { sensitivity: 'base' }));
}

export function useSRSDeck() {
  const { user, profile } = useAuth();
  const [items, setItems] = useState<SRSItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadItems = useCallback(async () => {
    if (!user) return;
    try {
      const cards = await srsApi.all();
      setItems(sortItems(cards.map(srsCardToItem)));
      setError(null);
    } catch (err) {
      console.error('Error loading SRS deck:', err);
      setError('Could not load your flashcards right now.');
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      setItems([]);
      setLoading(false);
      setError(null);
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
      return;
    }

    setLoading(true);
    let cancelled = false;

    void srsApi.all().then((cards) => {
      if (cancelled) return;
      setItems(sortItems(cards.map(srsCardToItem)));
      setLoading(false);
      setError(null);
    }).catch((err) => {
      if (cancelled) return;
      console.error('Error loading SRS deck:', err);
      setLoading(false);
      setError('Could not load your flashcards right now.');
    });

    // Poll for updates every 30 seconds
    pollRef.current = setInterval(() => { void loadItems(); }, 30_000);

    return () => {
      cancelled = true;
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    };
  }, [user, loadItems]);

  const duplicateMap = useMemo(() => {
    return new Map(
      items.map((item) => [
        buildDuplicateKey({
          word: item.word,
          article: item.article,
          level: item.level,
          theme: item.theme,
        }),
        item,
      ]),
    );
  }, [items]);

  const buildMetadataPayload = useCallback(
    (draft: Partial<FlashcardDraft>, current: SRSItem) => {
      const word = normalizeWhitespace(draft.word ?? current.word);
      const article = normalizeArticle(draft.article ?? current.article ?? '');
      const examples = normalizeExamples(draft.examples ?? current.examples, draft.example ?? current.example);

      return {
        word,
        normalizedWord: buildNormalizedWord(word, article || current.article),
        translation:    normalizeWhitespace(draft.translation ?? current.translation),
        article,
        gender:         normalizeGender(draft.gender ?? current.gender, article || current.article),
        partOfSpeech:   normalizePartOfSpeech(draft.partOfSpeech ?? current.partOfSpeech),
        pronunciation:  normalizeWhitespace(draft.pronunciation ?? current.pronunciation),
        example:        examples[0]?.de ?? '',
        examples,
        level:          normalizeLevel(draft.level ?? current.level),
        theme:          normalizeWhitespace(draft.theme ?? current.theme),
        tags:           normalizeArray(draft.tags ?? current.tags),
        notes:          normalizeWhitespace(draft.notes ?? current.notes),
        isStarred:      draft.isStarred ?? current.isStarred ?? false,
        source:         draft.source ?? current.source ?? 'manual',
        staticId:       draft.staticId ?? current.staticId ?? '',
        updatedAt:      new Date().toISOString(),
      };
    },
    [],
  );

  const upsertCard = useCallback(
    async (draft: FlashcardDraft, options?: { existingId?: string }) => {
      if (!user) throw new Error('You need to be signed in to save flashcards.');

      const resolvedLevel = draft.level ?? profile?.level;
      const duplicateKey = buildDuplicateKey({
        word: draft.word,
        article: draft.article,
        level: resolvedLevel,
        theme: draft.theme,
      });

      const existing =
        (options?.existingId ? items.find((item) => item.id === options.existingId) : null) ??
        duplicateMap.get(duplicateKey) ??
        null;

      if (existing) {
        const payload = buildMetadataPayload({ ...draft, level: resolvedLevel }, existing);
        const updated = await srsApi.update(existing.id, payload as Partial<SRSCard>);
        const updatedItem = srsCardToItem(updated);
        setItems((prev) => sortItems(prev.map((item) => item.id === existing.id ? updatedItem : item)));
        return { item: updatedItem, created: false };
      }

      const now = new Date().toISOString();
      const payload = createSRSItemPayload({ ...draft, level: resolvedLevel });
      const created = await srsApi.create({ ...payload, createdAt: now, updatedAt: now } as Partial<SRSCard>);
      const createdItem = srsCardToItem(created);
      setItems((prev) => sortItems([...prev, createdItem]));
      return { item: createdItem, created: true };
    },
    [buildMetadataPayload, duplicateMap, items, profile?.level, user],
  );

  const bulkAddCards = useCallback(
    async (drafts: FlashcardDraft[]): Promise<BulkAddResult> => {
      const now = new Date().toISOString();
      const newDrafts = drafts.filter((draft) => {
        const key = buildDuplicateKey({ word: draft.word, article: draft.article, level: draft.level ?? profile?.level, theme: draft.theme });
        return !duplicateMap.has(key);
      });

      if (newDrafts.length === 0) return { items: [], created: 0, updated: 0 };

      const payloads = newDrafts.map((draft) => ({
        ...createSRSItemPayload({ ...draft, level: draft.level ?? profile?.level }),
        createdAt: now,
        updatedAt: now,
      }));

      // Chunk to stay under the backend's per-request cap (MAX_BULK_CARDS=200),
      // so whole-letter decks (200+ cards) save without a 400.
      const CHUNK_SIZE = 100;
      const createdItems: SRSItem[] = [];
      let createdCount = 0;
      for (let i = 0; i < payloads.length; i += CHUNK_SIZE) {
        const batch = payloads.slice(i, i + CHUNK_SIZE);
        const result = await srsApi.bulk(batch as Partial<SRSCard>[]);
        createdItems.push(...result.items.map(srsCardToItem));
        createdCount += result.created;
      }
      setItems((prev) => sortItems([...prev, ...createdItems]));
      return { items: createdItems, created: createdCount, updated: 0 };
    },
    [duplicateMap, profile?.level],
  );

  const updateCard = useCallback(
    async (itemId: string, draft: Partial<FlashcardDraft>) => {
      if (!user) throw new Error('You need to be signed in to update flashcards.');

      const existing = items.find((item) => item.id === itemId);
      if (!existing) throw new Error('That flashcard could not be found.');

      const payload = buildMetadataPayload(draft, existing);
      const updated = await srsApi.update(itemId, payload as Partial<SRSCard>);
      const updatedItem = srsCardToItem(updated);
      setItems((prev) => prev.map((item) => item.id === itemId ? updatedItem : item));
      return updatedItem;
    },
    [buildMetadataPayload, items, user],
  );

  const toggleStar = useCallback(
    async (itemId: string, nextValue?: boolean) => {
      if (!user) return;

      const existing = items.find((item) => item.id === itemId);
      if (!existing) return;

      const newValue = typeof nextValue === 'boolean' ? nextValue : !existing.isStarred;
      setItems((prev) => prev.map((item) => item.id === itemId ? { ...item, isStarred: newValue } : item));

      try {
        await srsApi.star(itemId, newValue);
      } catch {
        setItems((prev) => prev.map((item) => item.id === itemId ? { ...item, isStarred: existing.isStarred } : item));
      }
    },
    [items, user],
  );

  const reviewCard = useCallback(
    async (item: SRSItem, rating: SRSRating | 'know' | 'learn_again') => {
      if (!user) throw new Error('You need to be signed in to review flashcards.');

      const normalizedRating: SRSRating =
        rating === 'know'         ? 'good'
        : rating === 'learn_again' ? 'again'
        : rating;

      const result: SRSReviewResponse = await srsApi.review(item.id, normalizedRating);

      if (result.deleted || result.mastered) {
        setItems((prev) => prev.filter((i) => i.id !== item.id));
      } else if (result.card) {
        const updatedItem = srsCardToItem(result.card);
        setItems((prev) => prev.map((i) => i.id === item.id ? updatedItem : i));
      }

      return {
        nextReview:      result.nextReview,
        interval:        result.interval,
        easeFactor:      result.easeFactor,
        repetitionCount: result.repetitionCount,
        status:          result.status as SRSItem['status'],
        correctCount:    result.correctCount,
        mistakeCount:    result.mistakeCount,
        lastReviewedAt:  result.lastReviewedAt,
        reviewHistory:   result.reviewHistory as NonNullable<SRSItem['reviewHistory']>,
        leech:           result.leech,
        lapseCount:      result.lapseCount,
      };
    },
    [user],
  );

  // Clear one Quick-Practice bucket: reset every card in it back to a fresh
  // "new" card and wipe its review history, so the bucket count drops to zero.
  //   'due'         → cards currently due
  //   'learn_again' → cards marked "learn again"
  //   'starred'     → starred cards (also un-starred to zero the count)
  const resetCards = useCallback(async (scope: 'due' | 'starred' | 'learn_again') => {
    const now = new Date();
    const result = await srsApi.reset(scope);
    setItems((prev) => sortItems(prev.map((item) => {
      const affected =
        (scope === 'due' && isCardDue(item, now))
        || (scope === 'learn_again' && item.status === 'learn_again')
        || (scope === 'starred' && item.isStarred);
      if (!affected) return item;
      return {
        ...item,
        status: 'new' as const,
        interval: SRS_INITIAL_INTERVAL,
        easeFactor: SRS_INITIAL_EASE,
        repetitionCount: 0,
        correctCount: 0,
        mistakeCount: 0,
        lapseCount: 0,
        stability: 0,
        difficulty: 5.0,
        leech: false,
        reviewHistory: [],
        nextReview: now.toISOString(),
        dueDate: now.toISOString(),
        intervalDays: 0,
        lastReviewedAt: undefined,
        lastSeenAt: undefined,
        ...(scope === 'starred' ? { isStarred: false } : {}),
      };
    })));
    return result;
  }, []);

  return {
    items,
    loading,
    error,
    upsertCard,
    bulkAddCards,
    updateCard,
    toggleStar,
    reviewCard,
    resetCards,
  };
}
