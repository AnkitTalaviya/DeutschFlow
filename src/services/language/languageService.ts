import { normalizeGermanWord, isLikelyVerb, deduplicateBy } from './normalizers/wordNormalizer';
import { filterExamples, deduplicateExamples } from './normalizers/sentenceNormalizer';
import { getCached, setCached } from './cache/languageCache';
import { fetchSynonyms } from './providers/openThesaurusProvider';
import { fetchWordDetails } from './providers/kaikkiProvider';
import { fetchConjugation } from './providers/germanVerbsProvider';
import { fetchExamples } from './providers/tatoebaProvider';
import type {
  WordLookupResult,
  WordLookupInput,
  Synonym,
  Antonym,
  ExampleSentence,
  Conjugation,
  KaikkiProviderResult,
} from './types';

const TTL = { word: 7, synonyms: 14, examples: 7, conjugation: 30 } as const;

async function tryProvider<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch {
    return null;
  }
}

// ── Public API ─────────────────────────────────────────────────────────────────

export async function lookupWord(input: WordLookupInput): Promise<WordLookupResult> {
  const normalizedWord = normalizeGermanWord(input.word);

  const cached = getCached<WordLookupResult>('word', normalizedWord);
  if (cached) return { ...cached, metadata: { ...cached.metadata, cacheHit: true } };

  const sourcesUsed: string[] = [];

  // Run independent providers in parallel
  const [synResult, kaikkiResult, exResult] = await Promise.all([
    tryProvider(() => fetchSynonyms(input.word)),
    tryProvider(() => fetchWordDetails(input.word)),
    tryProvider(() => fetchExamples(input.word)),
  ]);

  if (synResult) sourcesUsed.push('openthesaurus');
  if (kaikkiResult) sourcesUsed.push('wiktionary');
  if (exResult) sourcesUsed.push('tatoeba');

  const partOfSpeech = kaikkiResult?.partOfSpeech ?? [];

  // Fetch conjugation only when the word is likely a verb
  let conjugation: Conjugation | undefined;
  if (isLikelyVerb(input.word, partOfSpeech)) {
    const conjResult = await tryProvider(() => fetchConjugation(input.word));
    if (conjResult) {
      conjugation = conjResult.conjugation;
      sourcesUsed.push('german-verbs-api');
    }
  }

  const synonyms: Synonym[] = deduplicateBy(synResult?.synonyms ?? [], (s) => s.text);
  const antonyms: Antonym[] = deduplicateBy(kaikkiResult?.antonyms ?? [], (a) => a.text);

  const rawExamples: ExampleSentence[] = [
    ...(exResult?.examples ?? []),
    ...(kaikkiResult?.examples ?? []),
  ];
  const examples = deduplicateExamples(filterExamples(rawExamples));

  const result: WordLookupResult = {
    word: input.word,
    normalizedWord,
    language: 'de',
    translations: deduplicateBy(kaikkiResult?.translations ?? [], (t) => t.text),
    definitions: kaikkiResult?.definitions ?? [],
    partOfSpeech,
    synonyms,
    antonyms,
    relatedWords: deduplicateBy(kaikkiResult?.relatedWords ?? [], (r) => r.text),
    conjugation,
    examples,
    metadata: { sourcesUsed, cacheHit: false, fetchedAt: new Date().toISOString() },
  };

  setCached('word', normalizedWord, result, TTL.word);
  return result;
}

export async function getSynonyms(word: string) {
  const nw = normalizeGermanWord(word);
  const cached = getCached<{ synonyms: Synonym[] }>('synonyms', nw);
  if (cached) return { ...cached, cacheHit: true };
  const result = await fetchSynonyms(word);
  setCached('synonyms', nw, result, TTL.synonyms);
  return { ...result, cacheHit: false };
}

export async function getAntonyms(word: string) {
  const nw = normalizeGermanWord(word);
  const cached = getCached<{ antonyms: Antonym[] }>('antonyms', nw);
  if (cached) return { ...cached, cacheHit: true };
  const kaikki = await fetchWordDetails(word);
  const result = { antonyms: kaikki.antonyms };
  setCached('antonyms', nw, result, TTL.synonyms);
  return { ...result, cacheHit: false };
}

export async function getExamples(word: string) {
  const nw = normalizeGermanWord(word);
  const cached = getCached<{ examples: ExampleSentence[] }>('examples', nw);
  if (cached) return { ...cached, cacheHit: true };
  const result = await fetchExamples(word);
  setCached('examples', nw, result, TTL.examples);
  return { ...result, cacheHit: false };
}

export async function getConjugation(verb: string) {
  const nw = normalizeGermanWord(verb);
  const cached = getCached<{ conjugation: Conjugation | null }>('conjugation', nw);
  if (cached) return { ...cached, cacheHit: true };
  const raw = await fetchConjugation(verb);
  const result = { conjugation: raw?.conjugation ?? null };
  setCached('conjugation', nw, result, TTL.conjugation);
  return { ...result, cacheHit: false };
}

export async function getWordDetails(word: string) {
  const nw = normalizeGermanWord(word);
  const cached = getCached<KaikkiProviderResult>('details', nw);
  if (cached) return { ...cached, cacheHit: true };
  const result = await fetchWordDetails(word);
  setCached('details', nw, result, TTL.word);
  return { ...result, cacheHit: false };
}

/** Named service object for consumers who prefer import { languageService } from '…'. */
export const languageService = {
  lookupWord,
  getSynonyms,
  getAntonyms,
  getExamples,
  getConjugation,
  getWordDetails,
};
