import {
  collection,
  doc,
  runTransaction,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';

import { db } from '../firebase';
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

function getArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? value as T[] : [];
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
  const userRef = doc(db, 'users', uid);
  const sessionRef = doc(collection(db, `users/${uid}/study_sessions`));
  const now = new Date();
  const nowISO = now.toISOString();
  const todayISO = getLocalISODate(now);
  const yesterdayISO = getShiftedLocalISODate(-1, now);

  await runTransaction(db, async (transaction) => {
    const userSnapshot = await transaction.get(userRef);
    if (!userSnapshot.exists()) {
      throw new Error('User profile could not be found.');
    }

    const profile = userSnapshot.data();
    const currentXp = getNumber(profile.xp);
    const currentStreak = getNumber(profile.streak);
    const lastStudyDate = typeof profile.lastStudyDate === 'string' ? profile.lastStudyDate : '';
    const isNewDay = lastStudyDate !== todayISO;
    let nextStreak = currentStreak;

    if (isNewDay) {
      nextStreak = lastStudyDate === yesterdayISO ? currentStreak + 1 : 1;
    } else if (nextStreak <= 0) {
      nextStreak = 1;
    }

    const existingWords = getArray<{ word: string; translation: string }>(profile.todayWords);
    const todayWords = isNewDay ? sessionWords : [...existingWords, ...sessionWords].slice(-50);

    transaction.set(sessionRef, {
      date: nowISO,
      totalWords,
      forgotCount,
      masteredCount,
      xpEarned,
      theme: sessionTitle,
      createdAt: serverTimestamp(),
    });

    transaction.update(userRef, {
      xp: currentXp + xpEarned,
      streak: nextStreak,
      lastActive: nowISO,
      lastStudyDate: todayISO,
      todayWords,
    });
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

  if (recoveredXp > currentXp) {
    patch.xp = recoveredXp;
  }

  if (recoveredStreak > currentStreak) {
    patch.streak = recoveredStreak;
  }

  if (recoveredLastStudyDate && recoveredLastStudyDate > (currentLastStudyDate ?? '')) {
    patch.lastStudyDate = recoveredLastStudyDate;
  }

  if (Object.keys(patch).length === 0) {
    return false;
  }

  await updateDoc(doc(db, 'users', uid), patch);
  return true;
}
