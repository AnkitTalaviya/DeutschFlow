import { userApi } from '../api/index';

const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;

function stripDiacritics(value: string) {
  return value.normalize('NFKD').replace(/[̀-ͯ]/g, '');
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

export async function changeUsernameOnce({
  uid: _uid,
  currentUsername,
  nextUsername,
}: {
  uid: string;
  currentUsername?: string | null;
  nextUsername: string;
}) {
  const normalized = normalizeUsername(nextUsername);
  const validationError = validateUsername(normalized);
  if (validationError) {
    throw new Error(validationError);
  }

  if (normalized === normalizeUsername(currentUsername ?? '')) {
    return normalized;
  }

  try {
    await userApi.updateMe({ username: normalized } as Parameters<typeof userApi.updateMe>[0]);
  } catch (err: unknown) {
    const msg = (err as { message?: string })?.message ?? '';
    if (msg.includes('already taken') || msg.includes('409')) {
      throw new Error('That username is already taken.');
    }
    throw err;
  }

  return normalized;
}
