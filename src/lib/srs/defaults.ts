import type {
  CEFRLevel,
  FlashcardArticle,
  FlashcardDraft,
  FlashcardExample,
  FlashcardGender,
  FlashcardPartOfSpeech,
  FlashcardSource,
  SRSItem,
  SRSStatus,
} from '../../types';

export const SRS_INITIAL_INTERVAL = 1;
export const SRS_INITIAL_EASE = 2.5;
export const SRS_MASTERED_INTERVAL = 21;

const ARTICLE_TO_GENDER: Record<Exclude<FlashcardArticle, ''>, FlashcardGender> = {
  der: 'masculine',
  die: 'feminine',
  das: 'neuter',
};

const VALID_LEVELS = new Set<CEFRLevel>(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_POS = new Set<FlashcardPartOfSpeech>([
  'noun',
  'verb',
  'adjective',
  'adverb',
  'phrase',
  'other',
]);

export function normalizeWhitespace(value: string | undefined | null) {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

export function normalizeArray(values: string[] | undefined | null) {
  return Array.from(
    new Set(
      (values ?? [])
        .map((value) => normalizeWhitespace(value))
        .filter(Boolean),
    ),
  );
}

export function normalizeExamples(examples?: FlashcardExample[] | null, fallbackExample?: string) {
  const cleaned = (examples ?? [])
    .map((example) => ({
      de: normalizeWhitespace(example?.de),
      en: normalizeWhitespace(example?.en),
    }))
    .filter((example) => Boolean(example.de));

  if (cleaned.length > 0) {
    return cleaned.slice(0, 2);
  }

  const fallback = normalizeWhitespace(fallbackExample);
  return fallback ? [{ de: fallback }] : [];
}

export function normalizeArticle(article?: string | null): FlashcardArticle {
  const normalized = normalizeWhitespace(article).toLowerCase();
  if (normalized === 'der' || normalized === 'die' || normalized === 'das') {
    return normalized;
  }

  return '';
}

export function normalizeGender(gender?: string | null, article?: FlashcardArticle): FlashcardGender {
  const normalized = normalizeWhitespace(gender).toLowerCase();
  if (normalized === 'masculine' || normalized === 'feminine' || normalized === 'neuter') {
    return normalized;
  }

  return article ? ARTICLE_TO_GENDER[article] : '';
}

export function normalizePartOfSpeech(value?: string | null): FlashcardPartOfSpeech | undefined {
  const normalized = normalizeWhitespace(value).toLowerCase();
  if (!normalized) {
    return undefined;
  }

  if (VALID_POS.has(normalized as FlashcardPartOfSpeech)) {
    return normalized as FlashcardPartOfSpeech;
  }

  if (normalized.includes('noun') || normalized.includes('substantiv')) {
    return 'noun';
  }

  if (normalized.includes('verb')) {
    return 'verb';
  }

  if (normalized.includes('adjective') || normalized.includes('adjektiv')) {
    return 'adjective';
  }

  if (normalized.includes('adverb')) {
    return 'adverb';
  }

  if (normalized.includes('phrase')) {
    return 'phrase';
  }

  return 'other';
}

export function inferArticleFromWord(word: string): FlashcardArticle {
  const match = normalizeWhitespace(word).match(/^(der|die|das)\s+/i);
  return match ? normalizeArticle(match[1]) : '';
}

export function stripArticleFromWord(word: string) {
  return normalizeWhitespace(word).replace(/^(der|die|das)\s+/i, '');
}

/**
 * Resolve a display article for a vocab item, applying the three-tier rule:
 *   1. card.article (der/die/das)  — authoritative, set when card was created
 *   2. inferArticleFromWord(word)   — regex fallback for "die Bäckerei" style words
 *   3. null                         — no article (conversation cards, verbs, etc.)
 */
export function resolveArticle(
  item: { article?: FlashcardArticle | null; word: string },
): 'der' | 'die' | 'das' | null {
  const a = normalizeArticle(item.article);
  if (a) return a;
  const fallback = inferArticleFromWord(item.word);
  return fallback || null;
}

export function buildDisplayWord(word: string, article?: string | null) {
  const cleanWord = normalizeWhitespace(word);
  const cleanArticle = normalizeArticle(article);

  if (!cleanWord) {
    return '';
  }

  if (!cleanArticle) {
    return cleanWord;
  }

  const startsWithArticle = cleanWord.toLocaleLowerCase('de-DE').startsWith(`${cleanArticle} `);
  return startsWithArticle ? stripArticleFromWord(cleanWord) : cleanWord;
}

export function buildNormalizedWord(word: string, article?: string | null) {
  const rawWord = stripArticleFromWord(word);
  const cleanArticle = normalizeArticle(article);
  const withoutInlineArticle = cleanArticle ? rawWord : stripArticleFromWord(rawWord);
  return normalizeWhitespace(withoutInlineArticle).toLocaleLowerCase('de-DE');
}

export function classifySRSStatus(input: Pick<SRSItem, 'status' | 'interval' | 'repetitionCount' | 'mistakeCount'>): SRSStatus {
  if (input.status) {
    return input.status;
  }

  if (input.interval >= SRS_MASTERED_INTERVAL) {
    return 'mastered';
  }

  if ((input.mistakeCount ?? 0) > 0 && input.interval <= 1 && input.repetitionCount === 0) {
    return 'learn_again';
  }

  if (input.repetitionCount === 0) {
    return 'new';
  }

  return 'learning';
}

export function normalizeLevel(level?: string | null): CEFRLevel | undefined {
  const normalized = normalizeWhitespace(level).toUpperCase();
  return VALID_LEVELS.has(normalized as CEFRLevel) ? (normalized as CEFRLevel) : undefined;
}

export function buildDuplicateKey({
  word,
  article,
  level,
  theme,
}: {
  word: string;
  article?: string | null;
  level?: string | null;
  theme?: string | null;
}) {
  return [
    buildNormalizedWord(word, article),
    normalizeWhitespace(level).toUpperCase(),
    normalizeWhitespace(theme).toLocaleLowerCase('de-DE'),
  ].join('::');
}

export function normalizeSRSItem(raw: Partial<SRSItem> & { id: string }): SRSItem {
  const article = normalizeArticle(raw.article ?? inferArticleFromWord(raw.word ?? ''));
  const examples = normalizeExamples(raw.examples, raw.example);
  const level = normalizeLevel(raw.level);
  const source = (normalizeWhitespace(raw.source) as FlashcardSource) || 'manual';

  const item: SRSItem = {
    id: raw.id,
    word: normalizeWhitespace(raw.word),
    normalizedWord: raw.normalizedWord || buildNormalizedWord(raw.word ?? '', article),
    translation: normalizeWhitespace(raw.translation),
    article,
    gender: normalizeGender(raw.gender, article),
    plural: normalizeWhitespace(raw.plural),
    forms: raw.forms ?? null,
    partOfSpeech: normalizePartOfSpeech(raw.partOfSpeech),
    pronunciation: normalizeWhitespace(raw.pronunciation),
    example: examples[0]?.de ?? normalizeWhitespace(raw.example),
    examples,
    level,
    theme: normalizeWhitespace(raw.theme),
    tags: normalizeArray(raw.tags),
    notes: normalizeWhitespace(raw.notes),
    nextReview: raw.nextReview || new Date().toISOString(),
    interval: typeof raw.interval === 'number' ? raw.interval : SRS_INITIAL_INTERVAL,
    easeFactor: typeof raw.easeFactor === 'number' ? raw.easeFactor : SRS_INITIAL_EASE,
    repetitionCount: typeof raw.repetitionCount === 'number' ? raw.repetitionCount : 0,
    status: classifySRSStatus({
      status: raw.status,
      interval: typeof raw.interval === 'number' ? raw.interval : SRS_INITIAL_INTERVAL,
      repetitionCount: typeof raw.repetitionCount === 'number' ? raw.repetitionCount : 0,
      mistakeCount: typeof raw.mistakeCount === 'number' ? raw.mistakeCount : 0,
    }),
    mistakeCount: typeof raw.mistakeCount === 'number' ? raw.mistakeCount : 0,
    correctCount: typeof raw.correctCount === 'number' ? raw.correctCount : 0,
    reviewHistory: Array.isArray(raw.reviewHistory) ? raw.reviewHistory.slice(-50) : [],
    lastReviewedAt: raw.lastReviewedAt,
    // v2 fields — default from legacy values when absent
    dueDate: raw.dueDate ?? raw.nextReview ?? new Date().toISOString(),
    intervalDays: typeof raw.intervalDays === 'number' ? raw.intervalDays : (typeof raw.interval === 'number' ? Math.round(raw.interval) : 1),
    lapseCount: typeof raw.lapseCount === 'number' ? raw.lapseCount : (typeof raw.mistakeCount === 'number' ? raw.mistakeCount : 0),
    stability: typeof raw.stability === 'number' ? raw.stability : 0,
    difficulty: typeof raw.difficulty === 'number' ? raw.difficulty : 5.0,
    suspended: Boolean(raw.suspended),
    buriedUntil: raw.buriedUntil,
    leech: Boolean(raw.leech),
    rootKey: raw.rootKey ?? '',
    relatedGroupId: raw.relatedGroupId ?? '',
    lastSeenAt: raw.lastSeenAt ?? raw.lastReviewedAt,
    isStarred: Boolean(raw.isStarred),
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    source,
    staticId: raw.staticId ?? '',
  };

  return item;
}

export function isFlashcardEditable(card: Pick<SRSItem, 'source'>) {
  return card.source === 'manual' || card.source === 'custom' || !card.source;
}

export function createSRSItemPayload(draft: FlashcardDraft & { level?: CEFRLevel; theme?: string }) {
  const article = normalizeArticle(draft.article ?? inferArticleFromWord(draft.word));
  const examples = normalizeExamples(draft.examples, draft.example);

  return {
    word: normalizeWhitespace(draft.word),
    normalizedWord: buildNormalizedWord(draft.word, article),
    translation: normalizeWhitespace(draft.translation),
    article,
    gender: normalizeGender(draft.gender, article),
    plural: normalizeWhitespace(draft.plural),
    forms: draft.forms ?? null,
    partOfSpeech: normalizePartOfSpeech(draft.partOfSpeech),
    pronunciation: normalizeWhitespace(draft.pronunciation),
    example: examples[0]?.de ?? '',
    examples,
    level: normalizeLevel(draft.level),
    theme: normalizeWhitespace(draft.theme),
    tags: normalizeArray(draft.tags),
    notes: normalizeWhitespace(draft.notes),
    nextReview: new Date().toISOString(),
    interval: SRS_INITIAL_INTERVAL,
    easeFactor: SRS_INITIAL_EASE,
    repetitionCount: 0,
    status: 'new' as const,
    mistakeCount: 0,
    correctCount: 0,
    reviewHistory: [],
    lastReviewedAt: '',
    dueDate: new Date().toISOString(),
    intervalDays: 0,
    lapseCount: 0,
    stability: 0,
    difficulty: 5.0,
    suspended: false,
    leech: false,
    rootKey: '',
    relatedGroupId: '',
    lastSeenAt: '',
    isStarred: Boolean(draft.isStarred),
    source: draft.source ?? 'custom',
    staticId: draft.staticId ?? '',
  };
}
