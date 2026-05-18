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
  completedGrammarTopics?: string[];
  followersCount?: number;
  followingCount?: number;
  followers?: string[];
  following?: string[];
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

export type SocialNotificationType = 'follow' | 'mutual_follow' | 'game_challenge' | 'game_challenge_result' | 'game_reaction';

export interface SocialNotification {
  id: string;
  type: SocialNotificationType;
  actorUid: string;
  actorDisplayName: string;
  actorPhotoURL: string;
  message: string;
  read: boolean;
  meta?: string; // JSON-encoded metadata (challengeId for game notifications)
  createdAt?: unknown;
}

export interface GameChallengeDoc {
  id: string;
  challengerId: string;
  challengerName: string;
  challengerPhotoURL: string;
  challengeeId: string;
  gameType: string;
  difficulty: string;
  seed: number;
  challengerScore: number;
  challengeeScore?: number;
  status: 'pending' | 'completed';
  createdAt: string;
}
