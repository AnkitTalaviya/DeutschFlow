export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  milestone: string;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first_word',
    name: 'First 10 Words',
    description: 'Completed the first meaningful set of reviewed vocabulary.',
    milestone: '10 reviewed cards',
  },
  {
    id: 'streak_7',
    name: 'Seven-Day Rhythm',
    description: 'Kept the learning habit alive for a full week.',
    milestone: '7-day streak',
  },
  {
    id: 'cards_100',
    name: 'Review Builder',
    description: 'Built real repetition momentum with consistent SRS practice.',
    milestone: '100 reviewed cards',
  },
  {
    id: 'story_reader',
    name: 'Story Reader',
    description: 'Finished the first saved reading story in German.',
    milestone: '1 completed story',
  },
  {
    id: 'grammar_foundations',
    name: 'Grammar Foundations',
    description: 'Marked the first grammar path topics complete.',
    milestone: '3 grammar topics complete',
  },
  {
    id: 'phrasebook_ready',
    name: 'Phrasebook Ready',
    description: 'Starred useful ready-to-use survival German phrases.',
    milestone: '5 starred phrases',
  },
];
