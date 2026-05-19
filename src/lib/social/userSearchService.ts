import { userApi } from '../api/index.js';
import type { UserProfile } from '../../types';
import type { SocialUserSummary } from './socialTypes';
import { profileToSocialSummary } from './followService';

function apiProfileToSocialSummary(p: {
  id: string;
  displayName: string | null;
  username: string | null;
  photoURL: string | null;
  level: string;
  xp: number;
  streak: number;
}): SocialUserSummary {
  return {
    uid:         p.id,
    displayName: p.displayName ?? 'DeutschFlow Learner',
    username:    p.username ?? undefined,
    photoURL:    p.photoURL ?? '',
    level:       (p.level as SocialUserSummary['level']) ?? 'A1',
    xp:          p.xp,
    streak:      p.streak,
  };
}

export async function findUserByUsername(username: string): Promise<SocialUserSummary | null> {
  const clean = username.replace(/^@/, '').trim();
  if (!clean) return null;
  try {
    const results = await userApi.search(clean);
    const match = results.find((u) => u.username?.toLowerCase() === clean.toLowerCase());
    return match ? apiProfileToSocialSummary(match) : null;
  } catch {
    return null;
  }
}

export async function findUserByInviteTarget(target: string): Promise<SocialUserSummary | null> {
  return findUserByUsername(target);
}

export async function searchUsers(term: string, currentUid: string): Promise<SocialUserSummary[]> {
  if (term.trim().length < 2) return [];
  try {
    const results = await userApi.search(term.trim());
    return results
      .filter((u) => u.id !== currentUid)
      .map(apiProfileToSocialSummary);
  } catch {
    return [];
  }
}

export async function getSuggestedUsers(currentProfile: UserProfile): Promise<SocialUserSummary[]> {
  try {
    const results = await userApi.leaderboard();
    const exclude = new Set([currentProfile.id]);
    return results
      .filter((u) => !exclude.has(u.id))
      .slice(0, 12)
      .map(apiProfileToSocialSummary);
  } catch {
    return [];
  }
}
