import type { CEFRLevel } from '../../types';

export interface SocialUserSummary {
  uid: string;
  displayName: string;
  username?: string;
  usernameLower?: string;
  inviteLink?: string;
  inviteCode?: string;
  photoURL: string;
  level: CEFRLevel;
  xp?: number;
  streak?: number;
  todayWords?: Array<{ word: string; translation: string }>;
  followersCount?: number;
  followingCount?: number;
  followers?: string[];
  following?: string[];
  showFollowersList?: boolean;
  showFollowingList?: boolean;
  showStatsPublicly?: boolean;
  allowFriendsToSeeVocab?: boolean;
  allowEmailSearch?: boolean;
  university?: string;
  city?: string;
  lastActive?: unknown;
  followedAt?: unknown;
}

export interface FollowState {
  isSelf: boolean;
  isFollowing: boolean;
  followsMe: boolean;
  isMutual: boolean;
}

export type FollowButtonLabel = 'Follow' | 'Follow Back' | 'Following' | 'Friends';

export type SocialListType = 'followers' | 'following';

export type SocialNotificationType = 'follow' | 'mutual_follow';

export interface SocialNotification {
  id: string;
  type: SocialNotificationType;
  actorUid: string;
  actorDisplayName: string;
  actorPhotoURL: string;
  message: string;
  read: boolean;
  createdAt?: unknown;
}
