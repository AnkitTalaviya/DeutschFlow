import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Role } from '../appwrite';
import { parseJsonArray, stringifyJson } from '../appwrite/json';
import { getLocalISODate, getShiftedLocalISODate } from '../date';
import {
  getActiveStreakFromSessions,
  getLatestStudyDateFromSessions,
  getLifetimeXpFromSessions,
  type StudySessionSummary,
} from './metrics';

function getNumber(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

export async function recordFlashcardStudyCompletion({
  uid,
  sessionTitle,
  totalWords,
  forgotCount,
  masteredCount,
  xpEarned,
  sessionWords,
}: {
  uid: string;
  sessionTitle: string;
  totalWords: number;
  forgotCount: number;
  masteredCount: number;
  xpEarned: number;
  sessionWords: Array<{ word: string; translation: string }>;
}) {
  const now = new Date();
  const nowISO = now.toISOString();
  const todayISO = getLocalISODate(now);
  const yesterdayISO = getShiftedLocalISODate(-1, now);

  // Claim the streak slot for today SYNCHRONOUSLY before any await.
  // JS is single-threaded, so this acts as an atomic guard: only the first
  // caller on a given day writes the streak increment; any concurrent async
  // sibling (e.g. recordActivity) will see the flag already set and skip the
  // increment, preventing double-counting.
  const streakKey = `df:streak:${todayISO}`;
  const streakAlreadyClaimed =
    typeof localStorage !== 'undefined' && localStorage.getItem(streakKey) === '1';
  if (!streakAlreadyClaimed && typeof localStorage !== 'undefined') {
    localStorage.setItem(streakKey, '1');
  }

  // Read current user profile
  const userDoc = await databases.getDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: uid,
  });

  const profile = userDoc as unknown as Record<string, unknown>;
  const currentXp = getNumber(profile.xp);
  const currentStreak = getNumber(profile.streak);
  const lastStudyDate = typeof profile.lastStudyDate === 'string' ? profile.lastStudyDate : '';
  const isNewDay = lastStudyDate !== todayISO;
  let nextStreak = currentStreak;

  if (isNewDay && !streakAlreadyClaimed) {
    nextStreak = lastStudyDate === yesterdayISO ? currentStreak + 1 : 1;
  } else if (!isNewDay && nextStreak <= 0) {
    nextStreak = 1;
  }

  const existingWords = parseJsonArray<{ word: string; translation: string }>(profile.todayWords);
  const todayWords = isNewDay ? sessionWords : [...existingWords, ...sessionWords].slice(-50);

  // Only include streak/lastStudyDate in the update when they actually change.
  // Unnecessary writes trigger extra Realtime events that can cause spurious
  // StreakBadge animations.
  const profileUpdate: Record<string, unknown> = {
    xp: currentXp + xpEarned,
    lastActive: nowISO,
    todayWords: stringifyJson(todayWords),
  };
  if (isNewDay) profileUpdate.lastStudyDate = todayISO;
  if (nextStreak !== currentStreak) profileUpdate.streak = nextStreak;

  // Create study session document
  await databases.createDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.studySessions,
    documentId: ID.unique(),
    data: {
      userId: uid,
      date: nowISO,
      totalWords,
      forgotCount,
      masteredCount,
      xpEarned,
      theme: sessionTitle,
      createdAt: nowISO,
    },
    permissions: [
      Permission.read(Role.user(uid)),
      Permission.update(Role.user(uid)),
      Permission.delete(Role.user(uid)),
    ],
  });

  // Update user profile
  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: uid,
    data: profileUpdate,
  });
}

export async function repairUserProgressFromSessions({
  uid,
  currentXp,
  currentStreak,
  currentLastStudyDate,
  sessions,
}: {
  uid: string;
  currentXp: number;
  currentStreak: number;
  currentLastStudyDate?: string;
  sessions: StudySessionSummary[];
}) {
  const recoveredXp = getLifetimeXpFromSessions(sessions);
  const recoveredStreak = getActiveStreakFromSessions(sessions);
  const recoveredLastStudyDate = getLatestStudyDateFromSessions(sessions);
  const patch: Record<string, number | string> = {};

  if (recoveredXp > currentXp) patch.xp = recoveredXp;
  if (recoveredStreak !== currentStreak) patch.streak = recoveredStreak;
  if (recoveredLastStudyDate && recoveredLastStudyDate > (currentLastStudyDate ?? '')) {
    patch.lastStudyDate = recoveredLastStudyDate;
  }

  if (Object.keys(patch).length === 0) return false;

  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: uid,
    data: patch,
  });
  return true;
}
