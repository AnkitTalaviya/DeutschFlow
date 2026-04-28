import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';

import { useAuth } from './useAuth';
import { db } from '../lib/firebase';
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
} from '../lib/srs/defaults';
import { applySM2Review, type SRSReviewRating } from '../lib/srs/sm2';
import type { FlashcardDraft, SRSItem } from '../types';

interface BulkAddResult {
  items: SRSItem[];
  created: number;
  updated: number;
}

export function useSRSDeck() {
  const { user, profile } = useAuth();
  const [items, setItems] = useState<SRSItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setItems([]);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    const deckQuery = query(collection(db, `users/${user.uid}/srs_items`));

    return onSnapshot(
      deckQuery,
      (snapshot) => {
        setItems(
          snapshot.docs
            .map((entry) => normalizeSRSItem({ id: entry.id, ...(entry.data() as Partial<SRSItem>) }))
            .sort((left, right) => left.word.localeCompare(right.word, 'de', { sensitivity: 'base' })),
        );
        setLoading(false);
        setError(null);
      },
      (deckError) => {
        console.error('Error loading SRS deck:', deckError);
        setLoading(false);
        setError('Could not load your flashcards right now.');
      },
    );
  }, [user]);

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
        translation: normalizeWhitespace(draft.translation ?? current.translation),
        article,
        gender: normalizeGender(draft.gender ?? current.gender, article || current.article),
        partOfSpeech: normalizePartOfSpeech(draft.partOfSpeech ?? current.partOfSpeech),
        pronunciation: normalizeWhitespace(draft.pronunciation ?? current.pronunciation),
        example: examples[0]?.de ?? '',
        examples,
        level: normalizeLevel(draft.level ?? current.level),
        theme: normalizeWhitespace(draft.theme ?? current.theme),
        tags: normalizeArray(draft.tags ?? current.tags),
        notes: normalizeWhitespace(draft.notes ?? current.notes),
        isStarred: draft.isStarred ?? current.isStarred ?? false,
        source: draft.source ?? current.source ?? 'manual',
        staticId: draft.staticId ?? current.staticId ?? '',
        updatedAt: serverTimestamp(),
      };
    },
    [],
  );

  const upsertCard = useCallback(
    async (draft: FlashcardDraft, options?: { existingId?: string }) => {
      if (!user) {
        throw new Error('You need to be signed in to save flashcards.');
      }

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
        await updateDoc(doc(db, `users/${user.uid}/srs_items`, existing.id), payload);
        return {
          item: normalizeSRSItem({ ...existing, ...payload }),
          created: false,
        };
      }

      const payload = createSRSItemPayload({ ...draft, level: resolvedLevel });
      const createdAt = new Date().toISOString();
      const entryRef = await addDoc(collection(db, `users/${user.uid}/srs_items`), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      return {
        item: normalizeSRSItem({
          id: entryRef.id,
          ...payload,
          createdAt,
          updatedAt: createdAt,
        }),
        created: true,
      };
    },
    [buildMetadataPayload, duplicateMap, items, profile?.level, user],
  );

  const bulkAddCards = useCallback(
    async (drafts: FlashcardDraft[]): Promise<BulkAddResult> => {
      const createdItems: SRSItem[] = [];
      let created = 0;
      let updated = 0;

      for (const draft of drafts) {
        const result = await upsertCard(draft);
        createdItems.push(result.item);
        if (result.created) {
          created += 1;
        } else {
          updated += 1;
        }
      }

      return {
        items: createdItems,
        created,
        updated,
      };
    },
    [upsertCard],
  );

  const updateCard = useCallback(
    async (itemId: string, draft: Partial<FlashcardDraft>) => {
      if (!user) {
        throw new Error('You need to be signed in to update flashcards.');
      }

      const existing = items.find((item) => item.id === itemId);
      if (!existing) {
        throw new Error('That flashcard could not be found.');
      }

      const payload = buildMetadataPayload(draft, existing);
      await updateDoc(doc(db, `users/${user.uid}/srs_items`, itemId), payload);

      return normalizeSRSItem({ ...existing, ...payload });
    },
    [buildMetadataPayload, items, user],
  );

  const toggleStar = useCallback(
    async (itemId: string, nextValue?: boolean) => {
      if (!user) {
        return;
      }

      const existing = items.find((item) => item.id === itemId);
      if (!existing) {
        return;
      }

      await updateDoc(doc(db, `users/${user.uid}/srs_items`, itemId), {
        isStarred: typeof nextValue === 'boolean' ? nextValue : !existing.isStarred,
        updatedAt: serverTimestamp(),
      });
    },
    [items, user],
  );

  const reviewCard = useCallback(
    async (item: SRSItem, rating: SRSReviewRating) => {
      if (!user) {
        throw new Error('You need to be signed in to review flashcards.');
      }

      const result = applySM2Review(item, rating);
      await updateDoc(doc(db, `users/${user.uid}/srs_items`, item.id), {
        ...result,
        updatedAt: serverTimestamp(),
      });

      return result;
    },
    [user],
  );

  return {
    items,
    loading,
    error,
    upsertCard,
    bulkAddCards,
    updateCard,
    toggleStar,
    reviewCard,
  };
}
