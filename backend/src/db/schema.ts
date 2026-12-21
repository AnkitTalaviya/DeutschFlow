import {
  boolean,
  index,
  integer,
  json,
  pgEnum,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/pg-core';
import type { StoredPart } from '../lib/tutor/types.js';

// ── better-auth required tables ───────────────────────────────────────────────

export const user = pgTable('user', {
  id:            text('id').primaryKey(),
  name:          text('name').notNull(),
  email:         text('email').notNull().unique(),
  emailVerified: boolean('email_verified').notNull().default(false),
  image:         text('image'),
  createdAt:     timestamp('created_at').notNull().defaultNow(),
  updatedAt:     timestamp('updated_at').notNull().defaultNow(),
});

export const session = pgTable('session', {
  id:             text('id').primaryKey(),
  expiresAt:      timestamp('expires_at').notNull(),
  token:          text('token').notNull().unique(),
  createdAt:      timestamp('created_at').notNull().defaultNow(),
  updatedAt:      timestamp('updated_at').notNull().defaultNow(),
  ipAddress:      text('ip_address'),
  userAgent:      text('user_agent'),
  userId:         text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
}, (t) => [
  // The device list and "sign out everywhere else" both filter on user_id, and
  // the FK alone does not index it — without this they sequential-scan every
  // session on the platform.
  index('session_user_idx').on(t.userId),
]);

export const account = pgTable('account', {
  id:                   text('id').primaryKey(),
  accountId:            text('account_id').notNull(),
  providerId:           text('provider_id').notNull(),
  userId:               text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  accessToken:          text('access_token'),
  refreshToken:         text('refresh_token'),
  idToken:              text('id_token'),
  accessTokenExpiresAt: timestamp('access_token_expires_at'),
  refreshTokenExpiresAt:timestamp('refresh_token_expires_at'),
  scope:                text('scope'),
  password:             text('password'),
  createdAt:            timestamp('created_at').notNull().defaultNow(),
  updatedAt:            timestamp('updated_at').notNull().defaultNow(),
});

export const verification = pgTable('verification', {
  id:         text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value:      text('value').notNull(),
  expiresAt:  timestamp('expires_at').notNull(),
  createdAt:  timestamp('created_at').defaultNow(),
  updatedAt:  timestamp('updated_at').defaultNow(),
});

// ── User profile (app-specific data, 1:1 with user) ──────────────────────────

export const cefrLevelEnum = pgEnum('cefr_level', ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
export const themeEnum     = pgEnum('theme', ['system', 'light', 'dark']);
export const langEnum      = pgEnum('ui_lang', ['en', 'de']);

export const profile = pgTable('profile', {
  id:            text('id').primaryKey().references(() => user.id, { onDelete: 'cascade' }),
  displayName:   text('display_name'),
  username:      varchar('username', { length: 32 }).unique(),
  photoURL:      text('photo_url'),
  level:         cefrLevelEnum('level').notNull().default('A1'),
  xp:            integer('xp').notNull().default(0),
  streak:        integer('streak').notNull().default(0),
  lastStudyDate: text('last_study_date'),            // YYYY-MM-DD
  lastActive:    timestamp('last_active'),
  dailyXpDate:   text('daily_xp_date'),              // YYYY-MM-DD (server-side cap)
  dailyXpEarned: integer('daily_xp_earned').notNull().default(0),
  dailyGoal:     integer('daily_goal').notNull().default(20),
  todayWords:    json('today_words').$type<Array<{ word: string; translation: string }>>().default([]),
  theme:              themeEnum('theme').notNull().default('system'),
  uiLang:             langEnum('ui_lang').notNull().default('en'),
  showOnLeaderboard:  boolean('show_on_leaderboard').notNull().default(true),
  onboardingCompleted: boolean('onboarding_completed').notNull().default(false),
  tosAcceptedAt:      timestamp('tos_accepted_at'),
  tosVersion:         text('tos_version'),
  createdAt:          timestamp('created_at').notNull().defaultNow(),
  updatedAt:          timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  index('profile_username_idx').on(t.username),
]);

// ── SRS (Spaced Repetition) ───────────────────────────────────────────────────

export const srsStatusEnum = pgEnum('srs_status', [
  'new', 'learning', 'review', 'mastered', 'learn_again', 'leech', 'suspended',
]);

export const srsItem = pgTable('srs_item', {
  id:              text('id').primaryKey(),   // uuid
  userId:          text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  word:            text('word').notNull(),
  normalizedWord:  text('normalized_word'),
  translation:     text('translation').notNull().default(''),
  article:         varchar('article', { length: 4 }),
  gender:          text('gender'),
  partOfSpeech:    text('part_of_speech'),
  pronunciation:   text('pronunciation'),
  plural:          text('plural'),
  forms:           json('forms').$type<{ present?: string; preterite?: string; perfect?: string }>(),
  example:         text('example'),
  examples:        json('examples').$type<Array<{ de: string; en: string }>>().default([]),
  level:           text('level').default('A1'),
  theme:           text('theme').default(''),
  tags:            json('tags').$type<string[]>().default([]),
  notes:           text('notes').default(''),
  isStarred:       boolean('is_starred').notNull().default(false),
  source:          text('source').default('manual'),  // 'manual' | 'ai' | 'system'
  staticId:        text('static_id').default(''),
  // SM-2 scheduling
  status:          srsStatusEnum('status').notNull().default('new'),
  interval:        integer('interval').notNull().default(1),          // days
  easeFactor:      real('ease_factor').notNull().default(2.5),
  nextReview:      timestamp('next_review').notNull().defaultNow(),
  repetitionCount: integer('repetition_count').notNull().default(0),
  correctCount:    integer('correct_count').notNull().default(0),
  mistakeCount:    integer('mistake_count').notNull().default(0),
  lapseCount:      integer('lapse_count').notNull().default(0),
  stability:       real('stability').notNull().default(0),
  difficulty:      real('difficulty').notNull().default(5.0),
  leech:           boolean('leech').notNull().default(false),
  lastReviewedAt:  timestamp('last_reviewed_at'),
  lastSeenAt:      timestamp('last_seen_at'),
  reviewHistory:   json('review_history').$type<Array<{
    reviewedAt: string; rating: string; quality: number;
    intervalAfter: number; stabilityAfter: number;
  }>>().default([]),
  createdAt:       timestamp('created_at').notNull().defaultNow(),
  updatedAt:       timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  index('srs_user_idx').on(t.userId),
  index('srs_next_review_idx').on(t.userId, t.nextReview),
  index('srs_word_user_idx').on(t.userId, t.normalizedWord),
]);

// ── Study sessions ────────────────────────────────────────────────────────────

export const sessionTypeEnum = pgEnum('session_type', [
  'flashcard', 'grammar_quiz', 'grammar_read', 'story', 'game', 'pronunciation', 'vocab', 'conversation',
]);

export const studySession = pgTable('study_session', {
  id:            serial('id').primaryKey(),
  userId:        text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  sessionType:   sessionTypeEnum('session_type').notNull().default('flashcard'),
  theme:         text('theme').notNull().default(''),
  xpEarned:      integer('xp_earned').notNull().default(0),
  totalWords:    integer('total_words').notNull().default(0),
  forgotCount:   integer('forgot_count').notNull().default(0),
  masteredCount: integer('mastered_count').notNull().default(0),
  date:          text('date').notNull(),    // YYYY-MM-DD (UTC)
  createdAt:     timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('study_session_user_idx').on(t.userId),
  index('study_session_date_idx').on(t.userId, t.date),
]);

// ── Grammar progress ──────────────────────────────────────────────────────────

export const grammarProgress = pgTable('grammar_progress', {
  id:                serial('id').primaryKey(),
  userId:            text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  topicId:           text('topic_id').notNull(),
  completed:         boolean('completed').notNull().default(false),
  completionPercent: integer('completion_percent').notNull().default(0),
  quizBestScore:     integer('quiz_best_score').notNull().default(0),
  quizAttempts:      integer('quiz_attempts').notNull().default(0),
  lastAttemptAt:     timestamp('last_attempt_at'),
  createdAt:         timestamp('created_at').notNull().defaultNow(),
  updatedAt:         timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  uniqueIndex('grammar_progress_user_topic_idx').on(t.userId, t.topicId),
]);

/**
 * Decayed per-concept error memory — "what does this learner keep getting wrong?"
 *
 * grammarProgress already records a BEST quiz score, which never falls: score 90% once
 * and the app believes you know Dativ forever. And nothing joined per-item mistakes up
 * to a concept, so failing "mit dem/den" across twenty different vocabulary cards
 * produced twenty unrelated facts and no insight.
 *
 * This is additive and separate on purpose. grammarProgress means "have you completed
 * the lesson"; this means "are you still getting it wrong, lately". Overwriting the
 * former with the latter would destroy completion history the app already shows.
 *
 * Keyed on `concept` — a small stable taxonomy (see lib/topic-mastery.ts) rather than
 * one of the 230 content topic ids or the free text a model invents for conceptTag.
 * Both of those map INTO this; neither is stable enough to be a key.
 */
export const topicMastery = pgTable('topic_mastery', {
  id:           serial('id').primaryKey(),
  userId:       text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  concept:      text('concept').notNull(),
  /** Time-decayed. Frequency and recency in one number — see HALF_LIFE_DAYS. */
  errorScore:   real('error_score').notNull().default(0),
  successScore: real('success_score').notNull().default(0),
  /** Lifetime totals, never decayed — for showing a learner their real history. */
  errorCount:   integer('error_count').notNull().default(0),
  successCount: integer('success_count').notNull().default(0),
  /** Most recent concrete topic seen for this concept, so "practice next" can open a lesson. */
  lastTopicId:  text('last_topic_id'),
  lastErrorAt:  timestamp('last_error_at'),
  /** When the scores were last decayed. Decay is applied lazily on write, never by a cron. */
  decayedAt:    timestamp('decayed_at').notNull().defaultNow(),
  updatedAt:    timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  uniqueIndex('topic_mastery_user_concept_idx').on(t.userId, t.concept),
]);

export const grammarQuizAttempt = pgTable('grammar_quiz_attempt', {
  id:              serial('id').primaryKey(),
  userId:          text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  topicId:         text('topic_id').notNull(),
  score:           integer('score').notNull(),   // 0-100
  correctCount:    integer('correct_count').notNull(),
  totalQuestions:  integer('total_questions').notNull(),
  durationSeconds: integer('duration_seconds').notNull().default(0),
  answers:         json('answers').default([]),
  createdAt:       timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('quiz_attempt_user_idx').on(t.userId),
  index('quiz_attempt_topic_idx').on(t.userId, t.topicId),
]);

// ── Learning chapter progress ─────────────────────────────────────────────────

export const chapterProgress = pgTable('chapter_progress', {
  id:                serial('id').primaryKey(),
  userId:            text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  chapterId:         text('chapter_id').notNull(),
  status:            text('status').notNull().default('not_started'), // 'not_started' | 'in_progress' | 'completed'
  completionPercent: integer('completion_percent').notNull().default(0),
  quizBestScore:     integer('quiz_best_score').notNull().default(0),
  updatedAt:         timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  uniqueIndex('chapter_progress_user_chapter_idx').on(t.userId, t.chapterId),
]);

// ── Credits & billing ─────────────────────────────────────────────────────────

export const credits = pgTable('credits', {
  id:             serial('id').primaryKey(),
  userId:         text('user_id').notNull().unique().references(() => user.id, { onDelete: 'cascade' }),
  balance:        integer('balance').notNull().default(0),
  totalPurchased: integer('total_purchased').notNull().default(0),
  updatedAt:      timestamp('updated_at').notNull().defaultNow(),
});

export const transactionStatusEnum = pgEnum('transaction_status', ['pending', 'completed', 'failed']);

export const transaction = pgTable('transaction', {
  id:                     serial('id').primaryKey(),
  userId:                 text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  packId:                 text('pack_id').notNull(),
  creditAmount:           integer('credit_amount').notNull(),
  amountCents:            integer('amount_cents').notNull(),
  currency:               varchar('currency', { length: 3 }).notNull().default('EUR'),
  provider:               text('provider').notNull().default('stripe'),
  stripeSessionId:        text('stripe_session_id'),
  stripePaymentIntentId:  text('stripe_payment_intent_id'),
  status:                 transactionStatusEnum('status').notNull().default('pending'),
  createdAt:              timestamp('created_at').notNull().defaultNow(),
  completedAt:            timestamp('completed_at'),
  // Refund tracking
  refundedAt:             timestamp('refunded_at'),
  refundStripeId:         text('refund_stripe_id'),
  creditsConsumedAtRefund: integer('credits_consumed_at_refund'),
}, (t) => [
  index('transaction_user_idx').on(t.userId),
  index('transaction_stripe_idx').on(t.stripeSessionId),
]);

export const subscriptionStatusEnum = pgEnum('subscription_status', [
  'active', 'canceled', 'past_due', 'trialing', 'inactive',
]);

export const subscription = pgTable('subscription', {
  id:                   serial('id').primaryKey(),
  userId:               text('user_id').notNull().unique().references(() => user.id, { onDelete: 'cascade' }),
  planId:               text('plan_id').notNull().default('free'),
  status:               subscriptionStatusEnum('status').notNull().default('inactive'),
  stripeCustomerId:     text('stripe_customer_id'),
  stripeSubscriptionId: text('stripe_subscription_id'),
  currentPeriodStart:   timestamp('current_period_start'),
  currentPeriodEnd:     timestamp('current_period_end'),
  cancelAtPeriodEnd:    boolean('cancel_at_period_end').notNull().default(false),
  trialEnd:             timestamp('trial_end'),
  createdAt:            timestamp('created_at').notNull().defaultNow(),
  updatedAt:            timestamp('updated_at').notNull().defaultNow(),
});

// ── Social ────────────────────────────────────────────────────────────────────

export const userFollowing = pgTable('user_following', {
  id:          serial('id').primaryKey(),
  followerId:  text('follower_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  followingId: text('following_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  createdAt:   timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  uniqueIndex('following_unique_idx').on(t.followerId, t.followingId),
  index('following_follower_idx').on(t.followerId),
  index('following_following_idx').on(t.followingId),
]);

export const notificationTypeEnum = pgEnum('notification_type', [
  'follow', 'game_challenge', 'game_challenge_result', 'game_reaction', 'system',
]);

export const notification = pgTable('notification', {
  id:               serial('id').primaryKey(),
  userId:           text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  type:             notificationTypeEnum('type').notNull(),
  actorId:          text('actor_id').references(() => user.id, { onDelete: 'set null' }),
  actorDisplayName: text('actor_display_name'),
  actorPhotoURL:    text('actor_photo_url'),
  message:          text('message').notNull(),
  meta:             json('meta'),
  read:             boolean('read').notNull().default(false),
  createdAt:        timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('notification_user_idx').on(t.userId),
  index('notification_unread_idx').on(t.userId, t.read),
]);

// ── Game challenges ───────────────────────────────────────────────────────────

export const challengeStatusEnum = pgEnum('challenge_status', ['pending', 'completed', 'expired']);

export const gameChallenge = pgTable('game_challenge', {
  id:               serial('id').primaryKey(),
  challengerId:     text('challenger_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  // Null until someone claims it. A challenge shared as a link has no
  // addressee when it is created — that is the point of sharing a link — so
  // this widened from NOT NULL. Direct friend challenges still set it up front.
  challengeeId:     text('challengee_id').references(() => user.id, { onDelete: 'cascade' }),
  gameType:         text('game_type').notNull(),
  difficulty:       text('difficulty').notNull().default('medium'),
  seed:             integer('seed').notNull(),
  challengerScore:  integer('challenger_score').notNull(),
  challengeeScore:  integer('challengee_score'),
  status:           challengeStatusEnum('status').notNull().default('pending'),
  // The public token in a shared link. Unguessable rather than sequential: an
  // id would let anyone walk other people's challenges by counting.
  shareCode:        text('share_code').unique(),
  // Live racing. Both sides write their own question count as they go and read
  // the other's, which is what makes an opponent's score move during a round
  // without a socket.
  challengerProgress: integer('challenger_progress').notNull().default(0),
  challengeeProgress: integer('challengee_progress').notNull().default(0),
  liveStartedAt:      timestamp('live_started_at'),
  createdAt:        timestamp('created_at').notNull().defaultNow(),
  completedAt:      timestamp('completed_at'),
}, (t) => [
  index('challenge_challengee_idx').on(t.challengeeId, t.status),
  index('challenge_challenger_idx').on(t.challengerId),
  index('challenge_share_code_idx').on(t.shareCode),
]);

// ── Content (saved stories, phrasebook, etc.) ─────────────────────────────────

export const savedStory = pgTable('saved_story', {
  id:        serial('id').primaryKey(),
  userId:    text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  storyId:   text('story_id').notNull(),
  savedAt:   timestamp('saved_at').notNull().defaultNow(),
}, (t) => [
  uniqueIndex('saved_story_unique_idx').on(t.userId, t.storyId),
]);

export const phrasebookStar = pgTable('phrasebook_star', {
  id:         serial('id').primaryKey(),
  userId:     text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  phraseId:   text('phrase_id').notNull(),
  starredAt:  timestamp('starred_at').notNull().defaultNow(),
}, (t) => [
  uniqueIndex('phrasebook_star_unique_idx').on(t.userId, t.phraseId),
]);

// ── App config (version control, announcements) ───────────────────────────────

export const appConfig = pgTable('app_config', {
  key:       text('key').primaryKey(),
  value:     json('value').notNull(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ── Daily tips (AI-generated or manually added) ───────────────────────────────

export const dailyTip = pgTable('daily_tip', {
  id:          serial('id').primaryKey(),
  userId:      text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  date:        text('date').notNull(),          // YYYY-MM-DD
  level:       cefrLevelEnum('level').notNull().default('A1'),
  category:    text('category').notNull(),
  title:       text('title').notNull(),
  tip:         text('tip').notNull(),
  examples:    json('examples').$type<Array<{ german: string; english: string }>>().default([]),
  memoryTrick: text('memory_trick'),
  proTip:      text('pro_tip'),
  helpful:     boolean('helpful'),              // null = not rated
  saved:       boolean('saved').notNull().default(false),
  createdAt:   timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('daily_tip_user_idx').on(t.userId),
  index('daily_tip_date_idx').on(t.userId, t.date),
  index('daily_tip_saved_idx').on(t.userId, t.saved),
]);

// ── User API keys (encrypted storage for BYOK) ───────────────────────────────
// Stores the user's own Gemini API key, AES-256-GCM encrypted at rest.
// The platform key never appears here — it lives in DEEPSEEK_API_KEY env var only.

export const userApiKey = pgTable('user_api_key', {
  id:           serial('id').primaryKey(),
  userId:       text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  provider:     text('provider').notNull().default('gemini'),
  encryptedKey: text('encrypted_key').notNull(),    // iv:authTag:ciphertext (hex)
  keyPreview:   text('key_preview').notNull(),       // "AIzaSyD***a64" — safe to display
  isActive:     boolean('is_active').notNull().default(true),
  lastUsedAt:   timestamp('last_used_at'),
  createdAt:    timestamp('created_at').notNull().defaultNow(),
  updatedAt:    timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  uniqueIndex('user_api_key_user_provider_idx').on(t.userId, t.provider),
]);

// ── AI usage log (per-call audit trail) ──────────────────────────────────────

export const aiUsageLog = pgTable('ai_usage_log', {
  id:              serial('id').primaryKey(),
  userId:          text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  provider:        text('provider').notNull(),   // 'user_key' | 'platform_key'
  feature:         text('feature').notNull(),
  model:           text('model').notNull(),
  creditsDeducted: integer('credits_deducted').notNull().default(0),
  success:         boolean('success').notNull(),
  errorCode:       text('error_code'),
  durationMs:      integer('duration_ms').notNull().default(0),
  // ── Cost observability (additive; every column nullable) ────────────────────
  // Nullable on purpose: NULL means "the provider did not report this", which is a
  // different fact from zero. Rows written before this migration keep NULL rather
  // than claiming a free call, and estimateCostMicroUsd() refuses to price them.
  inputTokens:       integer('input_tokens'),
  outputTokens:      integer('output_tokens'),
  /** Portion of inputTokens served from the provider's prefix cache. */
  cachedInputTokens: integer('cached_input_tokens'),
  /**
   * Cost to the APPLICATION in micro-USD (1e-6), derived from published list prices
   * at peak rates — an upper bound, never an amount actually billed. BYOK rows are 0
   * because the learner's own key paid. The name says `estimated` so no report can
   * present it as invoiced spend.
   */
  estimatedCostMicroUsd: integer('estimated_cost_micro_usd'),
  createdAt:       timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('ai_usage_user_idx').on(t.userId),
  index('ai_usage_created_idx').on(t.userId, t.createdAt),
  // Per-feature spend reports scan by feature over a date range; without this they
  // are a full table scan on a table that grows with every AI call.
  index('ai_usage_feature_idx').on(t.feature, t.createdAt),
]);

// ── User streak (authoritative streak tracking, 1:1 with user) ───────────────

export const userStreak = pgTable('user_streak', {
  userId:          text('user_id').primaryKey().references(() => user.id, { onDelete: 'cascade' }),
  currentStreak:   integer('current_streak').notNull().default(0),
  longestStreak:   integer('longest_streak').notNull().default(0),
  lastStudyDate:   text('last_study_date'),    // YYYY-MM-DD UTC
  streakStartDate: text('streak_start_date'),  // YYYY-MM-DD UTC — first day of current streak
  updatedAt:       timestamp('updated_at').notNull().defaultNow(),
});

// ── Voice conversations (Phase 4 Sprechen) ───────────────────────────────────

export type CorrectionNote = {
  hasError: boolean;
  original: string;
  corrected: string;
  type: 'grammar' | 'vocabulary' | 'register';
  targetLemma: string;
  conceptTag: string;
} | null;

// Generated (custom) scenarios — durable store so review worker + history
// can always resolve what the user was practising, even after Redis TTL.
export const generatedScenario = pgTable('generated_scenario', {
  id:             text('id').primaryKey(),
  userId:         text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  characterId:    text('character_id').notNull(),
  title:          text('title').notNull(),
  description:    text('description').notNull(),
  scenarioPrompt: text('scenario_prompt').notNull(),
  createdAt:      timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  index('gen_scenario_user_idx').on(t.userId),
]);

export const conversationSession = pgTable('conversation_session', {
  id:                  text('id').primaryKey(),   // UUID
  userId:              text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  characterId:         text('character_id').notNull(),  // 'lena' | 'max' | 'sophie'
  scenarioId:          text('scenario_id').notNull(),
  generatedScenarioId: text('generated_scenario_id').references(() => generatedScenario.id),
  status:              text('status').notNull().default('active'), // 'active' | 'completed'
  creditsDeducted:     integer('credits_deducted').notNull().default(0),
  turnCount:           integer('turn_count').notNull().default(0),
  startedAt:           timestamp('started_at').notNull().defaultNow(),
  endedAt:             timestamp('ended_at'),
}, (t) => [
  index('conv_session_user_idx').on(t.userId),
  index('conv_session_status_idx').on(t.userId, t.status),
]);

export const conversationTurn = pgTable('conversation_turn', {
  id:             text('id').primaryKey(),    // UUID
  sessionId:      text('session_id').notNull().references(() => conversationSession.id, { onDelete: 'cascade' }),
  role:           text('role').notNull(),     // 'user' | 'character'
  text:           text('text').notNull(),
  correctionNote: json('correction_note').$type<CorrectionNote>().default(null),
  createdAt:      timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('conv_turn_session_idx').on(t.sessionId, t.createdAt),
]);

// ── AI tutor (text chat, LangChain agent) ────────────────────────────────────
// Kept apart from conversation_session on purpose: a Sprechen session is a role-play
// with a character, a scenario and a turn limit, and none of those exist here.

export const tutorThread = pgTable('tutor_thread', {
  id:        text('id').primaryKey(),   // UUID
  userId:    text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  title:     text('title').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (t) => [
  index('tutor_thread_user_idx').on(t.userId, t.updatedAt),
]);

export const tutorMessage = pgTable('tutor_message', {
  id:        text('id').primaryKey(),   // UUID
  threadId:  text('thread_id').notNull().references(() => tutorThread.id, { onDelete: 'cascade' }),
  role:      text('role').notNull(),    // 'user' | 'assistant'
  text:      text('text').notNull(),
  /**
   * Lessons, exercises and flashcards shown with the message. Exercises carry their
   * answer here, so rows must pass through toPublicPart() before leaving the server.
   */
  parts:     json('parts').$type<StoredPart[]>().notNull().default([]),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('tutor_message_thread_idx').on(t.threadId, t.createdAt),
]);

// ── Audit log (server-side XP/action trail) ───────────────────────────────────

export const auditLog = pgTable('audit_log', {
  id:         serial('id').primaryKey(),
  userId:     text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  action:     text('action').notNull(),  // 'xp_award' | 'srs_review' | 'quiz_submit' | 'game_score'
  xpAwarded:  integer('xp_awarded').notNull().default(0),
  meta:       json('meta'),
  createdAt:  timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('audit_log_user_idx').on(t.userId),
  index('audit_log_action_idx').on(t.action),
]);

// ── Mobile OAuth bridge tokens — DEPRECATED, no longer read or written ───────
// These handed a better-auth session from the system browser (where Google
// OAuth completed) into the native WebView. The app is a website now: sign-in
// is an ordinary same-origin redirect, and the route that used this table is
// gone. The table stays because dropping one is a destructive migration and
// this project only does additive ones — retire it deliberately, not as a side
// effect. Rows were single-use and expired after ~2 minutes, so whatever is
// left in here is already dead.

export const mobileBridgeToken = pgTable('mobile_bridge_token', {
  token:        text('token').primaryKey(),
  sessionToken: text('session_token').notNull(),
  expiresAt:    timestamp('expires_at').notNull(),
  createdAt:    timestamp('created_at').notNull().defaultNow(),
}, (t) => [
  index('mobile_bridge_token_expires_idx').on(t.expiresAt),
]);
