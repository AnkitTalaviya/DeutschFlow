import type { SocialUserSummary } from './socialTypes';

const DEFAULT_PUBLIC_APP_URL = 'https://deutschflow.app';

function trimTrailingSlash(url: string) {
  return url.replace(/\/+$/, '');
}

export function getPublicAppUrl() {
  const configured =
    import.meta.env.VITE_PUBLIC_APP_URL?.trim() ||
    import.meta.env.VITE_WEB_APP_URL?.trim();

  if (configured && !configured.includes('localhost')) {
    return trimTrailingSlash(configured);
  }

  if (typeof window !== 'undefined' && window.location.origin && !window.location.origin.includes('localhost')) {
    return trimTrailingSlash(window.location.origin);
  }

  return DEFAULT_PUBLIC_APP_URL;
}

export function buildInviteLink(username?: string | null) {
  const clean = username?.trim().toLowerCase();
  return clean ? `${getPublicAppUrl()}/invite/${encodeURIComponent(clean)}` : getPublicAppUrl();
}

export function buildProfileLink(username?: string | null) {
  const clean = username?.trim().toLowerCase();
  return clean ? `${getPublicAppUrl()}/u/${encodeURIComponent(clean)}` : getPublicAppUrl();
}

export function parseInviteTarget(value: string) {
  const raw = value.trim();
  if (!raw) return null;

  try {
    const url = new URL(raw);
    const parts = url.pathname.split('/').filter(Boolean);
    const markerIndex = parts.findIndex((part) => part === 'invite' || part === 'u');
    if (markerIndex >= 0 && parts[markerIndex + 1]) {
      return decodeURIComponent(parts[markerIndex + 1]).toLowerCase();
    }
    return null;
  } catch {
    // Raw QR payloads can be plain usernames or invite codes.
  }

  const cleaned = raw.replace(/^@/, '').toLowerCase();
  return cleaned || null;
}

export function buildShareText(profile: Pick<SocialUserSummary, 'displayName' | 'username' | 'inviteLink'>) {
  const handle = profile.username ? `@${profile.username}` : profile.displayName;
  return `Add me on DeutschFlow AI: ${handle} ${profile.inviteLink ?? buildInviteLink(profile.username)}`;
}

export function buildWhatsAppShareUrl(profile: Pick<SocialUserSummary, 'displayName' | 'username' | 'inviteLink'>) {
  return `https://wa.me/?text=${encodeURIComponent(buildShareText(profile))}`;
}
