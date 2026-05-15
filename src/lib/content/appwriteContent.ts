import { AppwriteException } from 'appwrite';

import { COLLECTIONS, DATABASE_ID, databases, Query } from '../appwrite';
import { parseJsonArray } from '../appwrite/json';
import type { GrammarQuizQuestionDefinition, GrammarTopicDefinition } from '../../data/grammarTopics';
import type { LearningActivity, LearningChapter } from '../../data/learn/learningPathTypes';
import type { StaticFlashcard } from '../../types/flashcards';
import type { CEFRLevel } from '../../types';

type RawDoc = Record<string, unknown>;

const CONTENT_LIMIT = 100;

function getString(raw: RawDoc, key: string, fallback = '') {
  return typeof raw[key] === 'string' ? raw[key] as string : fallback;
}

function getNumber(raw: RawDoc, key: string, fallback = 0) {
  return typeof raw[key] === 'number' && Number.isFinite(raw[key]) ? raw[key] as number : fallback;
}

function getBoolean(raw: RawDoc, key: string, fallback = false) {
  return typeof raw[key] === 'boolean' ? raw[key] as boolean : fallback;
}

function parseJson<T>(raw: RawDoc, key: string, fallback: T): T {
  const value = raw[key];
  if (typeof value !== 'string' || !value.trim()) {
    return fallback;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function isMissingContentCollection(error: unknown) {
  // 404 = collection not yet created (graceful empty); 401/403 = real auth/permission errors — let those propagate.
  return error instanceof AppwriteException && error.code === 404;
}

export function normalizeLearningChapter(raw: RawDoc): LearningChapter {
  // chapterMeta consolidates fields that exceeded the Appwrite row-size limit when
  // stored individually: grammarTopicIds, pronunciationFocus, storyPrompt,
  // listeningPrompt, writingPrompt, unlockRequirements, completionRules.
  // Individual fields are checked first for forward-compat; chapterMeta is the fallback.
  const meta = parseJson<Record<string, unknown>>(raw, 'chapterMeta', {});
  const level = getString(raw, 'level', 'A1');

  function fromMetaOrRaw<T>(key: string, fallback: T): T {
    const direct = raw[key];
    if (direct !== undefined && direct !== null && direct !== '') {
      return direct as T;
    }
    const fromMeta = meta[key];
    return (fromMeta !== undefined && fromMeta !== null) ? (fromMeta as T) : fallback;
  }

  return {
    id: getString(raw, 'chapterId', getString(raw, '$id')),
    level: level as CEFRLevel,
    order: getNumber(raw, 'order'),
    title: getString(raw, 'title'),
    subtitle: getString(raw, 'subtitle'),
    realLifeGoal: getString(raw, 'realLifeGoal'),
    estimatedMinutes: getNumber(raw, 'estimatedMinutes'),
    difficulty: getString(raw, 'difficulty', 'medium') as LearningChapter['difficulty'],
    unlockRequirement: fromMetaOrRaw<LearningChapter['unlockRequirement']>('unlockRequirements', undefined),
    outcomes: parseJsonArray<string>(fromMetaOrRaw<unknown>('outcomes', [])),
    grammarTopicIds: parseJsonArray<string>(fromMetaOrRaw<unknown>('grammarTopicIds', [])),
    vocabThemes: parseJsonArray<string>(fromMetaOrRaw<unknown>('vocabThemes', [])),
    pronunciationFocus: parseJsonArray<string>(fromMetaOrRaw<unknown>('pronunciationFocus', [])),
    storyPrompt: fromMetaOrRaw('storyPrompt', { title: '', topic: '', level }),
    listeningPrompt: fromMetaOrRaw('listeningPrompt', { title: '', task: '' }),
    writingPrompt: fromMetaOrRaw('writingPrompt', { title: '', prompt: '', minWords: 0 }),
    activities: [],
    completionRules: fromMetaOrRaw('completionRules', { requiredActivityIds: [], minQuizScore: 70, minFlashcardsReviewed: 0 }),
  };
}

export function normalizeLearningActivity(raw: RawDoc): LearningActivity {
  return {
    id: getString(raw, 'activityId', getString(raw, '$id')),
    type: getString(raw, 'type', 'grammar') as LearningActivity['type'],
    title: getString(raw, 'title'),
    description: getString(raw, 'description'),
    buttonLabel: getString(raw, 'buttonLabel', 'Start'),
    estimatedMinutes: getNumber(raw, 'estimatedMinutes'),
    required: getBoolean(raw, 'required'),
    payload: parseJson(raw, 'payload', undefined as LearningActivity['payload']),
  };
}

export function normalizeGrammarTopic(raw: RawDoc, quiz: GrammarQuizQuestionDefinition[] = []): GrammarTopicDefinition {
  // lesson is a LONGTEXT JSON blob holding all text content (title, shortDescription,
  // whyItMatters, explanation, commonMistakes, examples, quickTip) to stay within
  // Appwrite's per-collection declared-size limit.
  const lesson = parseJson<{
    title?: string;
    shortDescription?: string;
    whyItMatters?: string;
    explanation?: string;
    commonMistakes?: string[];
    examples?: GrammarTopicDefinition['examples'];
    quickTip?: string;
  }>(raw, 'lesson', {});

  return {
    id: getString(raw, 'topicId', getString(raw, '$id')),
    level: getString(raw, 'level', 'A1') as CEFRLevel,
    title: lesson.title ?? getString(raw, 'title'),
    summary: lesson.shortDescription ?? getString(raw, 'shortDescription'),
    explanation: lesson.explanation ?? '',
    whyItMatters: lesson.whyItMatters ?? getString(raw, 'whyItMatters'),
    commonMistakes: lesson.commonMistakes ?? [],
    examples: lesson.examples ?? [],
    quickTip: lesson.quickTip ?? '',
    quiz,
  };
}

export function normalizeFlashcard(raw: RawDoc): StaticFlashcard {
  // cardMeta consolidates examples, synonyms, antonyms, tags (avoids Appwrite row-size limit)
  const cardMeta = parseJson<{ tags?: string[]; antonyms?: string[]; examples?: unknown[]; synonyms?: string[] }>(raw, 'cardMeta', {});
  const tags = Array.isArray(raw.tags) ? (raw.tags as string[]) : (cardMeta.tags ?? []);
  const examples = Array.isArray(raw.examples) ? raw.examples : (cardMeta.examples ?? []);

  return {
    id: getString(raw, 'cardId', getString(raw, '$id')),
    level: getString(raw, 'level', 'A1') as StaticFlashcard['level'],
    theme: getString(raw, 'theme'),
    word: getString(raw, 'word'),
    translation: getString(raw, 'translation'),
    article: getString(raw, 'article') as StaticFlashcard['article'],
    gender: getString(raw, 'gender') as StaticFlashcard['gender'],
    plural: getString(raw, 'plural'),
    partOfSpeech: getString(raw, 'partOfSpeech', 'noun') as StaticFlashcard['partOfSpeech'],
    pronunciation: getString(raw, 'phonetic') || getString(raw, 'pronunciation'),
    examples: examples as StaticFlashcard['examples'],
    tags,
    source: 'static',
  };
}

export async function listPublished(collectionId: string, queries: string[] = []) {
  try {
    const hasLimit = queries.some((query) => query.startsWith('limit('));
    const result = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId,
      queries: [Query.equal('isPublished', true), ...(hasLimit ? [] : [Query.limit(CONTENT_LIMIT)]), ...queries],
    });
    return result.documents as unknown as RawDoc[];
  } catch (error) {
    if (isMissingContentCollection(error)) {
      return [];
    }
    // Log the real error so it's visible in dev tools / logcat.
    console.error(`[listPublished] ${collectionId} query failed:`, error);
    throw error;
  }
}

// Fetches all documents in a collection without the isPublished filter.
// Used as a diagnostic fallback when listPublished returns nothing.
export async function listAll(collectionId: string, queries: string[] = []) {
  try {
    const hasLimit = queries.some((q) => q.startsWith('limit('));
    const result = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId,
      queries: [...(hasLimit ? [] : [Query.limit(CONTENT_LIMIT)]), ...queries],
    });
    return result.documents as unknown as RawDoc[];
  } catch (error) {
    if (isMissingContentCollection(error)) {
      return [];
    }
    console.error(`[listAll] ${collectionId} query failed:`, error);
    throw error;
  }
}

export async function getPublishedById(collectionId: string, documentId: string) {
  try {
    const doc = await databases.getDocument({
      databaseId: DATABASE_ID,
      collectionId,
      documentId,
    });
    const raw = doc as unknown as RawDoc;
    return getBoolean(raw, 'isPublished') ? raw : null;
  } catch (error) {
    if (isMissingContentCollection(error)) {
      return null;
    }
    throw error;
  }
}

export async function listLearningActivities(chapterId: string) {
  const raw = await listPublished(COLLECTIONS.learningActivities, [
    Query.equal('chapterId', chapterId),
    Query.orderAsc('order'),
  ]);
  return raw.map(normalizeLearningActivity);
}

export async function listGrammarQuizQuestions(topicId: string) {
  const raw = await listPublished(COLLECTIONS.grammarQuizzes, [
    Query.equal('topicId', topicId),
    Query.limit(1),
  ]);
  const quiz = raw[0];
  return quiz ? parseJson<GrammarQuizQuestionDefinition[]>(quiz, 'questions', []) : [];
}
