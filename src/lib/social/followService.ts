import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, Role } from '../appwrite';
import type { CEFRLevel, UserProfile } from '../../types';
import type { SocialUserSummary } from './socialTypes';

const USER_SEARCH_LIMIT = 12;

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
    photoURL: normalizeText(doc.photoURL as string),
    level: (normalizeText(doc.level as string) || 'A1') as CEFRLevel,
    xp: typeof doc.xp === 'number' ? doc.xp : 0,
    streak: typeof doc.streak === 'number' ? doc.streak : 0,
    todayWords: Array.isArray(doc.todayWords) ? doc.todayWords as SocialUserSummary['todayWords'] : [],
    followersCount: countFromStoredOrArray(doc.followersCount, followers, Array.isArray(doc.followers)),
    followingCount: countFromStoredOrArray(doc.followingCount, following, Array.isArray(doc.following)),
    followers,
    following,
    showFollowersList: (doc.showFollowersList as boolean) ?? true,
    showFollowingList: (doc.showFollowingList as boolean) ?? true,
    showStatsPublicly: (doc.showStatsPublicly as boolean) ?? false,
    allowFriendsToSeeVocab: (doc.allowFriendsToSeeVocab as boolean) ?? true,
    followedAt: doc.followedAt,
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

async function createNotification(
  targetUid: string,
  actor: SocialUserSummary,
  type: 'follow' | 'mutual_follow',
) {
  const message =
    type === 'mutual_follow'
      ? `You and ${actor.displayName} are now friends`
      : `${actor.displayName} started following you`;

  await databases.createDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.notifications,
    documentId: ID.unique(),
    data: {
      userId: targetUid,
      type,
      actorUid: actor.uid,
      actorDisplayName: actor.displayName,
      actorPhotoURL: actor.photoURL,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    },
    permissions: [
      Permission.read(Role.user(targetUid)),
      Permission.update(Role.user(targetUid)),
      Permission.delete(Role.user(targetUid)),
    ],
  });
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

  // Check if already following
  const alreadyFollowing = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.userFollowing,
    queries: [Query.equal('userId', currentUid), Query.equal('targetId', targetUid), Query.limit(1)],
  });
  if (alreadyFollowing.total > 0) return { changed: false };

  // Read both user profiles
  const [currentDoc, targetDoc] = await Promise.all([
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

  // Check if mutual
  const mutualCheck = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.userFollowing,
    queries: [Query.equal('userId', targetUid), Query.equal('targetId', currentUid), Query.limit(1)],
  });
  const isMutual = mutualCheck.total > 0 || getArray(targetData.following).includes(currentUid);

  // Write relationship docs
  await Promise.all([
    databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowing,
      documentId: ID.unique(),
      data: { userId: currentUid, targetId: targetUid, uid: targetUid, displayName: targetUser.displayName, photoURL: targetUser.photoURL, level: targetUser.level, followedAt: now },
      permissions: [Permission.read(Role.user(currentUid)), Permission.delete(Role.user(currentUid))],
    }),
    databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowers,
      documentId: ID.unique(),
      data: { userId: targetUid, followerId: currentUid, uid: currentUid, displayName: currentUser.displayName, photoURL: currentUser.photoURL, level: currentUser.level, followedAt: now },
      permissions: [Permission.read(Role.user(targetUid)), Permission.delete(Role.user(targetUid))],
    }),
  ]);

  // Update follower/following counts in both user profiles
  await Promise.all([
    databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      documentId: currentUid,
      data: {
        following: [...new Set([...currentFollowing, targetUid])],
        followingCount: currentFollowing.length + 1,
        updatedAt: now,
      },
    }),
    databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      documentId: targetUid,
      data: {
        followers: [...new Set([...targetFollowers, currentUid])],
        followersCount: targetFollowers.length + 1,
        updatedAt: now,
      },
    }),
  ]);

  // Send notification(s)
  await createNotification(targetUid, currentUser, 'follow');
  if (isMutual) {
    await createNotification(targetUid, currentUser, 'mutual_follow');
  }

  return { changed: true };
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

  if (followingResult.total === 0) return { changed: false };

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
  const deleteOps: Promise<unknown>[] = [
    databases.deleteDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.userFollowing,
      documentId: followingResult.documents[0].$id,
    }),
  ];
  if (followerResult.total > 0) {
    deleteOps.push(
      databases.deleteDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.userFollowers,
        documentId: followerResult.documents[0].$id,
      }),
    );
  }
  await Promise.all(deleteOps);

  // Update counts
  await Promise.all([
    databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      documentId: currentUid,
      data: { following: currentFollowing, followingCount: Math.max(0, currentFollowing.length), updatedAt: now },
    }),
    databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      documentId: targetUid,
      data: { followers: targetFollowers, followersCount: Math.max(0, targetFollowers.length), updatedAt: now },
    }),
  ]);

  return { changed: true };
}

export async function getRelationshipList(ownerUid: string, type: 'followers' | 'following') {
  const collectionId = type === 'following' ? COLLECTIONS.userFollowing : COLLECTIONS.userFollowers;
  const result = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId,
    queries: [Query.equal('userId', ownerUid), Query.orderDesc('followedAt'), Query.limit(50)],
  });

  return result.documents.map((d) => {
    const raw = d as unknown as Record<string, unknown>;
    return {
      uid: (type === 'following' ? raw.targetId : raw.followerId) as string,
      displayName: (raw.displayName as string) || 'DeutschFlow Learner',
      photoURL: (raw.photoURL as string) || '',
      level: ((raw.level as string) || 'A1') as CEFRLevel,
      followedAt: raw.followedAt,
    };
  });
}

export async function searchUsers(term: string, currentUid: string) {
  const trimmed = term.trim();
  if (!trimmed) return [];

  const lower = trimmed.toLowerCase();
  const resultMap = new Map<string, SocialUserSummary>();

  const [byName, byUsername] = await Promise.allSettled([
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.startsWith('displayName', trimmed), Query.limit(USER_SEARCH_LIMIT)],
    }),
    databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.equal('username', lower), Query.limit(USER_SEARCH_LIMIT)],
    }),
  ]);

  if (byName.status === 'fulfilled') {
    byName.value.documents.forEach((d) => {
      if (d.$id !== currentUid) {
        resultMap.set(d.$id, fromDoc(d as unknown as Record<string, unknown>));
      }
    });
  }
  if (byUsername.status === 'fulfilled') {
    byUsername.value.documents.forEach((d) => {
      if (d.$id !== currentUid) {
        resultMap.set(d.$id, fromDoc(d as unknown as Record<string, unknown>));
      }
    });
  }

  return Array.from(resultMap.values()).slice(0, USER_SEARCH_LIMIT);
}

export async function repairSocialCounts(uid: string, profile: Pick<UserProfile, 'followers' | 'following'>) {
  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: uid,
    data: {
      followersCount: profile.followers?.length ?? 0,
      followingCount: profile.following?.length ?? 0,
      showFollowersList: true,
      showFollowingList: true,
      showStatsPublicly: false,
      allowEmailSearch: false,
    },
  });
}

export async function updateSocialPrivacy(
  uid: string,
  fields: Partial<Pick<UserProfile, 'showFollowersList' | 'showFollowingList' | 'showStatsPublicly' | 'allowEmailSearch' | 'allowFriendsToSeeVocab'>>,
) {
  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: uid,
    data: { ...fields, updatedAt: new Date().toISOString() },
  });
}
