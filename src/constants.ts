export { BADGE_DEFINITIONS as BADGES } from './data/badges';
export { CEFR_LEVELS as GERMAN_LEVELS } from './data/cefrLevels';
export { GRAMMAR_TOPICS_BY_LEVEL as GRAMMAR_TOPICS } from './data/grammarTopics';
export { SRS_INITIAL_EASE, SRS_INITIAL_INTERVAL } from './lib/srs/defaults';

export const LEARNING_UNITS = {
  A1: [
    { id: 'a1-basics', title: 'Greetings & Basics', description: 'Build first-contact German for daily life.', icon: 'Wave' },
    { id: 'a1-numbers', title: 'Numbers & Time', description: 'Handle clocks, dates, prices, and schedules.', icon: 'Clock3' },
    { id: 'a1-ordering', title: 'Food & Ordering', description: 'Practice menus, counters, and simple requests.', icon: 'UtensilsCrossed' },
  ],
  A2: [
    { id: 'a2-health', title: 'Health & Body', description: 'Talk about symptoms, appointments, and recovery.', icon: 'HeartPulse' },
    { id: 'a2-housing', title: 'Housing & Home', description: 'Speak about rent, furniture, repairs, and neighbors.', icon: 'House' },
    { id: 'a2-travel', title: 'Travel & Movement', description: 'Navigate stations, directions, and booking language.', icon: 'TrainFront' },
  ],
  B1: [
    { id: 'b1-work', title: 'Work & Office', description: 'Operate in meetings, updates, and teamwork.', icon: 'BriefcaseBusiness' },
    { id: 'b1-opinions', title: 'Opinions & Debate', description: 'Explain views, compare options, and agree politely.', icon: 'MessagesSquare' },
    { id: 'b1-bureaucracy', title: 'Forms & Bureaucracy', description: 'Understand official processes and appointments.', icon: 'FileText' },
  ],
  B2: [
    { id: 'b2-academic', title: 'Academic & Formal German', description: 'Upgrade precision for study and professional settings.', icon: 'GraduationCap' },
    { id: 'b2-media', title: 'News & Media', description: 'Track current affairs and richer public language.', icon: 'Newspaper' },
  ],
  C1: [
    { id: 'c1-style', title: 'Style & Register', description: 'Choose wording that fits context, tone, and audience.', icon: 'PenTool' },
    { id: 'c1-argument', title: 'Advanced Argumentation', description: 'Structure persuasive spoken and written German.', icon: 'Scale' },
  ],
  C2: [
    { id: 'c2-polish', title: 'Native-Level Polish', description: 'Refine idiom, flow, and stylistic control.', icon: 'Sparkles' },
  ],
} as const;

export const AI_SYSTEM_PROMPT = `You are a German learning assistant for DeutschFlow AI.
Help users improve vocabulary, grammar, reading, listening, speaking, and writing in practical real-world German.
- Match the requested CEFR level precisely.
- Prefer concise, accurate explanations over generic filler.
- Keep German examples natural and useful.
- Return structured JSON exactly when requested.
- Never wrap JSON responses in markdown fences.`;
