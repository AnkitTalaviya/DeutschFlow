import { COLLECTIONS, DATABASE_ID, databases, Query } from '../appwrite';
import type { UserProfile } from '../../types';
import { getFollowRelationshipState } from './followService';
import { normalizeSearchText, normalizeUsername } from './usernameService';
import type { SocialUserSummary } from './socialTypes';
import { profileToSocialSummary } from './followService';

const SEARCH_LIMIT = 12;
const SUGGESTION_LIMIT = 16;

function uniqueByUid(users: SocialUserSummary[], currentUid: string) {
  const map = new Map<string, SocialUserSummary>();
  users.forEach((user) => {
    if (user.uid !== currentUid) map.set(user.uid, user);
  });
  return Array.from(map.values());
}

function mapProfileDocument(document: Record<string, unknown>) {
  return profileToSocialSummary({ id: document.$id as string, ...(document as unknown as Omit<UserProfile, 'id'>) } as UserProfile);
}

function looksLikeEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function findUserByUsername(username: string) {
  const usernameLower = normalizeUsername(username.replace(/^@/, ''));
  if (!usernameLower) return null;

  const result = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    queries: [Query.equal('usernameLower', usernameLower), Query.limit(1)],
  });

  const doc = result.documents[0] as unknown as Record<string, unknown> | undefined;
  return doc ? mapProfileDocument(doc) : null;
}

export async function findUserByInviteTarget(target: string) {
  const clean = target.trim();
  if (!clean) return null;

  if (/^[A-Z0-9_]{3,12}-\d{4}$/i.test(clean)) {
    const result = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.equal('inviteCode', clean.toUpperCase()), Query.limit(1)],
    });
    const doc = result.documents[0] as unknown as Record<string, unknown> | undefined;
    return doc ? mapProfileDocument(doc) : null;
  }

  return findUserByUsername(clean);
}

export async function searchUsers(term: string, currentUid: string): Promise<SocialUserSummary[]> {
  const trimmed = term.trim();
  if (!trimmed) return [];

  const normalizedName = normalizeSearchText(trimmed);
  const normalizedUsername = normalizeUsername(trimmed.replace(/^@/, ''));
  const searches: Promise<unknown>[] = [];

  if (normalizedUsername.length >= 2) {
    searches.push(databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.startsWith('usernameLower', normalizedUsername), Query.limit(SEARCH_LIMIT)],
    }));
  }

  if (normalizedName.length >= 2) {
    searches.push(databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.search('searchableName', normalizedName), Query.limit(SEARCH_LIMIT)],
    }));
  }

  if (looksLikeEmail(trimmed)) {
    searches.push(databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.equal('email', trimmed.toLowerCase()), Query.equal('allowEmailSearch', true), Query.limit(1)],
    }));
  }

  if (/^[A-Z0-9_]{3,12}-\d{4}$/i.test(trimmed)) {
    searches.push(databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      queries: [Query.equal('inviteCode', trimmed.toUpperCase()), Query.limit(1)],
    }));
  }

  const settled = await Promise.allSettled(searches);
  const users = settled.flatMap((result) => {
    if (result.status !== 'fulfilled') return [];
    const listResult = result.value as { documents?: unknown[] };
    return (listResult.documents ?? []).map((doc) => mapProfileDocument(doc as Record<string, unknown>));
  });

  return uniqueByUid(users, currentUid).slice(0, SEARCH_LIMIT);
}

async function listSuggestedBatch(queries: string[]) {
  const result = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    queries: [...queries, Query.limit(SUGGESTION_LIMIT)],
  });

  return result.documents.map((doc) => mapProfileDocument(doc as unknown as Record<string, unknown>));
}

export async function getSuggestedUsers(currentProfile: UserProfile): Promise<SocialUserSummary[]> {
  const exclude = new Set([currentProfile.id, ...(currentProfile.following ?? [])]);
  const batches: SocialUserSummary[][] = [];

  const settled = await Promise.allSettled([
    listSuggestedBatch([Query.equal('level', currentProfile.level), Query.orderDesc('lastActive')]),
    currentProfile.university ? listSuggestedBatch([Query.equal('university', currentProfile.university), Query.orderDesc('lastActive')]) : Promise.resolve([]),
    currentProfile.city ? listSuggestedBatch([Query.equal('city', currentProfile.city), Query.orderDesc('lastActive')]) : Promise.resolve([]),
    listSuggestedBatch([Query.orderDesc('lastActive')]),
    listSuggestedBatch([Query.orderDesc('xp')]),
  ]);

  settled.forEach((result) => {
    if (result.status === 'fulfilled') batches.push(result.value);
  });

  const mutualCandidates = new Set<string>();
  await Promise.allSettled(
    (currentProfile.following ?? []).slice(0, 10).map(async (uid) => {
      const friend = await databases.getDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.users,
        documentId: uid,
      });
      const following = Array.isArray(friend.following) ? friend.following.filter((value): value is string => typeof value === 'string') : [];
      following.forEach((candidate) => mutualCandidates.add(candidate));
    }),
  );

  const mutualDocs = await Promise.allSettled(
    Array.from(mutualCandidates)
      .filter((uid) => !exclude.has(uid))
      .slice(0, 8)
      .map((uid) =>
        databases.getDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.users,
          documentId: uid,
        }),
      ),
  );
  batches.unshift(mutualDocs.flatMap((result) => result.status === 'fulfilled' ? [mapProfileDocument(result.value as unknown as Record<string, unknown>)] : []));

  const ranked = uniqueByUid(batches.flat(), currentProfile.id).filter((candidate) => !exclude.has(candidate.uid));

  const withRelationships = await Promise.all(ranked.slice(0, SUGGESTION_LIMIT).map(async (candidate) => {
    try {
      const relationship = await getFollowRelationshipState(currentProfile.id, candidate.uid);
      if (relationship.isFollowing) return null;
    } catch {
      // Suggestions still work if relationship check is temporarily unavailable.
    }
    return candidate;
  }));

  return withRelationships.filter((candidate): candidate is SocialUserSummary => Boolean(candidate)).slice(0, 12);
}
