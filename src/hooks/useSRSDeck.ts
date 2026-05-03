import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppwriteException, type RealtimeSubscription } from 'appwrite';

import { useAuth } from './useAuth';
import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, realtime, Role } from '../lib/appwrite';
import { collectionChannel } from '../lib/appwrite/ids';
import { parseJsonArray, stringifyJson } from '../lib/appwrite/json';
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
import { applyRating } from '../lib/srs/scheduler';
import { applySM2Review } from '../lib/srs/sm2';
import type { FlashcardDraft, SRSItem, SRSRating } from '../types';

// Legacy alias so callers importing SRSReviewRating from useSRSDeck still compile
export type { SRSReviewRating } from '../types';

interface BulkAddResult {
  items: SRSItem[];
  created: number;
  updated: number;
}

function normalizeDoc(doc: Record<string, unknown>): SRSItem {
  return normalizeSRSItem({
    id: doc.$id as string,
    ...(doc as Partial<SRSItem>),
    examples: parseJsonArray(doc.examples),
    reviewHistory: parseJsonArray(doc.reviewHistory),
  });
}

function toAppwrite(data: Record<string, unknown>): Record<string, unknown> {
  const out = { ...data };
  if ('examples' in out) out.examples = stringifyJson(out.examples);
  if ('reviewHistory' in out) out.reviewHistory = stringifyJson(out.reviewHistory);
  return out;
}

const LEGACY_SRS_WRITE_FIELDS = new Set([
  'userId',
  'word',
  'translation',
  'article',
  'gender',
  'partOfSpeech',
  'pronunciation',
  'example',
  'level',
  'tags',
  'notes',
  'isStarred',
  'source',
  'status',
  'interval',
  'easeFactor',
  'nextReview',
  'repetitionCount',
  'mistakeCount',
  'createdAt',
  'updatedAt',
]);

function toLegacySRSData(data: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(data).filter(([key]) => LEGACY_SRS_WRITE_FIELDS.has(key)),
  );
}

function getAppwriteLikeError(error: unknown) {
  const code = error instanceof AppwriteException
    ? error.code
    : typeof (error as { code?: unknown })?.code === 'number'
      ? (error as { code: number }).code
      : undefined;
  const message = error instanceof AppwriteException
    ? error.message
    : typeof (error as { message?: unknown })?.message === 'string'
      ? (error as { message: string }).message
      : '';

  return { code, message };
}

function getUnknownAttribute(error: unknown) {
  const { code, message } = getAppwriteLikeError(error);
  if (code !== 400 || !/Unknown attribute/i.test(message)) {
    return null;
  }

  return message.match(/Unknown attribute:\s*"([^"]+)"/i)?.[1] ?? null;
}

async function writeWithLegacyFallback<T>(
  data: Record<string, unknown>,
  write: (nextData: Record<string, unknown>) => Promise<T>,
) {
  const omitted = new Set<string>();

  for (let attempt = 0; attempt < 12; attempt += 1) {
    const nextData = Object.fromEntries(
      Object.entries(data).filter(([key]) => !omitted.has(key)),
    );

    try {
      return await write(toAppwrite(nextData));
    } catch (error) {
      const unknownAttribute = getUnknownAttribute(error);
      if (!unknownAttribute || omitted.has(unknownAttribute)) {
        break;
      }

      omitted.add(unknownAttribute);
    }
  }

  try {
    return await write(toAppwrite(toLegacySRSData(data)));
  } catch (error) {
    throw error;
  }
}

function sortItems(items: SRSItem[]): SRSItem[] {
  return [...items].sort((a, b) => a.word.localeCompare(b.word, 'de', { sensitivity: 'base' }));
}

async function fetchAllItems(uid: string): Promise<SRSItem[]> {
  const all: SRSItem[] = [];
  let lastId: string | undefined;

  for (;;) {
    const queries = [
      Query.equal('userId', uid),
      Query.limit(100),
      ...(lastId ? [Query.cursorAfter(lastId)] : []),
    ];

    const result = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.srsItems,
      queries,
    });

    all.push(...result.documents.map((d) => normalizeDoc(d as unknown as Record<string, unknown>)));

    if (result.documents.length < 100) break;
    lastId = result.documents[result.documents.length - 1].$id;
  }

  return all;
}

export function useSRSDeck() {
  const { user, profile } = useAuth();
  const [items, setItems] = useState<SRSItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    if (!user) {
      setItems([]);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    let cancelled = false;

    const setup = async () => {
      try {
        const initial = await fetchAllItems(user.uid);
        if (cancelled) return;
        setItems(sortItems(initial));
        setLoading(false);
        setError(null);

        const sub = await realtime.subscribe(
          collectionChannel(COLLECTIONS.srsItems),
          (response) => {
            const events = response.events;
            const raw = response.payload as Record<string, unknown>;
            const docId = raw.$id as string;

            if (events.some((e) => e.includes('.create'))) {
              setItems((prev) => sortItems([...prev, normalizeDoc(raw)]));
            } else if (events.some((e) => e.includes('.update'))) {
              setItems((prev) => prev.map((item) => (item.id === docId ? normalizeDoc(raw) : item)));
            } else if (events.some((e) => e.includes('.delete'))) {
              setItems((prev) => prev.filter((item) => item.id !== docId));
            }
          },
        );

        if (cancelled) {
          void sub.unsubscribe();
        } else {
          subRef.current = sub;
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Error loading SRS deck:', err);
          setLoading(false);
          setError('Could not load your flashcards right now.');
        }
      }
    };

    void setup();

    return () => {
      cancelled = true;
      void subRef.current?.unsubscribe();
      subRef.current = null;
    };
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
        updatedAt: new Date().toISOString(),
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
        await writeWithLegacyFallback(payload, (data) =>
          databases.updateDocument({
            databaseId: DATABASE_ID,
            collectionId: COLLECTIONS.srsItems,
            documentId: existing.id,
            data,
          }),
        );
        return {
          item: normalizeSRSItem({ ...existing, ...payload }),
          created: false,
        };
      }

      const now = new Date().toISOString();
      const payload = createSRSItemPayload({ ...draft, level: resolvedLevel });
      const docId = ID.unique();

      await writeWithLegacyFallback(
        {
          ...payload,
          userId: user.uid,
          createdAt: now,
          updatedAt: now,
        },
        (data) =>
          databases.createDocument({
            databaseId: DATABASE_ID,
            collectionId: COLLECTIONS.srsItems,
            documentId: docId,
            data,
            permissions: [
              Permission.read(Role.user(user.uid)),
              Permission.update(Role.user(user.uid)),
              Permission.delete(Role.user(user.uid)),
            ],
          }),
      );

      return {
        item: normalizeSRSItem({ id: docId, ...payload, createdAt: now, updatedAt: now }),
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

      const settledResults = await Promise.allSettled(drafts.map((draft) => upsertCard(draft)));

      for (const result of settledResults) {
        if (result.status === 'fulfilled') {
          createdItems.push(result.value.item);
          if (result.value.created) {
            created += 1;
          } else {
            updated += 1;
          }
        } else {
          console.error('Saving a flashcard failed:', result.reason);
        }
      }

      if (createdItems.length === 0) {
        throw new Error('Could not save any flashcards from this deck.');
      }

      return { items: createdItems, created, updated };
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
      await writeWithLegacyFallback(payload, (data) =>
        databases.updateDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.srsItems,
          documentId: itemId,
          data,
        }),
      );

      return normalizeSRSItem({ ...existing, ...payload });
    },
    [buildMetadataPayload, items, user],
  );

  const toggleStar = useCallback(
    async (itemId: string, nextValue?: boolean) => {
      if (!user) return;

      const existing = items.find((item) => item.id === itemId);
      if (!existing) return;

      await databases.updateDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.srsItems,
        documentId: itemId,
        data: {
          isStarred: typeof nextValue === 'boolean' ? nextValue : !existing.isStarred,
          updatedAt: new Date().toISOString(),
        },
      });
    },
    [items, user],
  );

  const reviewCard = useCallback(
    async (item: SRSItem, rating: SRSRating | 'know' | 'learn_again') => {
      if (!user) {
        throw new Error('You need to be signed in to review flashcards.');
      }

      const result =
        rating === 'know' || rating === 'learn_again'
          ? applySM2Review(item, rating)
          : applyRating(item, rating);

      if (result.status === 'mastered') {
        // Word is strong enough — no need to keep it in the database
        await databases.deleteDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.srsItems,
          documentId: item.id,
        });
      } else {
        await writeWithLegacyFallback(
          {
            ...result,
            updatedAt: new Date().toISOString(),
          },
          (data) =>
            databases.updateDocument({
              databaseId: DATABASE_ID,
              collectionId: COLLECTIONS.srsItems,
              documentId: item.id,
              data,
            }),
        );
      }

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
