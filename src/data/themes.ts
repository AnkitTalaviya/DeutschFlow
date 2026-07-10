export interface ThemeOption {
  id: string;
  label: string;
  description: string;
  category: 'core' | 'life' | 'work' | 'specialized';
}

export const FLASHCARD_THEMES: ThemeOption[] = [
  { id: 'all-verbs', label: 'All Verbs', description: 'High-frequency action verbs for speech and writing.', category: 'core' },
  { id: 'all-adjectives', label: 'All Adjectives', description: 'Descriptive language for people, places, and opinions.', category: 'core' },
  { id: 'common-nouns', label: 'Common Nouns', description: 'Essential everyday objects, places, and concepts.', category: 'core' },
  { id: 'hospital', label: 'Hospital', description: 'Medical vocabulary for appointments, symptoms, and emergencies.', category: 'life' },
  { id: 'supermarket', label: 'Supermarket', description: 'Shopping phrases, food items, and checkout language.', category: 'life' },
  { id: 'bakery', label: 'Bakery', description: 'Bread, pastries, ordering, and small talk at the counter.', category: 'life' },
  { id: 'university', label: 'University', description: 'Campus communication, enrollment, classes, and office hours.', category: 'life' },
  { id: 'work', label: 'Work', description: 'Meetings, teamwork, deadlines, and office language.', category: 'work' },
  { id: 'housing', label: 'Housing / Apartment', description: 'Renting, repairs, neighbors, and moving in or out.', category: 'life' },
  { id: 'travel', label: 'Travel & Train Station', description: 'Routes, platforms, tickets, and travel problems.', category: 'life' },
  { id: 'restaurant', label: 'Restaurant & Café', description: 'Ordering, paying, booking, and dietary requests.', category: 'life' },
  { id: 'doctor', label: 'Doctor Appointment', description: 'Symptoms, appointments, treatment, and recovery.', category: 'life' },
  { id: 'visa', label: 'Ausländerbehörde / Visa', description: 'Documents, forms, appointments, and immigration language.', category: 'specialized' },
  { id: 'job-interview', label: 'Job Interview', description: 'Applications, strengths, experience, and salary talk.', category: 'work' },
  { id: 'it', label: 'IT & Software', description: 'Development, product work, bugs, deployments, and systems.', category: 'work' },
  { id: 'cybersecurity', label: 'Cybersecurity Basics', description: 'Threats, access, incidents, and security habits.', category: 'specialized' },
  { id: 'daily-conversation', label: 'Daily Conversation', description: 'Natural filler phrases and everyday interaction.', category: 'core' },
  { id: 'shopping', label: 'Shopping', description: 'Returns, sizes, colors, and basic customer service language.', category: 'life' },
  { id: 'weather', label: 'Weather', description: 'Forecasts, seasons, climate, and planning around weather.', category: 'core' },
  { id: 'family', label: 'Family', description: 'Relationships, routines, and family life conversations.', category: 'core' },
  { id: 'numbers-time', label: 'Numbers & Time', description: 'Dates, schedules, quantities, and time expressions.', category: 'core' },
  { id: 'bureaucracy', label: 'German Bureaucracy', description: 'Forms, appointments, rules, and formal office language.', category: 'specialized' },
  { id: 'academic-higher-education', label: 'Academic & Higher Education', description: 'University life, research, enrolment, and formal academic language (B2).', category: 'specialized' },
  { id: 'workplace-business', label: 'Workplace & Business', description: 'Contracts, roles, pay, corporate structures, and workplace dynamics (B2).', category: 'work' },
  { id: 'government-politics', label: 'Government & Politics', description: 'Institutions, elections, laws, and political discourse (B2).', category: 'specialized' },
  { id: 'law-justice', label: 'Law & Justice', description: 'Courts, trials, crimes, verdicts, and rights (B2).', category: 'specialized' },
  { id: 'formal-informal-address', label: 'Formal & Informal Address', description: 'Register, salutations, polite requests, and etiquette (B2).', category: 'core' },
  { id: 'idiomatic-expressions', label: 'Idiomatic Expressions', description: 'Common German idioms for natural, fluent speech (B2).', category: 'core' },
  { id: 'separable-verbs', label: 'Separable Verbs', description: 'Complex separable-prefix verbs for work and academia (B2).', category: 'core' },
  { id: 'emotions-psychology', label: 'Emotions & Psychology', description: 'Moods, feelings, mental states, and mental health (B2).', category: 'life' },
  { id: 'culture-arts-entertainment', label: 'Culture, Arts & Entertainment', description: 'Theatre, film, music, literature, and media (B2).', category: 'life' },
  { id: 'social-media-internet', label: 'Social Media & Internet', description: 'Platforms, digital behaviour, and online media (B2).', category: 'life' },
  { id: 'science-technology', label: 'Science & Technology', description: 'Research, data, devices, AI, and innovation (B2).', category: 'specialized' },
  { id: 'economics-finance', label: 'Economics & Finance', description: 'Markets, money, banking, and financial decisions (B2).', category: 'specialized' },
  { id: 'health-medicine', label: 'Health & Medicine', description: 'Illness, treatment, healthcare, and public health (B2).', category: 'life' },
  { id: 'ethics-society', label: 'Ethics & Society', description: 'Morals, justice, values, and social issues (B2).', category: 'specialized' },
  { id: 'consumer-culture-advertising', label: 'Consumer Culture & Advertising', description: 'Shopping, marketing, brands, and consumer behaviour (B2).', category: 'life' },
  { id: 'professional-communication', label: 'Professional Communication', description: 'Meetings, emails, coordination, and workplace language (B2).', category: 'work' },
  { id: 'politics-international-relations', label: 'Politics & International Relations', description: 'Institutions, diplomacy, treaties, and world affairs (B2).', category: 'specialized' },
  { id: 'infrastructure-urban-life', label: 'Infrastructure & Urban Life', description: 'Cities, housing, transport, and urban planning (B2).', category: 'life' },
  { id: 'rhetoric-argumentation', label: 'Rhetoric & Argumentation', description: 'Opinions, arguments, agreement, and structuring ideas (B2).', category: 'core' },
  { id: 'global-issues-sustainability', label: 'Global Issues & Sustainability', description: 'Climate, environment, and global challenges (B2).', category: 'specialized' },
  // ── Letter-wise DTZ vocabulary decks (A–Z) ──
  { id: 'german-words-a', label: 'German Words: A', description: 'All A-words from the DTZ list, with verb tenses & plurals (A2–B1).', category: 'core' },
];

export const FLASHCARD_THEME_LABELS = FLASHCARD_THEMES.map((theme) => theme.label);
