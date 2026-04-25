// Public API for the free German language data layer
export {
  languageService,
  lookupWord,
  getSynonyms,
  getAntonyms,
  getExamples,
  getConjugation,
  getWordDetails,
} from './languageService';

export type {
  WordLookupResult,
  WordLookupInput,
  Translation,
  Definition,
  Synonym,
  Antonym,
  RelatedWord,
  Conjugation,
  ConjugationForms,
  ExampleSentence,
  WordLookupMetadata,
  LanguageCode,
  DataSource,
} from './types';

export {
  ProviderTimeoutError,
  ProviderRateLimitError,
  ProviderUnavailableError,
  WordNotFoundError,
  InvalidLanguageError,
} from './types';

export { normalizeGermanWord, isLikelyVerb, deduplicateBy } from './normalizers/wordNormalizer';
export { getCached, setCached, clearCache } from './cache/languageCache';
