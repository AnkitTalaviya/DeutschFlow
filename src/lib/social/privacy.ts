import type { UserProfile } from '../../types';
import type { SocialUserSummary } from './socialTypes';

export function canViewFollowersList(profile?: Partial<UserProfile | SocialUserSummary> | null) {
  return Boolean(profile && (profile.showFollowersList ?? true));
}

export function canViewFollowingList(profile?: Partial<UserProfile | SocialUserSummary> | null) {
  return Boolean(profile && (profile.showFollowingList ?? true));
}

export function canViewStats(profile?: Partial<UserProfile | SocialUserSummary> | null, isSelf = false) {
  return isSelf || (profile?.showStatsPublicly ?? false);
}

export function canViewDailyWords(profile?: Partial<UserProfile | SocialUserSummary> | null, isMutual = false, isSelf = false) {
  return isSelf || (isMutual && (profile?.allowFriendsToSeeVocab ?? true));
}
