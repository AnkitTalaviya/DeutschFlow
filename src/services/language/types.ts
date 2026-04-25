export type LanguageCode = 'de' | 'en';
export type DataSource =
  | 'openthesaurus'
  | 'kaikki'
  | 'wiktionary'
  | 'tatoeba'
  | 'german-verbs-api'
  | 'manual';

// ── Result shapes ──────────────────────────────────────────────────────────────

export interface Translation {
  text: string;
  targetLang: LanguageCode;
  source: DataSource;
}

export interface Definition {
  text: string;
  partOfSpeech?: string;
  source: DataSource;
}

export interface Synonym {
  text: string;
  source: DataSource;
}

export interface Antonym {
  text: string;
  source: DataSource;
}

export interface RelatedWord {
  text: string;
  relation: string;
  source: DataSource;
}

export type ConjugationForms = Record<string, Record<string, string> | string>;

export interface Conjugation {
  infinitive: string;
  forms: ConjugationForms;
  source: 'german-verbs-api';
}

export interface ExampleSentence {
  de: string;
  en?: string;
  source: 'tatoeba' | 'kaikki' | 'wiktionary';
}

export interface WordLookupMetadata {
  sourcesUsed: string[];
  cacheHit: boolean;
  fetchedAt: string;
}

export interface WordLookupResult {
  word: string;
  normalizedWord: string;
  language: 'de';
  translations: Translation[];
  definitions: Definition[];
  partOfSpeech: string[];
  synonyms: Synonym[];
  antonyms: Antonym[];
  relatedWords: RelatedWord[];
  conjugation?: Conjugation;
  examples: ExampleSentence[];
  metadata: WordLookupMetadata;
}

export interface WordLookupInput {
  word: string;
  sourceLang: 'de';
  targetLang: 'en';
}

// ── Internal provider return shapes ────────────────────────────────────────────

export interface SynonymProviderResult {
  synonyms: Synonym[];
}

export interface KaikkiProviderResult {
  definitions: Definition[];
  partOfSpeech: string[];
  translations: Translation[];
  antonyms: Antonym[];
  relatedWords: RelatedWord[];
  examples: ExampleSentence[];
}

export interface ConjugationProviderResult {
  conjugation: Conjugation;
}

export interface ExampleProviderResult {
  examples: ExampleSentence[];
}

// ── Typed errors ───────────────────────────────────────────────────────────────

export class ProviderTimeoutError extends Error {
  constructor(provider: string) {
    super(`${provider} timed out`);
    this.name = 'ProviderTimeoutError';
  }
}

export class ProviderRateLimitError extends Error {
  constructor(provider: string) {
    super(`${provider} is rate limiting requests`);
    this.name = 'ProviderRateLimitError';
  }
}

export class ProviderUnavailableError extends Error {
  constructor(provider: string, detail?: string) {
    super(detail ? `${provider}: ${detail}` : `${provider} is unavailable`);
    this.name = 'ProviderUnavailableError';
  }
}

export class WordNotFoundError extends Error {
  constructor(word: string) {
    super(`Word not found: ${word}`);
    this.name = 'WordNotFoundError';
  }
}

export class InvalidLanguageError extends Error {
  constructor(lang: string) {
    super(`Unsupported language: ${lang}`);
    this.name = 'InvalidLanguageError';
  }
}

// ── Cache entry shape ──────────────────────────────────────────────────────────

export interface CacheEntry<T> {
  data: T;
  cachedAt: string;
  ttlDays: number;
}
