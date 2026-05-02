import { AppwriteException } from 'appwrite';

import { COLLECTIONS, DATABASE_ID, databases, Permission, Query, Role } from '../appwrite';
import { buildInviteLink } from './inviteService';

const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;

function stripDiacritics(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
}

export function normalizeSearchText(value?: string | null) {
  return stripDiacritics(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9_@\s.-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeUsername(value: string) {
  return stripDiacritics(value)
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 20);
}

export function validateUsername(username: string) {
  if (!USERNAME_PATTERN.test(username)) {
    return 'Use 3-20 lowercase letters, numbers, or underscores.';
  }
  return null;
}

function randomDigits(length = 4) {
  const max = 10 ** length;
  return Math.floor(Math.random() * max).toString().padStart(length, '0');
}

function buildInviteCode(username: string) {
  const prefix = username.replace(/_/g, '').slice(0, 8).toUpperCase() || 'DFLOW';
  return `${prefix}-${randomDigits(4)}`;
}

function getUsernameBase(displayName?: string | null, email?: string | null) {
  const displayFirst = normalizeUsername((displayName ?? '').split(/\s+/)[0] ?? '');
  if (displayFirst.length >= 3) return displayFirst;

  const emailName = normalizeUsername((email ?? '').split('@')[0] ?? '');
  if (emailName.length >= 3) return emailName;

  return 'learner';
}

export function suggestUsernameFromIdentity(displayName?: string | null, email?: string | null) {
  return getUsernameBase(displayName, email);
}

function createCandidates(displayName?: string | null, email?: string | null) {
  const base = getUsernameBase(displayName, email);
  const candidates = new Set<string>();
  candidates.add(base.slice(0, 20));

  for (let i = 0; i < 8; i += 1) {
    const suffix = i % 2 === 0 ? randomDigits(3) : `_${randomDigits(2)}`;
    candidates.add(`${base.slice(0, 20 - suffix.length)}${suffix}`);
  }

  return Array.from(candidates).filter((candidate) => !validateUsername(candidate));
}

async function usernameExistsInUsers(usernameLower: string) {
  const result = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    queries: [Query.equal('usernameLower', usernameLower), Query.limit(1)],
  });
  return result.total > 0;
}

async function claimUsername(usernameLower: string, uid: string) {
  try {
    await databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.usernameClaims,
      documentId: usernameLower,
      data: {
        userId: uid,
        username: usernameLower,
        createdAt: new Date().toISOString(),
      } as Record<string, unknown>,
      permissions: [Permission.read(Role.users()), Permission.delete(Role.user(uid))],
    });
    return true;
  } catch (error) {
    if (error instanceof AppwriteException && error.code === 409) {
      try {
        const existing = await databases.getDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.usernameClaims,
          documentId: usernameLower,
        });
        return existing.userId === uid;
      } catch {
        return false;
      }
    }

    if (error instanceof AppwriteException && (error.code === 404 || error.code === 401)) {
      return !(await usernameExistsInUsers(usernameLower));
    }

    throw error;
  }
}

async function reserveExistingOrGenerate({
  uid,
  displayName,
  email,
  currentUsername,
}: {
  uid: string;
  displayName?: string | null;
  email?: string | null;
  currentUsername?: string | null;
}) {
  const normalized = currentUsername ? normalizeUsername(currentUsername) : '';
  if (normalized && !validateUsername(normalized) && await claimUsername(normalized, uid)) {
    return normalized;
  }

  if (normalized) {
    const available = await claimUsername(normalized, uid).catch(() => false);
    if (available) return normalized;
  }

  return generateUniqueUsername({ uid, displayName, email });
}

export async function generateUniqueUsername({
  uid,
  displayName,
  email,
}: {
  uid: string;
  displayName?: string | null;
  email?: string | null;
}) {
  for (const candidate of createCandidates(displayName, email)) {
    if (await claimUsername(candidate, uid)) {
      return candidate;
    }
  }

  for (let i = 0; i < 20; i += 1) {
    const candidate = `learner_${randomDigits(6)}`.slice(0, 20);
    if (await claimUsername(candidate, uid)) {
      return candidate;
    }
  }

  throw new Error('Could not reserve a unique username. Please try again.');
}

export async function buildInitialUsernameFields({
  uid,
  displayName,
  email,
}: {
  uid: string;
  displayName?: string | null;
  email?: string | null;
}) {
  const now = new Date().toISOString();

  void uid;
  void email;

  return {
    username: '',
    usernameLower: '',
    searchableName: normalizeSearchText(displayName),
    usernameLocked: false,
    inviteCode: '',
    inviteLink: '',
    createdAt: now,
    updatedAt: now,
  };
}

export async function buildMissingUsernameFields({
  uid,
  displayName,
  email,
  currentUsername,
  inviteCode,
  createdAt,
}: {
  uid: string;
  displayName?: string | null;
  email?: string | null;
  currentUsername?: string | null;
  inviteCode?: string | null;
  createdAt?: string | null;
}) {
  const username = currentUsername
    ? await reserveExistingOrGenerate({ uid, displayName, email, currentUsername })
    : '';
  const now = new Date().toISOString();

  return {
    username,
    usernameLower: username,
    searchableName: normalizeSearchText(displayName || username),
    usernameLocked: false,
    inviteCode: username ? inviteCode || buildInviteCode(username) : '',
    inviteLink: username ? buildInviteLink(username) : '',
    createdAt: createdAt || now,
    updatedAt: now,
  };
}

export async function changeUsernameOnce({
  uid,
  currentUsername,
  nextUsername,
}: {
  uid: string;
  currentUsername?: string | null;
  nextUsername: string;
}) {
  const normalized = normalizeUsername(nextUsername);
  const currentNormalized = normalizeUsername(currentUsername ?? '');
  const validationError = validateUsername(normalized);
  if (validationError) {
    throw new Error(validationError);
  }

  if (normalized !== currentNormalized && !(await claimUsername(normalized, uid))) {
    throw new Error('That username is already taken.');
  }

  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.users,
    documentId: uid,
    data: {
      username: normalized,
      usernameLower: normalized,
      inviteLink: buildInviteLink(normalized),
      inviteCode: buildInviteCode(normalized),
      usernameLocked: true,
      updatedAt: new Date().toISOString(),
    },
  });

  if (currentNormalized && currentNormalized !== normalized) {
    databases.deleteDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.usernameClaims,
      documentId: currentNormalized,
    }).catch(() => {
      // Old claims are best-effort cleanup only. Keeping one is safer than failing a username change.
    });
  }

  return normalized;
}
