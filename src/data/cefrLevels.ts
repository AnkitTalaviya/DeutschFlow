import type { CEFRLevel, DailyGoalMinutes } from '../types';

export const CEFR_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const DAILY_GOAL_OPTIONS = [5, 10, 20, 30] as const;

export const CEFR_LEVEL_DETAILS: Record<
  CEFRLevel,
  {
    label: string;
    summary: string;
    learnerFocus: string;
  }
> = {
  A1: {
    label: 'Beginner',
    summary: 'Build survival German for greetings, numbers, shopping, and everyday routines.',
    learnerFocus: 'Foundations, recognition, and confidence in short exchanges.',
  },
  A2: {
    label: 'Elementary',
    summary: 'Handle daily life, housing, travel, and common bureaucracy with more control.',
    learnerFocus: 'Routine communication and simple past/present contrasts.',
  },
  B1: {
    label: 'Intermediate',
    summary: 'Speak about work, plans, opinions, and practical life with growing independence.',
    learnerFocus: 'Connected speech, opinion language, and grammar range.',
  },
  B2: {
    label: 'Upper Intermediate',
    summary: 'Operate more fluently in academic, workplace, and formal real-world settings.',
    learnerFocus: 'Precision, nuance, and longer-form communication.',
  },
  C1: {
    label: 'Advanced',
    summary: 'Express subtle meaning, handle complex texts, and respond naturally under pressure.',
    learnerFocus: 'Style, register, and flexible comprehension.',
  },
  C2: {
    label: 'Mastery',
    summary: 'Refine near-native control across demanding, abstract, and fast-moving German contexts.',
    learnerFocus: 'Polish, idiomatic command, and advanced listening/reading.',
  },
};
