import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, Role } from '../appwrite';
import { parseJsonArray } from '../appwrite/json';
import type { CEFRLevel, UserProfile } from '../../types';
import type { SocialUserSummary } from './socialTypes';
import { createFollowNotification } from './notificationService';

function normalizeText(value?: string | null) {
  return value?.trim() ?? '';
}

function getArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((e): e is string => typeof e === 'string') : [];
}

function countFromStoredOrArray(storedCount: unknown, ids: string[], hasArrayField = true) {
  return hasArrayField ? ids.length : (typeof storedCount === 'number' ? storedCount : 0);
}

function fromDoc(doc: Record<string, unknown>): SocialUserSummary {
  const followers = getArray(doc.followers);
  const following = getArray(doc.following);
  return {
    uid: doc.$id as string,
    displayName: normalizeText(doc.displayName as string) || 'DeutschFlow Learner',
    username: normalizeText(doc.username as string),
    usernameLower: normalizeText(doc.usernameLower as string),
    inviteLink: normalizeText(doc.inviteLink as string),
    inviteCode: normalizeText(doc.inviteCode as string),
    photoURL: normalizeText(doc.photoURL as string),
    level: (normalizeText(doc.level as string) || 'A1') as CEFRLevel,
    xp: typeof doc.xp === 'number' ? doc.xp : 0,
    streak: typeof doc.streak === 'number' ? doc.streak : 0,
    todayWords: parseJsonArray<NonNullable<SocialUserSummary['todayWords']>[number]>(doc.todayWords),
    completedGrammarTopics: parseJsonArray<string>(doc.completedGrammarTopics),
    followersCount: countFromStoredOrArray(doc.followersCount, followers, Array.isArray(doc.followers)),
    followingCount: countFromStoredOrArray(doc.followingCount, following, Array.isArray(doc.following)),
    followers,
    following,
    lastActive: doc.lastActive,
    followedAt: doc.followedAt,
  };
}

export function profileToSocialSummary(profile: UserProfile): SocialUserSummary {
  const followers = profile.followers ?? [];
  const following = profile.following ?? [];
  return {
    uid: profile.id,
    displayName: profile.displayName || 'DeutschFlow Learner',
    username: profile.username,
    usernameLower: profile.usernameLower,
    inviteLink: profile.inviteLink,
    inviteCode: profile.inviteCode,
    photoURL: profile.photoURL || '',
    level: profile.level || 'A1',
    xp: profile.xp ?? 0,
    streak: profile.streak ?? 0,
    todayWords: profile.todayWords ?? [],
    completedGrammarTopics: profile.completedGrammarTopics ?? [],
    followersCount: countFromStoredOrArray(profile.followersCount, followers, Array.isArray(profile.followers)),
    followingCount: countFromStoredOrArray(profile.followingCount, following, Array.isArray(profile.following)),
    followers,
    following,
    lastActive: profile.lastActive,
  };
}

export async function getSocialUser(uid: string) {
  try {
    const doc = await databases.getDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      documentId: uid,
    });
    return fromDoc(doc as unknown as Record<string, unknown>);
  } catch {
    return null;
  }
}

export async function followUser(currentUid: string, targetUid: string) {
  if (!currentUid || !targetUid || currentUid === targetUid) {
    return { changed: false };
  }

  const [alreadyFollowing, existingFollowerDoc, currentDoc, targetDoc] = await Promise.all([
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowing,
      queries: [Query.equal('userId', currentUid), Query.equal('targetId', targetUid), Query.limit(1)],
    }),
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowers,
      queries: [Query.equal('userId', targetUid), Query.equal('followerId', currentUid), Query.limit(1)],
    }),
    databases.getDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, documentId: currentUid }),
    databases.getDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, documentId: targetUid }),
  ]);

  const currentData = currentDoc as unknown as Record<string, unknown>;
  const targetData = targetDoc as unknown as Record<string, unknown>;
  const currentUser = fromDoc({ ...currentData, $id: currentUid });
  const targetUser = fromDoc({ ...targetData, $id: targetUid });

  const currentFollowing = getArray(currentData.following);
  const targetFollowers = getArray(targetData.followers);
  const now = new Date().toISOString();
  const isAlreadyFollowing = alreadyFollowing.total > 0;
  const isMutual = getArray(targetData.following).includes(currentUid);

  const relationshipWrites: Promise<unknown>[] = [];
  if (!isAlreadyFollowing) {
    relationshipWrites.push(databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowing,
      documentId: ID.unique(),
      data: { userId: currentUid, targetId: targetUid, displayName: targetUser.displayName, photoURL: targetUser.photoURL, level: targetUser.level, followedAt: now } as Record<string, unknown>,
      permissions: [Permission.read(Role.users()), Permission.delete(Role.user(currentUid))],
    }));
  }

  if (existingFollowerDoc.total === 0) {
    relationshipWrites.push(databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowers,
      documentId: ID.unique(),
      data: { userId: targetUid, followerId: currentUid, displayName: currentUser.displayName, photoURL: currentUser.photoURL, level: currentUser.level, followedAt: now } as Record<string, unknown>,
      permissions: [Permission.read(Role.users()), Permission.delete(Role.user(currentUid))],
    }));
  }

  if (relationshipWrites.length > 0) {
    await Promise.all(relationshipWrites);
  }

  const nextFollowing = [...new Set([...currentFollowing, targetUid])];
  if (nextFollowing.length !== currentFollowing.length || currentData.followingCount !== nextFollowing.length) {
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      documentId: currentUid,
      data: {
        following: nextFollowing,
        followingCount: nextFollowing.length,
        updatedAt: now,
      },
    });
  }

  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: targetUid,
    data: {
      followers: [...new Set([...targetFollowers, currentUid])],
      followersCount: [...new Set([...targetFollowers, currentUid])].length,
      updatedAt: now,
    },
  }).catch(() => undefined);

  if (!isAlreadyFollowing) {
    await createFollowNotification({ targetUid, actor: currentUser, mutual: isMutual }).catch((notificationError) => {
      console.warn('Follow notification was not created:', notificationError);
    });
  }

  return { changed: !isAlreadyFollowing || nextFollowing.length !== currentFollowing.length };
}

export async function getFollowRelationshipState(currentUid: string, targetUid: string) {
  if (!currentUid || !targetUid || currentUid === targetUid) {
    return { isFollowing: false, followsMe: false };
  }

  const [followingResult, followerResult] = await Promise.all([
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowing,
      queries: [Query.equal('userId', currentUid), Query.equal('targetId', targetUid), Query.limit(1)],
    }),
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowers,
      queries: [Query.equal('userId', currentUid), Query.equal('followerId', targetUid), Query.limit(1)],
    }),
  ]);

  return { isFollowing: followingResult.total > 0, followsMe: followerResult.total > 0 };
}

export async function unfollowUser(currentUid: string, targetUid: string) {
  if (!currentUid || !targetUid || currentUid === targetUid) {
    return { changed: false };
  }

  const [followingResult, followerResult] = await Promise.all([
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowing,
      queries: [Query.equal('userId', currentUid), Query.equal('targetId', targetUid), Query.limit(1)],
    }),
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowers,
      queries: [Query.equal('userId', targetUid), Query.equal('followerId', currentUid), Query.limit(1)],
    }),
  ]);

  // Read user profiles to get current arrays
  const [currentDoc, targetDoc] = await Promise.all([
    databases.getDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, documentId: currentUid }),
    databases.getDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.users, documentId: targetUid }),
  ]);

  const currentData = currentDoc as unknown as Record<string, unknown>;
  const targetData = targetDoc as unknown as Record<string, unknown>;
  const currentFollowing = getArray(currentData.following).filter((id) => id !== targetUid);
  const targetFollowers = getArray(targetData.followers).filter((id) => id !== currentUid);
  const now = new Date().toISOString();

  // Delete relationship docs
  const deleteOps: Promise<unknown>[] = [];
  if (followingResult.total > 0) {
    deleteOps.push(databases.deleteDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowing,
      documentId: followingResult.documents[0].$id,
    }));
  }
  if (followerResult.total > 0) {
    deleteOps.push(
      databases.deleteDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.userFollowers,
        documentId: followerResult.documents[0].$id,
      }),
    );
  }
  if (deleteOps.length > 0) {
    await Promise.allSettled(deleteOps);
  }

  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: currentUid,
    data: { following: currentFollowing, followingCount: Math.max(0, currentFollowing.length), updatedAt: now },
  });

  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: targetUid,
    data: { followers: targetFollowers, followersCount: Math.max(0, targetFollowers.length), updatedAt: now },
  }).catch(() => undefined);

  return { changed: followingResult.total > 0 || getArray(currentData.following).includes(targetUid) };
}

export async function getRelationshipList(ownerUid: string, type: 'followers' | 'following') {
  const collectionId = type === 'following' ? COLLECTIONS.userFollowing : COLLECTIONS.userFollowers;
  // $createdAt is always indexed in Appwrite — followedAt is not indexed in these collections
  const result = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId,
    queries: [Query.equal('userId', ownerUid), Query.orderDesc('$createdAt'), Query.limit(50)],
  });

  const entries = result.documents.map((d) => {
    const raw = d as unknown as Record<string, unknown>;
    return {
      uid: (type === 'following' ? raw.targetId : raw.followerId) as string,
      displayName: (raw.displayName as string) || 'DeutschFlow Learner',
      photoURL: (raw.photoURL as string) || '',
      level: ((raw.level as string) || 'A1') as CEFRLevel,
      username: undefined as string | undefined,
      followedAt: raw.followedAt ?? raw.$createdAt,
    };
  });

  if (entries.length === 0) return entries;

  // Batch-fetch user profiles to get current usernames (relationship docs don't store username)
  const uids = [...new Set(entries.map((e) => e.uid))];
  try {
    const profileDocs = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.equal('$id', uids), Query.limit(uids.length)],
    });
    const byUid = new Map(
      profileDocs.documents.map((d) => [d.$id, d as unknown as Record<string, unknown>]),
    );
    return entries.map((e) => {
      const p = byUid.get(e.uid);
      if (!p) return e;
      return {
        ...e,
        username: (p.username as string) || undefined,
        displayName: (p.displayName as string) || e.displayName,
        photoURL: (p.photoURL as string) || e.photoURL,
        level: ((p.level as string) || e.level) as CEFRLevel,
      };
    });
  } catch {
    return entries;
  }
}

export async function repairSocialCounts(uid: string, profile: Pick<UserProfile, 'followers' | 'following'>) {
  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: uid,
    data: {
      followersCount: profile.followers?.length ?? 0,
      followingCount: profile.following?.length ?? 0,
    },
  });
}
