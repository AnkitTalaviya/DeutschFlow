// XP event table, daily caps, and attention-score multipliers.
// Central source of truth for all XP configuration.

// ── Event XP table ────────────────────────────────────────────────────────────

export const XP_EVENTS = {
  // Flashcards (per-card, per-rating)
  flashcard_easy:    8,
  flashcard_good:   10,
  flashcard_hard:    6,
  flashcard_again:   2,   // kept trying counts
  flashcard_mastered:15,  // bonus when card reaches mastered state

  // Grammar
  grammar_section_read:    8,   // requires meaningful reading time
  grammar_quiz_excellent: 30,   // score ≥ 85 %
  grammar_quiz_good:      18,   // score ≥ 65 %
  grammar_quiz_poor:       8,   // score < 65 % (effort counts)

  // Stories
  story_completed:   20,
  story_partial:      8,   // left mid-read (> 50 % scroll depth)

  // Pronunciation (per attempt)
  pronunciation_success:  5,
  pronunciation_fail:     2,   // still practiced

  // Listening
  listening_completed:   12,

  // Writing
  writing_submitted:     25,

  // Phrasebook
  phrasebook_interaction: 3,

  // Focus time (passive, time-based — awarded every 5 active minutes)
  focus_time_bonus:      10,

  // Games (intentionally low — fun, not a farming source)
  game_completed:  5,   // finished any game
  game_good_score: 10,  // score ≥ 150
  game_great_score:15,  // score ≥ 300
} as const;

export type XpEventType = keyof typeof XP_EVENTS;

// Human-readable labels shown in toasts
export const XP_EVENT_LABELS: Record<XpEventType, string> = {
  flashcard_easy:          'Flashcard Review',
  flashcard_good:          'Flashcard Review',
  flashcard_hard:          'Flashcard Review',
  flashcard_again:         'Kept Trying',
  flashcard_mastered:      'Card Mastered!',
  grammar_section_read:    'Grammar Read',
  grammar_quiz_excellent:  'Excellent Quiz!',
  grammar_quiz_good:       'Good Quiz',
  grammar_quiz_poor:       'Quiz Attempted',
  story_completed:         'Story Completed',
  story_partial:           'Story Progress',
  pronunciation_success:   'Pronunciation',
  pronunciation_fail:      'Pronunciation Practice',
  listening_completed:     'Listening Practice',
  writing_submitted:       'Writing Practice',
  phrasebook_interaction:  'Phrasebook',
  focus_time_bonus:        'Focused Learning',
  game_completed:          'Game Played',
  game_good_score:         'Good Game!',
  game_great_score:        'Great Game!',
};

// ── Daily XP caps ─────────────────────────────────────────────────────────────

export const DAILY_XP_CAP_FREE    = 500;
export const DAILY_XP_CAP_PREMIUM = 1200;

// ── Attention score → XP multiplier ──────────────────────────────────────────

export function getXpMultiplier(attentionScore: number): number {
  if (attentionScore >= 0.8) return 1.2;   // focused learner bonus
  if (attentionScore >= 0.5) return 1.0;   // normal
  if (attentionScore >= 0.2) return 0.5;   // distracted
  return 0.1;                              // bot-like, near-zero
}

// ── Daily cap management (localStorage) ──────────────────────────────────────

function dailyCapKey(): string {
  return `df:daily_xp:${new Date().toISOString().slice(0, 10)}`;
}

export function getTodayXpEarned(): number {
  if (typeof localStorage === 'undefined') return 0;
  return parseInt(localStorage.getItem(dailyCapKey()) ?? '0', 10);
}

export function getRemainingDailyXp(isPremium: boolean): number {
  const cap = isPremium ? DAILY_XP_CAP_PREMIUM : DAILY_XP_CAP_FREE;
  return Math.max(0, cap - getTodayXpEarned());
}

export function consumeDailyXp(amount: number): void {
  if (typeof localStorage === 'undefined') return;
  const key = dailyCapKey();
  const current = parseInt(localStorage.getItem(key) ?? '0', 10);
  localStorage.setItem(key, String(current + amount));
}

export function hasReachedDailyCap(isPremium: boolean): boolean {
  return getRemainingDailyXp(isPremium) <= 0;
}

// Compute quiz XP from a 0-100 score
export function quizXpForScore(score: number): XpEventType {
  if (score >= 85) return 'grammar_quiz_excellent';
  if (score >= 65) return 'grammar_quiz_good';
  return 'grammar_quiz_poor';
}
