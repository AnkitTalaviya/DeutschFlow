// ─────────────────────────────────────────────────────────────────────────────
// Achievements — Backend Source of Truth
//
// HOW TO ADD A NEW ACHIEVEMENT:
//   Add a new object below with a unique id, name, description, and milestone.
//   The frontend reads these and awards them based on user progress.
// ─────────────────────────────────────────────────────────────────────────────

import type { Achievement } from '../types.js';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_word',
    name: 'First 10 Words',
    description: 'Completed the first meaningful set of reviewed vocabulary.',
    milestone: '10 reviewed cards',
    xpReward: 50,
  },
  {
    id: 'streak_7',
    name: 'Seven-Day Rhythm',
    description: 'Kept the learning habit alive for a full week.',
    milestone: '7-day streak',
    xpReward: 100,
  },
  {
    id: 'cards_100',
    name: 'Review Builder',
    description: 'Built real repetition momentum with consistent SRS practice.',
    milestone: '100 reviewed cards',
    xpReward: 150,
  },
  {
    id: 'story_reader',
    name: 'Story Reader',
    description: 'Finished the first saved reading story in German.',
    milestone: '1 completed story',
    xpReward: 75,
  },
  {
    id: 'grammar_foundations',
    name: 'Grammar Foundations',
    description: 'Marked the first grammar path topics complete.',
    milestone: '3 grammar topics complete',
    xpReward: 100,
  },
  {
    id: 'phrasebook_ready',
    name: 'Phrasebook Ready',
    description: 'Starred useful ready-to-use survival German phrases.',
    milestone: '5 starred phrases',
    xpReward: 50,
  },
];
