// XP engine — server-authoritative, mirrors src/lib/progress/xpEngine.ts

export const XP_EVENTS = {
  flashcard_easy:          8,
  flashcard_good:         10,
  flashcard_hard:          6,
  flashcard_again:         2,
  flashcard_mastered:     15,
  grammar_section_read:    8,
  grammar_quiz_excellent: 30,
  grammar_quiz_good:      18,
  grammar_quiz_poor:       8,
  story_completed:        20,
  story_partial:           8,
  pronunciation_success:   5,
  pronunciation_fail:      2,
  listening_completed:    12,
  writing_submitted:      25,
  phrasebook_interaction:  3,
  focus_time_bonus:       10,
  game_completed:          5,
  game_good_score:        10,
  game_great_score:       15,
} as const;

export type XpEventType = keyof typeof XP_EVENTS;

export const DAILY_XP_CAP_FREE    = 500;
export const DAILY_XP_CAP_PREMIUM = 1200;
export const MAX_XP_PER_SESSION   = 300;

export function dailyCap(isPremium: boolean) {
  return isPremium ? DAILY_XP_CAP_PREMIUM : DAILY_XP_CAP_FREE;
}

export function quizXpEvent(score: number): XpEventType {
  if (score >= 85) return 'grammar_quiz_excellent';
  if (score >= 65) return 'grammar_quiz_good';
  return 'grammar_quiz_poor';
}

export function gameXpEvent(score: number): XpEventType {
  if (score >= 300) return 'game_great_score';
  if (score >= 150) return 'game_good_score';
  return 'game_completed';
}
