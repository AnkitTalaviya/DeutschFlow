/**
 * Typed API service layer — one function per endpoint.
 * Import from here instead of calling api.get/post directly.
 */
import { api } from './client.js';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  displayName: string | null;
  username: string | null;
  photoURL: string | null;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  dailyXpDate: string | null;
  dailyXpEarned: number;
  dailyGoal: number;
  theme: 'system' | 'light' | 'dark';
  uiLang: 'en' | 'de';
  createdAt: string;
  updatedAt: string;
}

export interface UserStats {
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  todayXp: number;
  creditBalance: number;
  totalPurchased: number;
}

export interface SRSReviewResponse {
  nextReview: string;
  interval: number;
  easeFactor: number;
  repetitionCount: number;
  status: string;
  correctCount: number;
  mistakeCount: number;
  lastReviewedAt: string;
  lastSeenAt: string;
  reviewHistory: unknown[];
  leech: boolean;
  lapseCount: number;
  stability: number;
  difficulty: number;
  mastered: boolean;
  deleted?: boolean;
  card?: SRSCard;
}

export interface SRSCard {
  id: string;
  userId: string;
  word: string;
  translation: string;
  article?: string;
  gender?: string;
  partOfSpeech?: string;
  pronunciation?: string;
  example?: string;
  examples: Array<{ de: string; en: string }>;
  level: string;
  theme: string;
  tags: string[];
  notes: string;
  isStarred: boolean;
  source: string;
  status: string;
  interval: number;
  easeFactor: number;
  nextReview: string;
  repetitionCount: number;
  correctCount: number;
  mistakeCount: number;
  lapseCount: number;
  stability: number;
  leech: boolean;
  reviewHistory: unknown[];
  createdAt: string;
  updatedAt: string;
}

export interface StudySession {
  id: number;
  userId: string;
  sessionType: string;
  theme: string;
  xpEarned: number;
  totalWords: number;
  forgotCount: number;
  masteredCount: number;
  date: string;
  createdAt: string;
}

export interface RecordSessionResult {
  xpAwarded: number;
  newStreak: number;
  dailyXpTotal: number;
  dailyCap: number;
}

export interface Notification {
  id: number;
  userId: string;
  type: string;
  actorId: string | null;
  actorDisplayName: string | null;
  actorPhotoURL: string | null;
  message: string;
  meta: unknown;
  read: boolean;
  createdAt: string;
}

export interface SocialUserSummary {
  uid: string;
  displayName: string | null;
  username: string | null;
  photoURL: string | null;
  level: string | null;
  xp: number | null;
  streak: number | null;
  followedAt: string;
}

export interface FollowCheck {
  following: boolean;
  followsMe: boolean;
}

export interface GameChallenge {
  id: number;
  challengerId: string;
  challengerName: string | null;
  challengerPhotoURL: string | null;
  challengeeId: string;
  gameType: string;
  difficulty: string;
  seed: number;
  challengerScore: number;
  challengeeScore: number | null;
  status: string;
  createdAt: string;
}

// ── User ──────────────────────────────────────────────────────────────────────

export const userApi = {
  me:          () => api.get<UserProfile>('/api/user/me'),
  updateMe:    (data: Partial<UserProfile>) => api.patch<UserProfile>('/api/user/me', data),
  stats:       () => api.get<UserStats>('/api/user/stats'),
  leaderboard: () => api.get<UserProfile[]>('/api/user/leaderboard'),
  search:      (q: string) => api.get<UserProfile[]>(`/api/user/search?q=${encodeURIComponent(q)}`),
};

// ── SRS ───────────────────────────────────────────────────────────────────────

export const srsApi = {
  all:    () => api.get<SRSCard[]>('/api/srs'),
  due:    () => api.get<SRSCard[]>('/api/srs/due'),
  create: (card: Partial<SRSCard>) => api.post<SRSCard>('/api/srs', card),
  bulk:   (cards: Partial<SRSCard>[]) => api.post<{ created: number; items: SRSCard[] }>('/api/srs/bulk', cards),
  update: (id: string, data: Partial<SRSCard>) => api.patch<SRSCard>(`/api/srs/${id}`, data),
  delete: (id: string) => api.delete<{ deleted: boolean }>(`/api/srs/${id}`),
  star:   (id: string, value?: boolean) => api.post<{ isStarred: boolean }>(`/api/srs/${id}/star`, { value }),
  review: (id: string, rating: 'again' | 'hard' | 'good' | 'easy') =>
    api.post<SRSReviewResponse>(`/api/srs/${id}/review`, { rating }),
};

// ── Sessions ──────────────────────────────────────────────────────────────────

export const sessionsApi = {
  record: (payload: {
    sessionType: string;
    theme: string;
    xpEarned: number;
    totalWords?: number;
    forgotCount?: number;
    masteredCount?: number;
    sessionWords?: Array<{ word: string; translation: string }>;
  }) => api.post<RecordSessionResult>('/api/sessions/record', payload),
  list:  (limit?: number) => api.get<StudySession[]>(`/api/sessions?limit=${limit ?? 30}`),
  today: () => api.get<{ sessions: StudySession[]; totalXp: number; date: string }>('/api/sessions/today'),
};

// ── AI ────────────────────────────────────────────────────────────────────────

export const aiApi = {
  generate: (payload: {
    prompt: string;
    systemInstruction?: string;
    model?: string;
    json?: boolean;
    responseSchema?: unknown;
    feature?: string;
  }) => api.post<{ text: string }>('/api/ai/generate', payload),
  creditCosts: () => api.get<Record<string, number>>('/api/ai/credit-costs'),
};

// ── Billing ───────────────────────────────────────────────────────────────────

export const billingApi = {
  packs:    () => api.get<unknown[]>('/api/billing/packs'),
  credits:  () => api.get<{ balance: number; totalPurchased: number }>('/api/billing/credits'),
  checkout: (packId: string, returnUrl: string) =>
    api.post<{ url: string }>('/api/billing/checkout', { packId, returnUrl }),
};

// ── Grammar ───────────────────────────────────────────────────────────────────

export const grammarApi = {
  progress:      () => api.get<unknown[]>('/api/grammar/progress'),
  updateProgress:(data: unknown) => api.post<unknown>('/api/grammar/progress', data),
  recordAttempt: (data: unknown) => api.post<unknown>('/api/grammar/quiz/attempt', data),
  quizHistory:   (topicId: string) => api.get<unknown[]>(`/api/grammar/quiz/history/${topicId}`),
};

// ── Games ─────────────────────────────────────────────────────────────────────

export const gamesApi = {
  pendingChallenges: () => api.get<GameChallenge[]>('/api/games/challenges/pending'),
  sendChallenge:     (data: unknown) => api.post<GameChallenge>('/api/games/challenge', data),
  submitScore:       (data: unknown) => api.post<{ score: number; won?: boolean; tied?: boolean }>('/api/games/score', data),
};

// ── Social ────────────────────────────────────────────────────────────────────

export const socialApi = {
  notifications:   () => api.get<Notification[]>('/api/social/notifications'),
  readAll:         () => api.patch<{ ok: boolean }>('/api/social/notifications/read-all'),
  readOne:         (id: number) => api.patch<{ ok: boolean }>(`/api/social/notifications/${id}/read`),
  followCheck:     (targetId: string) => api.get<FollowCheck>(`/api/social/follows/${targetId}`),
  following:       () => api.get<SocialUserSummary[]>('/api/social/following'),
  followers:       () => api.get<SocialUserSummary[]>('/api/social/followers'),
  follow:          (targetId: string) => api.post<{ following: boolean }>(`/api/social/follow/${targetId}`),
  unfollow:        (targetId: string) => api.delete<{ following: boolean }>(`/api/social/follow/${targetId}`),
};

// ── Content ───────────────────────────────────────────────────────────────────

export const contentApi = {
  versionConfig:      () => api.get<unknown>('/api/content/version-config'),
  chapterProgress:    () => api.get<unknown[]>('/api/content/chapter-progress'),
  updateChapter:      (data: unknown) => api.post<unknown>('/api/content/chapter-progress', data),
  savedStories:       () => api.get<unknown[]>('/api/content/saved-stories'),
  saveStory:          (storyId: string) => api.post<unknown>('/api/content/saved-stories', { storyId }),
  unsaveStory:        (storyId: string) => api.delete<unknown>(`/api/content/saved-stories/${storyId}`),
  phrasebookStars:    () => api.get<unknown[]>('/api/content/phrasebook-stars'),
  starPhrase:         (phraseId: string) => api.post<unknown>(`/api/content/phrasebook-stars/${phraseId}`),
  unstarPhrase:       (phraseId: string) => api.delete<unknown>(`/api/content/phrasebook-stars/${phraseId}`),
};
