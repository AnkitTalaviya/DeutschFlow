import { SEARCH_INDEX, type SearchEntry } from '../../data/search/index.generated';
import { scoreFields } from './fuzzy';

/**
 * One search across everything the app contains: flashcard decks, grammar
 * topics, the quiz on each of those topics, Zertifikatstraining tasks, and the
 * screens themselves.
 *
 * Results are grouped rather than merged into one ranked list. A learner
 * searching „Dativ" is not choosing between a deck and a lesson — they want to
 * see that both exist, which a single list ordered by score hides.
 *
 * Grammar topics appear twice on purpose. Every grammar topic has a quiz, so
 * the same topic is a lesson under Grammatik and a quiz under Quiz — two
 * different destinations, not a duplicate row.
 */

export type ResultKind = 'deck' | 'grammar' | 'quiz' | 'training' | 'tool';

export interface SearchHit {
  entry: SearchEntry;
  score: number;
  /** The match needed typo forgiveness — the UI says so rather than pretending. */
  fuzzy: boolean;
}

export interface SearchGroup {
  kind: ResultKind;
  hits: SearchHit[];
}

export interface SearchOutcome {
  groups: SearchGroup[];
  total: number;
  /** Nothing matched cleanly; every hit needed a typo forgiven. */
  correctedOnly: boolean;
}

/**
 * Field weights. The title is what a learner is typing at; a description
 * mentioning the word in passing is a much weaker signal, and without the
 * gap a long description would outrank an exact title elsewhere.
 */
const FIELDS = (entry: SearchEntry) => [
  { text: entry.title, weight: 1 },
  { text: entry.keywords ?? '', weight: 0.72 },
  { text: entry.subtitle ?? '', weight: 0.5 },
  { text: entry.group ?? '', weight: 0.42 },
  { text: entry.level ?? '', weight: 0.4 },
];

/** Below this a "match" is noise — a single forgiven typo on a weak field. */
const FLOOR = 22;

const ORDER: ResultKind[] = ['deck', 'grammar', 'quiz', 'training', 'tool'];

export function searchContent(query: string): SearchOutcome {
  const trimmed = query.trim();
  if (trimmed.length < 2) return { groups: [], total: 0, correctedOnly: false };

  const buckets = new Map<ResultKind, SearchHit[]>(ORDER.map((k) => [k, []]));

  for (const entry of SEARCH_INDEX) {
    const hit = scoreFields(trimmed, FIELDS(entry));
    if (hit.score < FLOOR) continue;
    const row: SearchHit = { entry, score: hit.score, fuzzy: hit.fuzzy };
    if (entry.kind === 'grammar') {
      buckets.get('grammar')!.push(row);
      // Same topic, different destination — not a duplicate.
      if (entry.quiz) buckets.get('quiz')!.push(row);
    } else {
      buckets.get(entry.kind)!.push(row);
    }
  }

  const groups: SearchGroup[] = [];
  let total = 0;
  let clean = 0;
  for (const kind of ORDER) {
    const hits = buckets.get(kind)!;
    if (!hits.length) continue;
    hits.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
    groups.push({ kind, hits });
    total += hits.length;
    clean += hits.filter((h) => !h.fuzzy).length;
  }

  return { groups, total, correctedOnly: total > 0 && clean === 0 };
}

/**
 * What to offer before anything has been typed. Not "popular" — nothing here
 * measures popularity — just one honest entry point per kind so the screen is
 * never blank.
 */
export function searchSuggestions(): SearchEntry[] {
  const wanted = ['dictionary', 'srs', 'quizzes', 'training', 'grammar-browser', 'games'];
  return wanted
    .map((id) => SEARCH_INDEX.find((e) => e.kind === 'tool' && e.id === id))
    .filter((e): e is SearchEntry => Boolean(e));
}

export function indexSize(): Record<ResultKind, number> {
  const counts = { deck: 0, grammar: 0, quiz: 0, training: 0, tool: 0 };
  for (const entry of SEARCH_INDEX) {
    if (entry.kind === 'grammar') {
      counts.grammar += 1;
      if (entry.quiz) counts.quiz += 1;
    } else {
      counts[entry.kind] += 1;
    }
  }
  return counts;
}
