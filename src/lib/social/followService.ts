import {
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';

import { db } from '../firebase';
import type { CEFRLevel, UserProfile } from '../../types';
import type { SocialUserSummary } from './socialTypes';

const USER_SEARCH_LIMIT = 12;

function normalizeText(value?: string | null) {
  return value?.trim() ?? '';
}

function getArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];
}

function countFromStoredOrArray(storedCount: unknown, ids: string[], hasArrayField = true) {
  if (hasArrayField) {
    return ids.length;
  }
  return typeof storedCount === 'number' ? storedCount : 0;
}

function fromSnapshot(snapshot: QueryDocumentSnapshot<DocumentData> | { id: string; data: () => DocumentData }): SocialUserSummary {
  const data = snapshot.data();
  const followers = getArray(data.followers);
  const following = getArray(data.following);
  return {
    uid: snapshot.id,
    displayName: normalizeText(data.displayName) || 'DeutschFlow Learner',
    photoURL: normalizeText(data.photoURL),
    level: (normalizeText(data.level) || 'A1') as CEFRLevel,
    xp: typeof data.xp === 'number' ? data.xp : 0,
    streak: typeof data.streak === 'number' ? data.streak : 0,
    todayWords: Array.isArray(data.todayWords) ? data.todayWords : [],
    followersCount: countFromStoredOrArray(data.followersCount, followers, Array.isArray(data.followers)),
    followingCount: countFromStoredOrArray(data.followingCount, following, Array.isArray(data.following)),
    followers,
    following,
    showFollowersList: data.showFollowersList ?? true,
    showFollowingList: data.showFollowingList ?? true,
    showStatsPublicly: data.showStatsPublicly ?? false,
    allowFriendsToSeeVocab: data.allowFriendsToSeeVocab ?? true,
    followedAt: data.followedAt,
  };
}

export function profileToSocialSummary(profile: UserProfile): SocialUserSummary {
  const followers = profile.followers ?? [];
  const following = profile.following ?? [];
  return {
    uid: profile.id,
    displayName: profile.displayName || 'DeutschFlow Learner',
    photoURL: profile.photoURL || '',
    level: profile.level || 'A1',
    xp: profile.xp ?? 0,
    streak: profile.streak ?? 0,
    todayWords: profile.todayWords ?? [],
    followersCount: countFromStoredOrArray(profile.followersCount, followers, Array.isArray(profile.followers)),
    followingCount: countFromStoredOrArray(profile.followingCount, following, Array.isArray(profile.following)),
    followers,
    following,
    showFollowersList: profile.showFollowersList ?? true,
    showFollowingList: profile.showFollowingList ?? true,
    showStatsPublicly: profile.showStatsPublicly ?? false,
    allowFriendsToSeeVocab: profile.allowFriendsToSeeVocab ?? true,
  };
}

function buildRelationshipDocPayload(user: SocialUserSummary) {
  return {
    uid: user.uid,
    displayName: user.displayName,
    photoURL: user.photoURL,
    level: user.level,
    followedAt: serverTimestamp(),
  };
}

function buildNotificationPayload(actor: SocialUserSummary, type: 'follow' | 'mutual_follow') {
  const message =
    type === 'mutual_follow'
      ? `You and ${actor.displayName} are now friends`
      : `${actor.displayName} started following you`;

  return {
    type,
    actorUid: actor.uid,
    actorDisplayName: actor.displayName,
    actorPhotoURL: actor.photoURL,
    message,
    read: false,
    createdAt: serverTimestamp(),
  };
}

export async function getSocialUser(uid: string) {
  const snapshot = await getDoc(doc(db, 'users', uid));
  return snapshot.exists() ? fromSnapshot({ id: snapshot.id, data: () => snapshot.data() }) : null;
}

export async function followUser(currentUid: string, targetUid: string) {
  if (!currentUid || !targetUid || currentUid === targetUid) {
    return { changed: false };
  }

  try {
    return await followUserTransaction(currentUid, targetUid);
  } catch (error) {
    console.warn('Full follow transaction failed; falling back to owner-only follow update:', error);
    return followUserOwnerOnly(currentUid, targetUid);
  }
}

async function followUserTransaction(currentUid: string, targetUid: string) {
  return runTransaction(db, async (transaction) => {
    const currentRef = doc(db, 'users', currentUid);
    const targetRef = doc(db, 'users', targetUid);
    const currentFollowingRef = doc(db, `users/${currentUid}/following`, targetUid);
    const targetFollowerRef = doc(db, `users/${targetUid}/followers`, currentUid);
    const targetFollowingCurrentRef = doc(db, `users/${targetUid}/following`, currentUid);

    const [currentSnap, targetSnap, currentFollowingSnap, targetFollowingCurrentSnap] = await Promise.all([
      transaction.get(currentRef),
      transaction.get(targetRef),
      transaction.get(currentFollowingRef),
      transaction.get(targetFollowingCurrentRef),
    ]);

    if (!currentSnap.exists() || !targetSnap.exists()) {
      throw new Error('User profile could not be found.');
    }

    const currentData = currentSnap.data();
    const targetData = targetSnap.data();
    const currentFollowingIds = getArray(currentData.following);
    const targetFollowerIds = getArray(targetData.followers);
    const alreadyFollowing = currentFollowingSnap.exists() || currentFollowingIds.includes(targetUid);

    if (alreadyFollowing) {
      return { changed: false };
    }

    const currentUser = fromSnapshot({ id: currentUid, data: () => currentData });
    const targetUser = fromSnapshot({ id: targetUid, data: () => targetData });
    const isMutual = targetFollowingCurrentSnap.exists() || getArray(targetData.following).includes(currentUid);

    transaction.set(currentFollowingRef, buildRelationshipDocPayload(targetUser), { merge: true });
    transaction.set(targetFollowerRef, buildRelationshipDocPayload(currentUser), { merge: true });
    transaction.update(currentRef, {
      following: arrayUnion(targetUid),
      followingCount: countFromStoredOrArray(currentData.followingCount, currentFollowingIds, Array.isArray(currentData.following)) + 1,
      updatedAt: serverTimestamp(),
    });
    transaction.update(targetRef, {
      followers: arrayUnion(currentUid),
      followersCount: countFromStoredOrArray(targetData.followersCount, targetFollowerIds, Array.isArray(targetData.followers)) + 1,
      updatedAt: serverTimestamp(),
    });

    transaction.set(doc(collection(db, `users/${targetUid}/notifications`)), buildNotificationPayload(currentUser, 'follow'));

    if (isMutual) {
      transaction.set(
        doc(collection(db, `users/${targetUid}/notifications`)),
        buildNotificationPayload(currentUser, 'mutual_follow'),
      );
    }

    return { changed: true };
  });
}

export async function unfollowUser(currentUid: string, targetUid: string) {
  if (!currentUid || !targetUid || currentUid === targetUid) {
    return { changed: false };
  }

  try {
    return await unfollowUserTransaction(currentUid, targetUid);
  } catch (error) {
    console.warn('Full unfollow transaction failed; falling back to owner-only unfollow update:', error);
    return unfollowUserOwnerOnly(currentUid, targetUid);
  }
}

async function unfollowUserTransaction(currentUid: string, targetUid: string) {
  return runTransaction(db, async (transaction) => {
    const currentRef = doc(db, 'users', currentUid);
    const targetRef = doc(db, 'users', targetUid);
    const currentFollowingRef = doc(db, `users/${currentUid}/following`, targetUid);
    const targetFollowerRef = doc(db, `users/${targetUid}/followers`, currentUid);

    const [currentSnap, targetSnap, currentFollowingSnap, targetFollowerSnap] = await Promise.all([
      transaction.get(currentRef),
      transaction.get(targetRef),
      transaction.get(currentFollowingRef),
      transaction.get(targetFollowerRef),
    ]);

    if (!currentSnap.exists() || !targetSnap.exists()) {
      throw new Error('User profile could not be found.');
    }

    const currentData = currentSnap.data();
    const targetData = targetSnap.data();
    const currentFollowingIds = getArray(currentData.following);
    const targetFollowerIds = getArray(targetData.followers);
    const wasFollowing = currentFollowingSnap.exists() || currentFollowingIds.includes(targetUid);

    if (!wasFollowing) {
      return { changed: false };
    }

    transaction.delete(currentFollowingRef);
    if (targetFollowerSnap.exists()) {
      transaction.delete(targetFollowerRef);
    }

    transaction.update(currentRef, {
      following: arrayRemove(targetUid),
      followingCount: Math.max(0, countFromStoredOrArray(currentData.followingCount, currentFollowingIds, Array.isArray(currentData.following)) - 1),
      updatedAt: serverTimestamp(),
    });
    transaction.update(targetRef, {
      followers: arrayRemove(currentUid),
      followersCount: Math.max(0, countFromStoredOrArray(targetData.followersCount, targetFollowerIds, Array.isArray(targetData.followers)) - 1),
      updatedAt: serverTimestamp(),
    });

    return { changed: true };
  });
}

async function updateCurrentFollowingWithFallback(currentUid: string, targetUid: string, action: 'follow' | 'unfollow') {
  const currentRef = doc(db, 'users', currentUid);
  const currentSnap = await getDoc(currentRef);

  if (!currentSnap.exists()) {
    throw new Error('User profile could not be found.');
  }

  const currentData = currentSnap.data();
  const currentFollowingIds = getArray(currentData.following);
  const alreadyFollowing = currentFollowingIds.includes(targetUid);

  if (action === 'follow' && alreadyFollowing) {
    return { changed: false };
  }

  if (action === 'unfollow' && !alreadyFollowing) {
    return { changed: false };
  }

  const nextCount =
    action === 'follow'
      ? currentFollowingIds.length + 1
      : Math.max(0, currentFollowingIds.length - 1);
  const relationshipUpdate = action === 'follow' ? arrayUnion(targetUid) : arrayRemove(targetUid);

  try {
    await updateDoc(currentRef, {
      following: relationshipUpdate,
      followingCount: nextCount,
      updatedAt: serverTimestamp(),
    });
  } catch (richUpdateError) {
    console.warn('Owner-only follow update with count failed; retrying array-only update:', richUpdateError);
    await updateDoc(currentRef, {
      following: relationshipUpdate,
    });
  }

  return { changed: true, fallback: true };
}

async function followUserOwnerOnly(currentUid: string, targetUid: string) {
  return updateCurrentFollowingWithFallback(currentUid, targetUid, 'follow');
}

async function unfollowUserOwnerOnly(currentUid: string, targetUid: string) {
  return updateCurrentFollowingWithFallback(currentUid, targetUid, 'unfollow');
}

async function fetchUsersByIds(ids: string[]) {
  const uniqueIds = Array.from(new Set(ids)).filter(Boolean);
  const chunks: string[][] = [];

  for (let index = 0; index < uniqueIds.length; index += 10) {
    chunks.push(uniqueIds.slice(index, index + 10));
  }

  const results: SocialUserSummary[] = [];
  for (const chunk of chunks) {
    const snapshot = await getDocs(query(collection(db, 'users'), where(documentId(), 'in', chunk)));
    snapshot.docs.forEach((entry) => results.push(fromSnapshot(entry)));
  }

  return results;
}

export async function getRelationshipList(ownerUid: string, type: 'followers' | 'following', fallbackIds: string[] = []) {
  try {
    const relationshipSnapshot = await getDocs(
      query(collection(db, `users/${ownerUid}/${type}`), orderBy('followedAt', 'desc'), limit(50)),
    );

    if (!relationshipSnapshot.empty) {
      return relationshipSnapshot.docs.map((entry) => {
        const data = entry.data();
        return {
          uid: entry.id,
          displayName: normalizeText(data.displayName) || 'DeutschFlow Learner',
          photoURL: normalizeText(data.photoURL),
          level: (normalizeText(data.level) || 'A1') as CEFRLevel,
          followedAt: data.followedAt,
        };
      });
    }
  } catch (relationshipError) {
    console.warn(`Falling back to ${type} arrays:`, relationshipError);
  }

  return fetchUsersByIds(fallbackIds.slice(0, 50));
}

export async function searchUsers(term: string, currentUid: string) {
  const trimmed = term.trim();
  if (!trimmed) {
    return [];
  }

  const lower = trimmed.toLowerCase();
  const resultMap = new Map<string, SocialUserSummary>();

  const addResults = (snapshots: QueryDocumentSnapshot<DocumentData>[]) => {
    snapshots.forEach((entry) => {
      if (entry.id !== currentUid) {
        resultMap.set(entry.id, fromSnapshot(entry));
      }
    });
  };

  const displayNameQuery = getDocs(
    query(collection(db, 'users'), where('displayName', '>=', trimmed), where('displayName', '<=', `${trimmed}\uf8ff`), limit(USER_SEARCH_LIMIT)),
  );
  const usernameQuery = getDocs(query(collection(db, 'users'), where('username', '==', lower), limit(USER_SEARCH_LIMIT)));

  const snapshots = await Promise.allSettled([displayNameQuery, usernameQuery]);
  snapshots.forEach((result) => {
    if (result.status === 'fulfilled') {
      addResults(result.value.docs);
    }
  });

  return Array.from(resultMap.values()).slice(0, USER_SEARCH_LIMIT);
}

export async function repairSocialCounts(uid: string, profile: Pick<UserProfile, 'followers' | 'following'>) {
  await setDoc(
    doc(db, 'users', uid),
    {
      followersCount: profile.followers?.length ?? 0,
      followingCount: profile.following?.length ?? 0,
      showFollowersList: true,
      showFollowingList: true,
      showStatsPublicly: false,
      allowEmailSearch: false,
    },
    { merge: true },
  );
}

export async function removeRelationshipDoc(ownerUid: string, type: 'followers' | 'following', targetUid: string) {
  await deleteDoc(doc(db, `users/${ownerUid}/${type}`, targetUid));
}

export async function updateSocialPrivacy(uid: string, fields: Partial<Pick<UserProfile, 'showFollowersList' | 'showFollowingList' | 'showStatsPublicly' | 'allowEmailSearch' | 'allowFriendsToSeeVocab'>>) {
  await updateDoc(doc(db, 'users', uid), {
    ...fields,
    updatedAt: serverTimestamp(),
  });
}
