import { socialApi } from '../api/index.js';
import type { UserProfile } from '../../types';
import type { SocialUserSummary } from './socialTypes';

export function profileToSocialSummary(profile: UserProfile): SocialUserSummary {
  const followers = profile.followers ?? [];
  const following = profile.following ?? [];
  return {
    uid:               profile.id,
    displayName:       profile.displayName || 'DeutschFlow Learner',
    username:          profile.username,
    usernameLower:     profile.usernameLower,
    inviteLink:        profile.inviteLink,
    inviteCode:        profile.inviteCode,
    photoURL:          profile.photoURL || '',
    level:             profile.level || 'A1',
    xp:                profile.xp ?? 0,
    streak:            profile.streak ?? 0,
    todayWords:        profile.todayWords ?? [],
    completedGrammarTopics: profile.completedGrammarTopics ?? [],
    followersCount:    profile.followersCount ?? followers.length,
    followingCount:    profile.followingCount ?? following.length,
    followers,
    following,
    lastActive:        profile.lastActive,
  };
}

export async function followUser(_currentUid: string, targetUid: string) {
  await socialApi.follow(targetUid);
  return { changed: true };
}

export async function unfollowUser(_currentUid: string, targetUid: string) {
  await socialApi.unfollow(targetUid);
  return { changed: true };
}

export async function getFollowRelationshipState(_currentUid: string, targetUid: string) {
  try {
    const result = await socialApi.followCheck(targetUid);
    return { isFollowing: result.following, followsMe: result.followsMe };
  } catch {
    return { isFollowing: false, followsMe: false };
  }
}

export async function getRelationshipList(ownerUid: string, type: 'followers' | 'following'): Promise<SocialUserSummary[]> {
  const rows = type === 'following'
    ? await socialApi.userFollowing(ownerUid)
    : await socialApi.userFollowers(ownerUid);

  return rows.map((r) => ({
    uid:           r.uid,
    displayName:   r.displayName ?? 'DeutschFlow Learner',
    username:      r.username ?? undefined,
    photoURL:      r.photoURL ?? '',
    level:         (r.level as SocialUserSummary['level']) ?? 'A1',
    xp:            r.xp ?? 0,
    streak:        r.streak ?? 0,
    followedAt:    r.followedAt,
  }));
}
