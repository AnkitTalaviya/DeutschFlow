import { AppwriteException } from 'appwrite';

import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, Role } from '../appwrite';
import { parseJsonArray, stringifyJson } from '../appwrite/json';
import type {
  ChapterProgressStatus,
  LearningChapter,
  LearningChapterProgress,
} from '../../data/learn';
import type { CEFRLevel } from '../../types';

const LOCAL_PREFIX = 'deutschflow:learning-progress:';

function nowIso() {
  return new Date().toISOString();
}

function getErrorDetails(error: unknown) {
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

function isProgressStorageUnavailable(error: unknown) {
  const { code, message } = getErrorDetails(error);
  return (
    code === 400 && /Unknown attribute/i.test(message)
    || code === 401
    || code === 404
    || /collection/i.test(message)
  );
}

function localKey(uid: string) {
  return `${LOCAL_PREFIX}${uid}`;
}

function readLocalProgress(uid: string): LearningChapterProgress[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    return JSON.parse(window.localStorage.getItem(localKey(uid)) ?? '[]') as LearningChapterProgress[];
  } catch {
    return [];
  }
}

function writeLocalProgress(uid: string, records: LearningChapterProgress[]) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(localKey(uid), JSON.stringify(records));
}

function writeLocalProgressRecord(progress: LearningChapterProgress) {
  const records = readLocalProgress(progress.userId);
  const existingIndex = records.findIndex((record) => record.chapterId === progress.chapterId);
  if (existingIndex >= 0) {
    records[existingIndex] = progress;
  } else {
    records.push(progress);
  }
  writeLocalProgress(progress.userId, records);
}

function normalizeProgress(raw: Record<string, unknown>): LearningChapterProgress {
  return {
    id: typeof raw.$id === 'string' ? raw.$id : typeof raw.id === 'string' ? raw.id : undefined,
    userId: typeof raw.userId === 'string' ? raw.userId : '',
    level: (raw.level as CEFRLevel) ?? 'A1',
    chapterId: typeof raw.chapterId === 'string' ? raw.chapterId : '',
    completedActivityIds: parseJsonArray<string>(raw.completedActivityIds),
    quizBestScore: typeof raw.quizBestScore === 'number' ? raw.quizBestScore : 0,
    flashcardsReviewed: typeof raw.flashcardsReviewed === 'number' ? raw.flashcardsReviewed : 0,
    storyCompleted: Boolean(raw.storyCompleted),
    pronunciationCompleted: Boolean(raw.pronunciationCompleted),
    writingCompleted: Boolean(raw.writingCompleted),
    completionPercent: typeof raw.completionPercent === 'number' ? raw.completionPercent : 0,
    status: (raw.status as ChapterProgressStatus) ?? 'ready',
    startedAt: typeof raw.startedAt === 'string' ? raw.startedAt : undefined,
    completedAt: typeof raw.completedAt === 'string' ? raw.completedAt : undefined,
    lastAccessedAt: typeof raw.lastAccessedAt === 'string' ? raw.lastAccessedAt : undefined,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : nowIso(),
  };
}

function progressTimestamp(progress: LearningChapterProgress) {
  return Date.parse(progress.lastAccessedAt ?? progress.completedAt ?? progress.createdAt ?? '') || 0;
}

function chooseProgressRecord(
  current: LearningChapterProgress,
  candidate: LearningChapterProgress,
): LearningChapterProgress {
  const candidateHasMoreProgress =
    candidate.completionPercent > current.completionPercent ||
    candidate.quizBestScore > current.quizBestScore ||
    candidate.flashcardsReviewed > current.flashcardsReviewed ||
    candidate.completedActivityIds.length > current.completedActivityIds.length;

  const currentHasMoreProgress =
    current.completionPercent > candidate.completionPercent ||
    current.quizBestScore > candidate.quizBestScore ||
    current.flashcardsReviewed > candidate.flashcardsReviewed ||
    current.completedActivityIds.length > candidate.completedActivityIds.length;

  if (candidateHasMoreProgress && !currentHasMoreProgress) {
    return candidate;
  }

  if (currentHasMoreProgress && !candidateHasMoreProgress) {
    return current;
  }

  return progressTimestamp(candidate) >= progressTimestamp(current) ? candidate : current;
}

function mergeProgressRecords(records: LearningChapterProgress[]) {
  const merged = new Map<string, LearningChapterProgress>();
  for (const record of records) {
    const current = merged.get(record.chapterId);
    merged.set(record.chapterId, current ? chooseProgressRecord(current, record) : record);
  }
  return [...merged.values()];
}

function toAppwrite(progress: LearningChapterProgress) {
  return {
    userId: progress.userId,
    level: progress.level,
    chapterId: progress.chapterId,
    completedActivityIds: stringifyJson(progress.completedActivityIds),
    quizBestScore: progress.quizBestScore,
    flashcardsReviewed: progress.flashcardsReviewed,
    storyCompleted: progress.storyCompleted,
    pronunciationCompleted: progress.pronunciationCompleted,
    writingCompleted: progress.writingCompleted,
    completionPercent: progress.completionPercent,
    status: progress.status,
    startedAt: progress.startedAt ?? '',
    completedAt: progress.completedAt ?? '',
    lastAccessedAt: progress.lastAccessedAt ?? '',
    createdAt: progress.createdAt,
  };
}

export function createEmptyChapterProgress(
  userId: string,
  chapter: Pick<LearningChapter, 'id' | 'level'>,
  status: ChapterProgressStatus = 'ready',
): LearningChapterProgress {
  const now = nowIso();
  return {
    userId,
    level: chapter.level,
    chapterId: chapter.id,
    completedActivityIds: [],
    quizBestScore: 0,
    flashcardsReviewed: 0,
    storyCompleted: false,
    pronunciationCompleted: false,
    writingCompleted: false,
    completionPercent: 0,
    status,
    createdAt: now,
  };
}

export function calculateChapterCompletion(
  chapter: LearningChapter,
  progress: LearningChapterProgress,
) {
  const required = chapter.completionRules.requiredActivityIds;
  const requiredDone = required.filter((id) => progress.completedActivityIds.includes(id)).length;
  const activityPercent = required.length === 0 ? 0 : Math.round((requiredDone / required.length) * 100);
  const quizPercent = Math.min(100, Math.round((progress.quizBestScore / chapter.completionRules.minQuizScore) * 100));
  const vocabPercent =
    chapter.completionRules.minFlashcardsReviewed === 0
      ? 100
      : Math.min(100, Math.round((progress.flashcardsReviewed / chapter.completionRules.minFlashcardsReviewed) * 100));

  return Math.round((activityPercent * 0.5) + (quizPercent * 0.3) + (vocabPercent * 0.2));
}

export function isChapterComplete(chapter: LearningChapter, progress: LearningChapterProgress) {
  const requiredActivitiesDone = chapter.completionRules.requiredActivityIds.every((id) =>
    progress.completedActivityIds.includes(id),
  );
  return (
    requiredActivitiesDone &&
    progress.quizBestScore >= chapter.completionRules.minQuizScore &&
    progress.flashcardsReviewed >= chapter.completionRules.minFlashcardsReviewed
  );
}

export function finalizeChapterProgress(
  chapter: LearningChapter,
  progress: LearningChapterProgress,
): LearningChapterProgress {
  const completionPercent = calculateChapterCompletion(chapter, progress);
  const complete = isChapterComplete(chapter, { ...progress, completionPercent });

  return {
    ...progress,
    completionPercent: complete ? 100 : completionPercent,
    status: complete ? 'completed' : progress.completedActivityIds.length > 0 ? 'in_progress' : progress.status,
    completedAt: complete ? progress.completedAt ?? nowIso() : progress.completedAt,
    lastAccessedAt: nowIso(),
  };
}

export async function listLearningChapterProgress(userId: string): Promise<LearningChapterProgress[]> {
  try {
    const result = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.learningChapterProgress,
      queries: [Query.equal('userId', userId), Query.limit(100)],
    });

    const remoteRecords = result.documents.map((doc) => normalizeProgress(doc as unknown as Record<string, unknown>));
    return mergeProgressRecords([...remoteRecords, ...readLocalProgress(userId)]);
  } catch (error) {
    if (isProgressStorageUnavailable(error)) {
      return readLocalProgress(userId);
    }
    throw error;
  }
}

export async function upsertLearningChapterProgress(
  chapter: LearningChapter,
  progress: LearningChapterProgress,
): Promise<LearningChapterProgress> {
  const next = finalizeChapterProgress(chapter, progress);

  try {
    if (next.id) {
      const updated = await databases.updateDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.learningChapterProgress,
        documentId: next.id,
        data: toAppwrite(next),
      });
      const normalized = normalizeProgress(updated as unknown as Record<string, unknown>);
      writeLocalProgressRecord(normalized);
      return normalized;
    }

    const created = await databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.learningChapterProgress,
      documentId: ID.unique(),
      data: toAppwrite(next),
      permissions: [
        Permission.read(Role.user(next.userId)),
        Permission.update(Role.user(next.userId)),
        Permission.delete(Role.user(next.userId)),
      ],
    });
    const normalized = normalizeProgress(created as unknown as Record<string, unknown>);
    writeLocalProgressRecord(normalized);
    return normalized;
  } catch (error) {
    if (!isProgressStorageUnavailable(error)) {
      throw error;
    }

    const localRecord = { ...next, id: next.id ?? `${next.userId}_${next.chapterId}` };
    writeLocalProgressRecord(localRecord);
    return localRecord;
  }
}

export async function recordLearningActivityProgress({
  userId,
  chapter,
  completedActivityId,
  quizScore,
  flashcardsReviewedDelta,
  patch = {},
}: {
  userId: string;
  chapter: LearningChapter;
  completedActivityId?: string;
  quizScore?: number;
  flashcardsReviewedDelta?: number;
  patch?: Partial<LearningChapterProgress>;
}): Promise<LearningChapterProgress> {
  const records = await listLearningChapterProgress(userId);
  const current =
    records.find((record) => record.chapterId === chapter.id) ??
    createEmptyChapterProgress(userId, chapter, 'ready');

  const completedActivityIds = new Set(current.completedActivityIds);
  if (completedActivityId) {
    completedActivityIds.add(completedActivityId);
  }

  const quizBestScore =
    typeof quizScore === 'number'
      ? Math.max(current.quizBestScore, quizScore)
      : current.quizBestScore;

  if (quizBestScore >= chapter.completionRules.minQuizScore) {
    completedActivityIds.add(`${chapter.id}-quiz`);
  }

  const flashcardsReviewed =
    typeof flashcardsReviewedDelta === 'number'
      ? current.flashcardsReviewed + Math.max(0, flashcardsReviewedDelta)
      : current.flashcardsReviewed;

  if (flashcardsReviewed >= chapter.completionRules.minFlashcardsReviewed) {
    completedActivityIds.add(`${chapter.id}-flashcards`);
  }

  return upsertLearningChapterProgress(chapter, {
    ...current,
    ...patch,
    completedActivityIds: [...completedActivityIds],
    quizBestScore,
    flashcardsReviewed,
    status: current.status === 'ready' ? 'in_progress' : current.status,
    startedAt: current.startedAt ?? nowIso(),
    lastAccessedAt: nowIso(),
  });
}
