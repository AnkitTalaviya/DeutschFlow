export type ThemeCategory = 'letters' | 'core' | 'life' | 'work' | 'specialized';

export interface ThemeOption {
  id: string;
  label: string;
  description: string;
  category: ThemeCategory;
  /** True when a bundled, ready-to-study static deck exists (no AI needed). */
  curated?: boolean;
}

export interface ThemeCategoryMeta {
  id: ThemeCategory;
  label: string;
  /** lucide icon key, resolved in the picker component. */
  icon: 'letters' | 'core' | 'life' | 'work' | 'specialized';
  order: number;
}

// Display order + labels for the grouped theme picker.
export const THEME_CATEGORIES: ThemeCategoryMeta[] = [
  { id: 'letters',     label: 'A–Z Word Lists',    icon: 'letters',     order: 0 },
  { id: 'core',        label: 'Core & Grammar',    icon: 'core',        order: 1 },
  { id: 'life',        label: 'Everyday Life',      icon: 'life',        order: 2 },
  { id: 'work',        label: 'Work & Career',      icon: 'work',        order: 3 },
  { id: 'specialized', label: 'Advanced & Society', icon: 'specialized', order: 4 },
];

export const FLASHCARD_THEMES: ThemeOption[] = [
  // ── Core & grammar ──
  { id: 'all-verbs', label: 'All Verbs', description: 'High-frequency action verbs for speech and writing.', category: 'core' },
  { id: 'all-adjectives', label: 'All Adjectives', description: 'Descriptive language for people, places, and opinions.', category: 'core' },
  { id: 'common-nouns', label: 'Common Nouns', description: 'Essential everyday objects, places, and concepts.', category: 'core' },
  { id: 'daily-conversation', label: 'Daily Conversation', description: 'Natural filler phrases and everyday interaction.', category: 'core' },
  { id: 'weather', label: 'Weather', description: 'Forecasts, seasons, climate, and planning around weather.', category: 'core' },
  { id: 'family', label: 'Family', description: 'Relationships, routines, and family life conversations.', category: 'core' },
  { id: 'numbers-time', label: 'Numbers & Time', description: 'Dates, schedules, quantities, and time expressions.', category: 'core' },
  { id: 'idiomatic-expressions', label: 'Idiomatic Expressions', description: 'Common German idioms for natural, fluent speech (B2).', category: 'core', curated: true },
  { id: 'separable-verbs', label: 'Separable Verbs', description: 'Complex separable-prefix verbs for work and academia (B2).', category: 'core', curated: true },
  { id: 'rhetoric-argumentation', label: 'Rhetoric & Argumentation', description: 'Opinions, arguments, agreement, and structuring ideas (B2).', category: 'core', curated: true },
  { id: 'formal-informal-address', label: 'Formal & Informal Address', description: 'Register, salutations, polite requests, and etiquette (B2).', category: 'core', curated: true },

  // ── Everyday life ──
  { id: 'bakery', label: 'Bakery', description: 'Bread, pastries, ordering, and small talk at the counter.', category: 'life' },
  { id: 'supermarket', label: 'Supermarket', description: 'Shopping phrases, food items, and checkout language.', category: 'life' },
  { id: 'shopping', label: 'Shopping', description: 'Returns, sizes, colors, and basic customer service language.', category: 'life' },
  { id: 'restaurant', label: 'Restaurant & Café', description: 'Ordering, paying, booking, and dietary requests.', category: 'life' },
  { id: 'doctor', label: 'Doctor Appointment', description: 'Symptoms, appointments, treatment, and recovery.', category: 'life' },
  { id: 'hospital', label: 'Hospital', description: 'Medical vocabulary for appointments, symptoms, and emergencies.', category: 'life' },
  { id: 'housing', label: 'Housing / Apartment', description: 'Renting, repairs, neighbors, and moving in or out.', category: 'life' },
  { id: 'wie-wir-wohnen', label: 'Wie wir wohnen', description: 'How we live: moving, tenancy, Hausordnung, the building, WG life, rooms, furniture & utilities (A1–B2).', category: 'life', curated: true },
  { id: 'travel', label: 'Travel & Train Station', description: 'Routes, platforms, tickets, and travel problems.', category: 'life' },
  { id: 'university', label: 'University', description: 'Campus communication, enrollment, classes, and office hours.', category: 'life' },
  { id: 'emotions-psychology', label: 'Emotions & Psychology', description: 'Moods, feelings, mental states, and mental health (B2).', category: 'life', curated: true },
  { id: 'health-medicine', label: 'Health & Medicine', description: 'Illness, treatment, healthcare, and public health (B2).', category: 'life', curated: true },
  { id: 'culture-arts-entertainment', label: 'Culture, Arts & Entertainment', description: 'Theatre, film, music, literature, and media (B2).', category: 'life', curated: true },
  { id: 'social-media-internet', label: 'Social Media & Internet', description: 'Platforms, digital behaviour, and online media (B2).', category: 'life', curated: true },
  { id: 'consumer-culture-advertising', label: 'Consumer Culture & Advertising', description: 'Shopping, marketing, brands, and consumer behaviour (B2).', category: 'life', curated: true },
  { id: 'infrastructure-urban-life', label: 'Infrastructure & Urban Life', description: 'Cities, housing, transport, and urban planning (B2).', category: 'life', curated: true },

  // ── Work & career ──
  { id: 'work', label: 'Work', description: 'Meetings, teamwork, deadlines, and office language.', category: 'work' },
  { id: 'job-interview', label: 'Job Interview', description: 'Applications, strengths, experience, and salary talk.', category: 'work' },
  { id: 'it', label: 'IT & Software', description: 'Development, product work, bugs, deployments, and systems.', category: 'work' },
  { id: 'workplace-business', label: 'Workplace & Business', description: 'Contracts, roles, pay, corporate structures, and workplace dynamics (B2).', category: 'work', curated: true },
  { id: 'professional-communication', label: 'Professional Communication', description: 'Meetings, emails, coordination, and workplace language (B2).', category: 'work', curated: true },

  // ── Advanced & society ──
  { id: 'visa', label: 'Ausländerbehörde / Visa', description: 'Documents, forms, appointments, and immigration language.', category: 'specialized' },
  { id: 'bureaucracy', label: 'German Bureaucracy', description: 'Forms, appointments, rules, and formal office language.', category: 'specialized' },
  { id: 'cybersecurity', label: 'Cybersecurity Basics', description: 'Threats, access, incidents, and security habits.', category: 'specialized' },
  { id: 'academic-higher-education', label: 'Academic & Higher Education', description: 'University life, research, enrolment, and formal academic language (B2).', category: 'specialized', curated: true },
  { id: 'law-justice', label: 'Law & Justice', description: 'Courts, trials, crimes, verdicts, and rights (B2).', category: 'specialized', curated: true },
  { id: 'government-politics', label: 'Government & Politics', description: 'Institutions, elections, laws, and political discourse (B2).', category: 'specialized', curated: true },
  { id: 'politics-international-relations', label: 'Politics & International Relations', description: 'Institutions, diplomacy, treaties, and world affairs (B2).', category: 'specialized', curated: true },
  { id: 'science-technology', label: 'Science & Technology', description: 'Research, data, devices, AI, and innovation (B2).', category: 'specialized', curated: true },
  { id: 'economics-finance', label: 'Economics & Finance', description: 'Markets, money, banking, and financial decisions (B2).', category: 'specialized', curated: true },
  { id: 'ethics-society', label: 'Ethics & Society', description: 'Morals, justice, values, and social issues (B2).', category: 'specialized', curated: true },
  { id: 'global-issues-sustainability', label: 'Global Issues & Sustainability', description: 'Climate, environment, and global challenges (B2).', category: 'specialized', curated: true },

  // ── A–Z word lists (DTZ Wortliste) ──
  { id: 'german-words-a', label: 'German Words: A', description: 'All A-words from the DTZ list, with verb tenses & plurals (A2–B1).', category: 'letters', curated: true },
  { id: 'german-words-b', label: 'German Words: B', description: 'All B-words from the DTZ list, with verb tenses & plurals (A2–B1).', category: 'letters', curated: true },
  { id: 'german-words-c', label: 'German Words: C', description: 'All C-words from the DTZ list (mostly loanwords), with plurals (A2–B1).', category: 'letters', curated: true },
  { id: 'german-words-d', label: 'German Words: D', description: 'D-words from the DTZ list plus common everyday D-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-e', label: 'German Words: E', description: 'E-words from the DTZ list plus common everyday E-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-f', label: 'German Words: F', description: 'F-words from the DTZ list plus common everyday F-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-g', label: 'German Words: G', description: 'G-words from the DTZ list plus common everyday G-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-h', label: 'German Words: H', description: 'H-words from the DTZ list plus common everyday H-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-i', label: 'German Words: I', description: 'I-words from the DTZ list plus common everyday I-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-j', label: 'German Words: J', description: 'J-words from the DTZ list plus common everyday J-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-k', label: 'German Words: K', description: 'K-words from the DTZ list plus common everyday K-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-l', label: 'German Words: L', description: 'L-words from the DTZ list plus common everyday L-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-m', label: 'German Words: M', description: 'M-words from the DTZ list plus common everyday M-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-n', label: 'German Words: N', description: 'N-words from the DTZ list plus common everyday N-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-o', label: 'German Words: O', description: 'O-words from the DTZ list plus common everyday O-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-p', label: 'German Words: P', description: 'P-words from the DTZ list plus common everyday P-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-q', label: 'German Words: Q', description: 'Q-words from the DTZ list plus common everyday Q-words, with plurals & examples.', category: 'letters', curated: true },
  { id: 'german-words-r', label: 'German Words: R', description: 'R-words from the DTZ list plus common everyday R-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-s', label: 'German Words: S', description: 'S-words from the DTZ list plus common everyday S-words — the largest letter, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-t', label: 'German Words: T', description: 'T-words from the DTZ list plus common everyday T-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-u', label: 'German Words: U', description: 'U-words from the DTZ list plus common everyday U-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-v', label: 'German Words: V', description: 'V-words from the DTZ list plus common everyday V-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-w', label: 'German Words: W', description: 'W-words from the DTZ list plus common everyday W-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-x', label: 'German Words: X', description: 'The handful of everyday German X-words (mostly loanwords), with plurals & examples.', category: 'letters', curated: true },
  { id: 'german-words-y', label: 'German Words: Y', description: 'The handful of everyday German Y-words (mostly loanwords), with plurals & examples.', category: 'letters', curated: true },
  { id: 'german-words-z', label: 'German Words: Z', description: 'Z-words from the DTZ list plus common everyday Z-words — the final letter, with tenses & plurals.', category: 'letters', curated: true },
];

export const FLASHCARD_THEME_LABELS = FLASHCARD_THEMES.map((theme) => theme.label);

/** Returns the capital letter for an A–Z word-list theme, or null otherwise. */
export function getThemeLetter(theme: ThemeOption): string | null {
  const m = theme.id.match(/^german-words-([a-z])$/);
  return m ? m[1].toUpperCase() : null;
}
