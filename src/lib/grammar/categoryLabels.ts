import type { CEFRLevel } from '../../types';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';

// The `category` field in the grammar data is authored in English. A1 and A2 are
// taught in English and keep it as written; B1 and above are monolingual German,
// so those levels get a German label instead. Same level-conditional split the
// adapter glue uses — the data itself is never touched.
const CATEGORY_DE: Record<string, string> = {
  // Level reviews
  'A1 Review': 'A1-Wiederholung',
  'A2 Review': 'A2-Wiederholung',
  'B1 Review': 'B1-Wiederholung',
  'B2 Review': 'B2-Wiederholung',
  'C1 Review': 'C1-Wiederholung',
  // Verbs and tenses
  Verbs: 'Verben',
  Tenses: 'Zeitformen',
  'Past Tenses': 'Vergangenheit',
  'Verb Patterns': 'Verbmuster',
  'Passive Voice': 'Passiv',
  Konjunktiv: 'Konjunktiv',
  'Konjunktiv I': 'Konjunktiv I',
  'Konjunktiv II': 'Konjunktiv II',
  Participles: 'Partizipien',
  // Clauses and order
  'Subordinate Clauses': 'Nebensätze',
  'Relative Clauses': 'Relativsätze',
  'Infinitive Clauses': 'Infinitivsätze',
  'Reported Speech': 'Indirekte Rede',
  'Word Order': 'Wortstellung',
  'Sentence Architecture': 'Satzbau',
  Connectors: 'Konnektoren',
  Negation: 'Negation',
  // Words and forms
  Cases: 'Fälle',
  Pronouns: 'Pronomen',
  Adjectives: 'Adjektive',
  Prepositions: 'Präpositionen',
  Nominalization: 'Nominalisierung',
  Particles: 'Partikeln',
  Collocations: 'Feste Wortverbindungen',
  'Vocabulary Building': 'Wortschatzaufbau',
  Idioms: 'Redewendungen',
  // Register and use
  'Everyday Structures': 'Alltagsstrukturen',
  'Formal German': 'Formelles Deutsch',
  'Register & Style': 'Register und Stil',
  'Bureaucratic German': 'Behördendeutsch',
  'Journalistic German': 'Journalistisches Deutsch',
  'Academic German': 'Wissenschaftliches Deutsch',
  'Meaning Differences': 'Bedeutungsunterschiede',
  Precision: 'Präzision',
  Reformulation: 'Umformulieren',
  Argumentation: 'Argumentation',
  'Error Correction': 'Fehlerkorrektur',
  'Exam Writing': 'Schreiben in der Prüfung',
};

/** Display label for a category chip/header at the given level. */
export function grammarCategoryLabel(category: string, level: CEFRLevel): string {
  if (level === 'A1' || level === 'A2') return category;
  return CATEGORY_DE[category] ?? category;
}

export interface GrammarTopicGroup {
  /** Raw category key from the data; '' when the topics carry no category. */
  category: string;
  label: string;
  topics: GrammarTopicDefinition[];
}

/**
 * Group topics by category, keeping the order in which the categories first
 * appear — that order is the authored learning order, not alphabetical.
 */
export function groupTopicsByCategory(
  topics: GrammarTopicDefinition[],
  level: CEFRLevel,
): GrammarTopicGroup[] {
  const order: string[] = [];
  const byCategory = new Map<string, GrammarTopicDefinition[]>();

  for (const topic of topics) {
    const key = topic.category ?? '';
    let bucket = byCategory.get(key);
    if (!bucket) {
      bucket = [];
      byCategory.set(key, bucket);
      order.push(key);
    }
    bucket.push(topic);
  }

  return order.map((category) => ({
    category,
    label: category ? grammarCategoryLabel(category, level) : '',
    topics: byCategory.get(category)!,
  }));
}
