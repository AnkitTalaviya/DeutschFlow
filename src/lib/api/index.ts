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
  showOnLeaderboard: boolean;
  onboardingCompleted: boolean;
  tosAcceptedAt: string | null;
  tosVersion: string | null;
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
  plural?: string;
  forms?: { present?: string; preterite?: string; perfect?: string } | null;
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

export interface PublicUserProfile extends UserProfile {
  followersCount: number;
  followingCount: number;
  completedGrammarTopics: string[];
  todayWords: Array<{ word: string; translation: string }>;
}

export const userApi = {
  me:          () => api.get<UserProfile>('/api/user/me'),
  updateMe:    (data: Partial<UserProfile>) => api.patch<UserProfile>('/api/user/me', data),
  deleteMe:    () => api.delete<{ deleted: boolean }>('/api/user/me'),
  getById:     (id: string) => api.get<PublicUserProfile>(`/api/user/${encodeURIComponent(id)}`),
  stats:       () => api.get<UserStats>('/api/user/stats'),
  leaderboard: () => api.get<UserProfile[]>('/api/user/leaderboard'),
  search:      (q: string) => api.get<UserProfile[]>(`/api/user/search?q=${encodeURIComponent(q)}`),
  acceptTos:   (version: string) => api.post<{ ok: boolean; tosAcceptedAt: string; tosVersion: string }>('/api/user/accept-tos', { version }),
  sessions:    () => api.get<UserSession[]>('/api/user/sessions'),
  revokeOtherSessions: () => api.delete<{ revokedCount: number }>('/api/user/sessions/others'),
};

/** One signed-in browser. The session token is never sent to the client. */
export interface UserSession {
  id:        string;
  createdAt: string;
  expiresAt: string;
  ipAddress: string | null;
  userAgent: string | null;
  isCurrent: boolean;
}

// ── SRS ───────────────────────────────────────────────────────────────────────

export const srsApi = {
  // Load the WHOLE deck. GET /api/srs is paginated (max 500/page), so walk the
  // pages until a short one — otherwise a large library (1000s of cards) would
  // silently truncate at the 200-card default and skew all due/new counts.
  all:    async () => {
    const pageSize = 500;
    const out: SRSCard[] = [];
    for (let offset = 0; ; offset += pageSize) {
      const page = await api.get<SRSCard[]>(`/api/srs?limit=${pageSize}&offset=${offset}`);
      out.push(...page);
      if (page.length < pageSize) break;
    }
    return out;
  },
  due:    () => api.get<SRSCard[]>('/api/srs/due'),
  create: (card: Partial<SRSCard>) => api.post<SRSCard>('/api/srs', card),
  bulk:   (cards: Partial<SRSCard>[]) => api.post<{ created: number; items: SRSCard[] }>('/api/srs/bulk', cards),
  reset:  (scope: 'due' | 'starred' | 'learn_again') =>
    api.post<{ reset: number; scope: 'due' | 'starred' | 'learn_again' }>('/api/srs/reset', { scope }),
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
    /** The learner's calendar day (yyyy-mm-dd), so days mean their calendar. */
    localDate?: string;
    sessionWords?: Array<{ word: string; translation: string }>;
  }) => api.post<RecordSessionResult>('/api/sessions/record', payload),
  list:  (limit?: number, since?: string) => api.get<StudySession[]>(
    `/api/sessions?limit=${limit ?? 30}${since ? `&since=${since}` : ''}`,
  ),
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
  }) => api.post<{ text: string; provider?: string }>('/api/ai/generate', payload),
  creditCosts: () => api.get<Record<string, number>>('/api/ai/credit-costs'),
};

// ── API Keys (user-owned Gemini key management) ───────────────────────────────

export interface ApiKeyStatus {
  hasKey:     boolean;
  provider?:  string;
  keyPreview: string | null;
  isActive?:  boolean;
  lastUsedAt: string | null;
  createdAt?: string;
}

export const apiKeysApi = {
  status:   () => api.get<ApiKeyStatus>('/api/user/api-keys'),
  save:     (key: string) =>
    api.put<{ ok: boolean; keyPreview: string }>('/api/user/api-keys', { key }),
  validate: (key: string) =>
    api.post<{ valid: boolean; reason?: string }>('/api/user/api-keys/validate', { key }),
  remove:   () => api.delete<{ ok: boolean }>('/api/user/api-keys'),
};

// ── Billing ───────────────────────────────────────────────────────────────────

export interface RefundFirstPurchase {
  id: number;
  packId: string;
  creditAmount: number;
  amountCents: number;
  currency: string;
  completedAt: string;
  expiresAt: string;
  consumed: number;
  threshold: number;
  alreadyRefunded: boolean;
}

export type RefundIneligibleReason =
  | 'no_purchases'
  | 'already_refunded'
  | 'multiple_purchases'
  | 'expired'
  | 'too_many_credits_used'
  | 'manual_only';

export interface RefundStatusResponse {
  eligible: boolean;
  reason: RefundIneligibleReason | null;
  firstPurchase: RefundFirstPurchase | null;
}

export const billingApi = {
  packs:          () => api.get<unknown[]>('/api/billing/packs'),
  credits:        () => api.get<{ balance: number; totalPurchased: number }>('/api/billing/credits'),
  checkout:       (packId: string, returnUrl: string) =>
    api.post<{ url: string }>('/api/billing/checkout', { packId, returnUrl }),
  verifyCheckout: (sessionId: string) =>
    api.post<{ credited: boolean; balance: number }>('/api/billing/verify-checkout', { sessionId }),
  refundStatus:   () => api.get<RefundStatusResponse>('/api/billing/refund-status'),
  requestRefund:  () => api.post<{ ok: boolean; refundStripeId: string; amountCents: number; currency: string }>('/api/billing/refund', {}),
};

// ── Grammar ───────────────────────────────────────────────────────────────────

/** One grammar concept the learner keeps getting wrong, ranked by decayed error memory. */
export interface PracticeConcept {
  concept:      string;
  priority:     number;
  weakness:     number;
  errorCount:   number;
  successCount: number;
  /** Concrete topic to open, when one has been seen for this concept. */
  topicId:      string | null;
  lastErrorAt:  string | null;
}

export const grammarApi = {
  progress:      () => api.get<unknown[]>('/api/grammar/progress'),
  updateProgress:(data: unknown) => api.post<unknown>('/api/grammar/progress', data),
  recordAttempt: (data: unknown) => api.post<unknown>('/api/grammar/quiz/attempt', data),
  quizHistory:   (topicId: string) => api.get<unknown[]>(`/api/grammar/quiz/history/${topicId}`),
  practiceNext:  (limit = 4) =>
    api.get<{ concepts: PracticeConcept[] }>(`/api/grammar/practice-next?limit=${limit}`),
};

// ── Games ─────────────────────────────────────────────────────────────────────

export interface SharedChallenge {
  id: number;
  gameType: string;
  difficulty: string;
  seed: number;
  challengerScore: number;
  challengerName: string;
  status: string;
}

export interface LiveState {
  status: string;
  myProgress: number;
  opponentProgress: number;
  opponentScore: number | null;
  opponentJoined: boolean;
}

export const gamesApi = {
  pendingChallenges: () => api.get<GameChallenge[]>('/api/games/challenges/pending'),
  sendChallenge:     (data: unknown) => api.post<GameChallenge>('/api/games/challenge', data),
  submitScore:       (data: unknown) => api.post<{ score: number; won?: boolean; tied?: boolean }>('/api/games/score', data),
  /** A challenge addressed to nobody — playable by whoever opens the link. */
  openChallenge:     (data: unknown) => api.post<{ id: number; shareCode: string }>('/api/games/challenge/open', data),
  /** Unauthenticated on purpose: a link has to work without an account. */
  byCode:            (code: string) => api.get<SharedChallenge>(`/api/games/code/${encodeURIComponent(code)}`),
  reportProgress:    (id: number, progress: number) =>
    api.patch<{ ok: boolean; progress: number }>(`/api/games/challenge/${id}/progress`, { progress }),
  liveState:         (id: number) => api.get<LiveState>(`/api/games/challenge/${id}/live`),
};

// ── Social ────────────────────────────────────────────────────────────────────

export const socialApi = {
  notifications:   () => api.get<Notification[]>('/api/social/notifications'),
  readAll:         () => api.patch<{ ok: boolean }>('/api/social/notifications/read-all'),
  readOne:         (id: number) => api.patch<{ ok: boolean }>(`/api/social/notifications/${id}/read`),
  followCheck:     (targetId: string) => api.get<FollowCheck>(`/api/social/follows/${targetId}`),
  following:       () => api.get<SocialUserSummary[]>('/api/social/following'),
  followers:       () => api.get<SocialUserSummary[]>('/api/social/followers'),
  userFollowing:   (userId: string) => api.get<SocialUserSummary[]>(`/api/social/${encodeURIComponent(userId)}/following`),
  userFollowers:   (userId: string) => api.get<SocialUserSummary[]>(`/api/social/${encodeURIComponent(userId)}/followers`),
  follow:          (targetId: string) => api.post<{ following: boolean }>(`/api/social/follow/${targetId}`),
  unfollow:        (targetId: string) => api.delete<{ following: boolean }>(`/api/social/follow/${targetId}`),
};

// ── Content (user data) ────────────────────────────────────────────────────────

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

// ── Learning Content (static, served from backend TypeScript files) ────────────

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface BackendGrammarTopic {
  id: string;
  level: CEFRLevel;
  category: string;
  title: string;
  shortDescription: string;
  whyItMatters: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedMinutes: number;
  prerequisites?: string[];
  lesson: Record<string, unknown>;
  practice: Record<string, unknown>;
  reviewCards?: { front: string; back: string }[];
  relatedTopics?: string[];
  tags?: string[];
}

export interface BackendFlashcard {
  id: string;
  level: CEFRLevel;
  theme: string;
  word: string;
  translation: string;
  article?: string;
  gender?: string;
  plural?: string;
  forms?: { present?: string; preterite?: string; perfect?: string } | null;
  partOfSpeech: string;
  pronunciation?: string;
  examples: { de: string; en: string }[];
  tags: string[];
  source: 'static';
}

export interface BackendPhrasebookPhrase {
  id: string;
  german: string;
  english: string;
  level: CEFRLevel;
  pronunciation?: string;
  tags?: string[];
}

export interface BackendPhrasebookScenario {
  id: string;
  label: string;
  description: string;
  phrases: BackendPhrasebookPhrase[];
}

export interface BackendLearningChapter {
  id: string;
  level: CEFRLevel;
  order: number;
  title: string;
  subtitle: string;
  realLifeGoal: string;
  estimatedMinutes: number;
  difficulty: 'easy' | 'medium' | 'hard';
  outcomes: string[];
  grammarTopicIds: string[];
  vocabThemes: string[];
  activities: unknown[];
  completionRules: Record<string, unknown>;
}

export interface BackendAchievement {
  id: string;
  name: string;
  description: string;
  milestone: string;
  icon?: string;
  xpReward?: number;
}

export const learningContentApi = {
  grammar:         (level?: CEFRLevel) =>
    api.get<BackendGrammarTopic[]>(`/api/content/grammar${level ? `?level=${level}` : ''}`),
  grammarTopic:    (id: string) =>
    api.get<BackendGrammarTopic>(`/api/content/grammar/${encodeURIComponent(id)}`),
  flashcards:      (level?: CEFRLevel, theme?: string) => {
    const params = new URLSearchParams();
    if (level) params.set('level', level);
    if (theme) params.set('theme', theme);
    const qs = params.toString();
    return api.get<BackendFlashcard[]>(`/api/content/flashcards${qs ? `?${qs}` : ''}`);
  },
  flashcardThemes: (level?: CEFRLevel) =>
    api.get<string[]>(`/api/content/flashcard-themes${level ? `?level=${level}` : ''}`),
  phrasebook:      () =>
    api.get<BackendPhrasebookScenario[]>('/api/content/phrasebook'),
  learn:           (level?: CEFRLevel) =>
    api.get<BackendLearningChapter[]>(`/api/content/learn${level ? `?level=${level}` : ''}`),
  learnChapter:    (id: string) =>
    api.get<BackendLearningChapter>(`/api/content/learn/${encodeURIComponent(id)}`),
  achievements:    () =>
    api.get<BackendAchievement[]>('/api/content/achievements'),
};

// ── Conversations (Phase 4 Sprechen) ──────────────────────────────────────────

export interface ConversationStartResult {
  sessionId:       string;
  creditsDeducted: number;
  maxTurns:        number;
  windowSize:      number;
}

export interface CorrectionNote {
  hasError:    boolean;
  original:    string;
  corrected:   string;
  type:        'grammar' | 'vocabulary' | 'register';
  targetLemma: string;
  conceptTag:  string;
}

export interface ConversationTurnResult {
  reply:      string;
  correction: CorrectionNote;
  turnCount:  number;
  maxTurns:   number;
}

export interface ConversationEndResult {
  xpAwarded:         number;
  sessionId:         string;
  mistakeCount:      number;
  vocabSavedToReview: number;
  alreadyEnded?:     boolean;
}

export interface ConversationTurnRow {
  id:             string;
  sessionId:      string;
  role:           'user' | 'character';
  text:           string;
  correctionNote: CorrectionNote | null;
  createdAt:      string;
}

export interface GenerateScenarioResult {
  generatedScenarioId: string;
  title:               string;
  description:         string;
}

export const conversationApi = {
  generate: (characterId: string, situation: string) =>
    api.post<GenerateScenarioResult>('/api/conversations/generate-scenario', { characterId, situation }),

  start: (characterId: string, scenarioId?: string, generatedScenarioId?: string) =>
    api.post<ConversationStartResult>('/api/conversations/start', {
      characterId,
      ...(generatedScenarioId ? { generatedScenarioId } : { scenarioId }),
    }),

  turn: (sessionId: string, userText: string) =>
    api.post<ConversationTurnResult>('/api/conversations/turn', { sessionId, userText }),

  end: (sessionId: string, durationSeconds: number) =>
    api.post<ConversationEndResult>('/api/conversations/end', { sessionId, durationSeconds }),

  turns: (sessionId: string) =>
    api.get<{ turns: ConversationTurnRow[] }>(`/api/conversations/${encodeURIComponent(sessionId)}/turns`),
};

// ── Daily Tips ────────────────────────────────────────────────────────────────

export interface BackendDailyTip {
  id: number;
  userId: string;
  date: string;
  level: CEFRLevel;
  category: string;
  title: string;
  tip: string;
  examples: Array<{ german: string; english: string }>;
  memoryTrick: string | null;
  proTip: string | null;
  helpful: boolean | null;
  saved: boolean;
  createdAt: string;
}

export const tipsApi = {
  today:   () => api.get<BackendDailyTip | null>('/api/tips/today'),
  history: (savedOnly?: boolean) =>
    api.get<BackendDailyTip[]>(`/api/tips/history${savedOnly ? '?saved=true' : ''}`),
  create:  (data: {
    date: string;
    level: CEFRLevel;
    category: string;
    title: string;
    tip: string;
    examples?: Array<{ german: string; english: string }>;
    memoryTrick?: string;
    proTip?: string;
  }) => api.post<BackendDailyTip>('/api/tips', data),
  update:  (id: number, data: { helpful?: boolean | null; saved?: boolean }) =>
    api.patch<BackendDailyTip>(`/api/tips/${id}`, data),
  delete:  (id: number) => api.delete<{ deleted: boolean }>(`/api/tips/${id}`),
};
