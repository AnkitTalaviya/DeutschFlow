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
];

export const FLASHCARD_THEME_LABELS = FLASHCARD_THEMES.map((theme) => theme.label);
