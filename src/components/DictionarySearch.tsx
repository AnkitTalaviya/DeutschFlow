import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, Volume2, Loader2, Sparkles, Star, ChevronLeft, ChevronRight, MessageSquareText } from 'lucide-react';
import type { AppView } from '../types';
import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, Role } from '../lib/appwrite';
import { parseJsonArray, stringifyJson } from '../lib/appwrite/json';
import confetti from 'canvas-confetti';

import { getDailyVocabularyCacheKey, getDailyVocabularyDocId, getLegacyDailyVocabularyCacheKey } from '../lib/date';
import { buildGermanDictionaryQueryCandidates } from '../lib/dictionaryQueries';
import { useAuth } from '../hooks/useAuth';
import { SRS_INITIAL_EASE, SRS_INITIAL_INTERVAL } from '../constants';
import { cn } from '../lib/utils';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAIClient } from '../hooks/useAIClient';
import { AIProviderGate } from './AIProviderGate';
import { isPonsSearchConfigured, searchPons } from '../lib/pons';
import { languageService } from '../services/language';
import type { WordLookupResult } from '../services/language';
import type { AIDailyVocabularyEntry, AIDictionaryEntry, AIDictionaryExample } from '../lib/ai/types';

const PONS_API_KEY = import.meta.env.VITE_PONS_API_KEY as string | undefined;

type SearchResult = AIDictionaryEntry & { allTranslations?: string[] };

const INITIAL_DAILY_BATCH_SIZE = 20;
const DAILY_BATCH_SIZE = 10;
const DAILY_PREFETCH_LOOKAHEAD = DAILY_BATCH_SIZE + 4;
const MAX_DAILY_EXCLUDE_WORDS = 120;
const MIN_DAILY_EXCLUDE_WORDS = 40;
const DAILY_BATCH_ATTEMPTS = 3;
const DAILY_BATCH_GROWTH_STEP = 5;
const NO_FRESH_DAILY_VOCABULARY_ERROR = 'No fresh vocabulary came back from Gemini.';

const SUGGESTION_POOL = [
  'Krankenhaus', 'Vielleicht', 'Eichhörnchen', 'Fingerspitzengefühl',
  'Schadenfreude', 'Weltanschauung', 'Zeitgeist', 'Verschlimmbessern',
  'Fernweh', 'Torschlusspanik', 'Drachenfutter', 'Waldeinsamkeit',
  'Sehnsucht', 'Zweisamkeit', 'Gemütlichkeit', 'Kuddelmuddel',
  'Schlimmbesserung', 'Ohrwurm', 'Backpfeifengesicht', 'Kummerspeck',
  'Verschlimmbessern', 'Frühjahrsmüdigkeit', 'Mitternacht', 'Abendbrot',
  'Herbst', 'Geborgenheit', 'Lebensabschnittsgefährte', 'Treppenwitz',
  'Handschuh', 'Schmetterling', 'Frosch', 'Regenbogen',
  'Donner', 'Blitz', 'Augenblick', 'Weltschmerz',
  'Sturm', 'Flugzeug', 'Reisefieber', 'Heimweh',
  'Glühwürmchen', 'Sockenfalter', 'Nieselregen', 'Morgenmuffel',
  'Naschkatze', 'Schlawiner', 'Sprachlos', 'Kopfkino',
];

function getDailySuggestions(): string[] {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  let s = seed;
  const shuffled = [...SUGGESTION_POOL];
  for (let i = shuffled.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const j = Math.abs(s) % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, 4);
}

const DAILY_SUGGESTIONS = getDailySuggestions();

function normalizeDailyWordKey(word: string) {
  return word.trim().toLocaleLowerCase();
}

function uniqueRelatedWords(words: string[] | undefined) {
  const seen = new Set<string>();
  const nextWords: string[] = [];

  for (const word of words ?? []) {
    const trimmedWord = word.trim();

    if (!trimmedWord) {
      continue;
    }

    const normalizedKey = normalizeDailyWordKey(trimmedWord);
    if (seen.has(normalizedKey)) {
      continue;
    }

    seen.add(normalizedKey);
    nextWords.push(trimmedWord);
  }

  return nextWords;
}

function sanitizeDailyVocabularyEntries(
  entries: AIDailyVocabularyEntry[],
  existingKeys = new Set<string>(),
) {
  const sanitizedEntries: AIDailyVocabularyEntry[] = [];

  for (const entry of entries) {
    const word = typeof entry.word === 'string' ? entry.word.trim() : '';

    if (!word) {
      continue;
    }

    const normalizedKey = normalizeDailyWordKey(word);
    if (existingKeys.has(normalizedKey)) {
      continue;
    }

    existingKeys.add(normalizedKey);
    sanitizedEntries.push({
      word,
      translation: typeof entry.translation === 'string' ? entry.translation.trim() : '',
      pos: typeof entry.pos === 'string' && entry.pos.trim() ? entry.pos.trim() : 'Word',
      synonyms: uniqueRelatedWords(Array.isArray(entry.synonyms) ? entry.synonyms : []),
      antonyms: uniqueRelatedWords(Array.isArray(entry.antonyms) ? entry.antonyms : []),
    });
  }

  return sanitizedEntries;
}

function sanitizeDictionaryRelatedWords(words: string[] | undefined, maxCount = 3) {
  return uniqueRelatedWords(words).slice(0, maxCount);
}

function sanitizeDictionaryExamples(examples: AIDictionaryExample[] | undefined, maxCount = 2) {
  const nextExamples: AIDictionaryExample[] = [];
  const seen = new Set<string>();

  for (const example of examples ?? []) {
    const german = typeof example.german === 'string' ? example.german.trim() : '';
    const english = typeof example.english === 'string' ? example.english.trim() : '';

    if (!german) {
      continue;
    }

    const normalizedKey = german.toLocaleLowerCase();
    if (seen.has(normalizedKey)) {
      continue;
    }

    seen.add(normalizedKey);
    nextExamples.push({ german, english });

    if (nextExamples.length >= maxCount) {
      break;
    }
  }

  return nextExamples;
}

function buildFallbackDictionaryExamples(entry: Partial<AIDictionaryEntry> | null | undefined) {
  const explicitExamples = sanitizeDictionaryExamples(entry?.examples);

  if (explicitExamples.length > 0) {
    return explicitExamples;
  }

  const fallbackExample = typeof entry?.example === 'string' ? entry.example.trim() : '';
  if (!fallbackExample) {
    return [];
  }

  return [{ german: fallbackExample, english: '' }];
}

function mergeDictionaryResult({
  publicResult,
  aiResult,
}: {
  publicResult: SearchResult | null;
  aiResult: AIDictionaryEntry;
}): SearchResult {
  const aiExamples = sanitizeDictionaryExamples(aiResult.examples);
  const publicExamples = buildFallbackDictionaryExamples(publicResult);
  const examples = aiExamples.length > 0 ? aiExamples : publicExamples;
  const primaryExample = examples[0]?.german ?? aiResult.example?.trim() ?? publicResult?.example?.trim() ?? '';

  return {
    word: publicResult?.word ?? aiResult.word,
    translation: publicResult?.translation || aiResult.translation,
    pronunciation: aiResult.pronunciation || publicResult?.pronunciation || '',
    example: primaryExample,
    examples,
    synonyms: sanitizeDictionaryRelatedWords(aiResult.synonyms),
    antonyms: sanitizeDictionaryRelatedWords(aiResult.antonyms),
    grammar: publicResult?.grammar ?? aiResult.grammar ?? 'word',
    allTranslations: publicResult?.allTranslations,
  };
}

function isLikelyMobileDevice() {
  if (typeof window === 'undefined') {
    return false;
  }

  const mobileUserAgent = /Android|webOS|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const coarsePointer = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;

  return mobileUserAgent || coarsePointer;
}

async function searchFreeDictionary(searchTerm: string): Promise<SearchResult | null> {
  const queryCandidates = buildGermanDictionaryQueryCandidates(searchTerm);

  for (const queryCandidate of queryCandidates) {
    try {
      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/de/${encodeURIComponent(queryCandidate)}`,
      );

      if (!response.ok) {
        continue;
      }

      const json = (await response.json()) as Array<{
        word?: string;
        phonetic?: string;
        phonetics?: Array<{ text?: string }>;
        meanings?: Array<{
          partOfSpeech?: string;
          definitions?: Array<{ definition?: string; example?: string }>;
        }>;
      }>;
      const entry = json[0];
      const primaryMeaning = entry.meanings?.[0];
      const exampleSentence =
        primaryMeaning?.definitions?.find((definition) => Boolean(definition.example))?.example ?? '';

      return {
        word: entry.word ?? queryCandidate,
        translation: primaryMeaning?.definitions?.[0]?.definition ?? '',
        pronunciation: entry.phonetic ?? entry.phonetics?.[0]?.text ?? '',
        example: exampleSentence,
        examples: exampleSentence ? [{ german: exampleSentence, english: '' }] : [],
        synonyms: [],
        antonyms: [],
        grammar: primaryMeaning?.partOfSpeech ?? 'word',
      };
    } catch (error) {
      console.warn('Free dictionary error:', error);
    }
  }

  return null;
}

function hasGermanChars(word: string): boolean {
  return /[äöüÄÖÜß]/.test(word);
}

// PONS does fuzzy German matching — "avoid" can come back as "adenoid".
// Reject a result whose word shares no 3-char prefix with the query.
function isPonsResultRelevant(query: string, resultWord: string): boolean {
  const q = query.toLowerCase().trim();
  const w = resultWord.toLowerCase().trim();
  if (q === w || w.includes(q) || q.includes(w)) return true;
  const len = Math.min(3, q.length, w.length);
  return q.substring(0, len) === w.substring(0, len);
}

async function translateEnToDe(word: string): Promise<string | null> {
  try {
    const url = `https://api.mymemory.translated.world/get?q=${encodeURIComponent(word)}&langpair=en|de`;
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const data = await resp.json() as { responseData?: { translatedText?: string }; responseStatus?: number };
    if (data.responseStatus !== 200) return null;
    const translated = data.responseData?.translatedText?.trim();
    if (!translated || translated.toLowerCase() === word.toLowerCase()) return null;
    return translated;
  } catch {
    return null;
  }
}

export function DictionarySearch({ setView }: { setView?: (view: AppView) => void }) {
  const { user, profile } = useAuth();
  const { client, getFeatureAvailability, formatProviderError } = useAIProvider();
  const { generateDailyVocabulary, generateWordSuggestions, lookupDictionaryFallback } = useAIClient();
  const [queryStr, setQueryStr] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [searchedQuery, setSearchedQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speechTip, setSpeechTip] = useState<string | null>(null);
  const [dailyWords, setDailyWords] = useState<AIDailyVocabularyEntry[]>([]);
  const [dailyWordIndex, setDailyWordIndex] = useState(0);
  const [dailyLoading, setDailyLoading] = useState(false);
  const [dailyPrefetching, setDailyPrefetching] = useState(false);
  const [dailyError, setDailyError] = useState<string | null>(null);
  const [starredWords, setStarredWords] = useState<Set<string>>(new Set());
  const dailyWordsRef = useRef<AIDailyVocabularyEntry[]>([]);
  const dailyPrefetchPromiseRef = useRef<Promise<number> | null>(null);
  const dailyScopeRef = useRef<string | null>(null);
  const dailyScopeLoadedRef = useRef<string | null>(null);
  const lastAutoPrefetchSignatureRef = useRef<string | null>(null);
  const dailyFeature = getFeatureAvailability('daily_vocabulary');
  const suggestionsFeature = getFeatureAvailability('word_suggestions');
  const [wordDetail, setWordDetail] = useState<WordLookupResult | null>(null);
  const [translatedFrom, setTranslatedFrom] = useState<string | null>(null);

  useEffect(() => {
    dailyWordsRef.current = dailyWords;
  }, [dailyWords]);

  useEffect(() => {
    dailyScopeRef.current = user && profile?.level ? `${user.uid}:${profile.level}` : null;
    dailyPrefetchPromiseRef.current = null;
    lastAutoPrefetchSignatureRef.current = null;
  }, [profile?.level, user?.uid]);

  useEffect(() => {
    if (!user) return;

    const fetchStarred = async () => {
      const starredResult = await databases.listDocuments({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.srsItems,
        queries: [Query.equal('userId', user.uid), Query.equal('isStarred', true), Query.limit(500)],
      });
      const starred = new Set(starredResult.documents.map((d) => d.word as string));
      setStarredWords(starred);
    };

    void fetchStarred();
  }, [user]);

  useEffect(() => {
    if (!searchedQuery) { setWordDetail(null); return; }
    setWordDetail(null);
    languageService
      .lookupWord({ word: searchedQuery, sourceLang: 'de', targetLang: 'en' })
      .then(setWordDetail)
      .catch(() => {});
  }, [searchedQuery]);

  const persistDailyWords = useCallback((level: string, words: AIDailyVocabularyEntry[]) => {
    localStorage.setItem(getDailyVocabularyCacheKey(level), JSON.stringify(words));
  }, []);

  const fetchDailyVocabularyBatch = useCallback(
    async ({
      existingWords,
      count = DAILY_BATCH_SIZE,
      excludeWordsLimit = MAX_DAILY_EXCLUDE_WORDS,
    }: {
      existingWords: AIDailyVocabularyEntry[];
      count?: number;
      excludeWordsLimit?: number;
    }) => {
      if (!profile?.level) {
        return [];
      }

      const generatedWords = await generateDailyVocabulary({
        level: profile.level,
        count,
        excludeWords: existingWords
          .slice(-excludeWordsLimit)
          .map(({ word }) => word)
          .filter(Boolean),
      });

      return sanitizeDailyVocabularyEntries(
        Array.isArray(generatedWords) ? generatedWords : [],
        new Set(existingWords.map(({ word }) => normalizeDailyWordKey(word))),
      );
    },
    [generateDailyVocabulary, profile?.level],
  );

  const loadFreshDailyVocabularyBatch = useCallback(
    async ({
      existingWords,
      count = DAILY_BATCH_SIZE,
    }: {
      existingWords: AIDailyVocabularyEntry[];
      count?: number;
    }) => {
      let lastProviderError: unknown = null;

      for (let attempt = 0; attempt < DAILY_BATCH_ATTEMPTS; attempt += 1) {
        try {
          const nextBatch = await fetchDailyVocabularyBatch({
            existingWords,
            count: count + attempt * DAILY_BATCH_GROWTH_STEP,
            excludeWordsLimit: Math.max(MIN_DAILY_EXCLUDE_WORDS, MAX_DAILY_EXCLUDE_WORDS - attempt * 30),
          });

          if (nextBatch.length > 0) {
            return nextBatch;
          }
        } catch (providerError) {
          lastProviderError = providerError;
        }
      }

      if (lastProviderError) {
        throw lastProviderError;
      }

      throw new Error(NO_FRESH_DAILY_VOCABULARY_ERROR);
    },
    [fetchDailyVocabularyBatch],
  );

  const appendDailyVocabularyBatch = useCallback(
    async ({
      count = DAILY_BATCH_SIZE,
      source = 'manual',
    }: {
      count?: number;
      source?: 'background' | 'manual';
    } = {}) => {
    if (!client || !dailyFeature.enabled || !profile?.level) {
      return 0;
    }

    if (dailyPrefetchPromiseRef.current) {
      return dailyPrefetchPromiseRef.current;
    }

    const request = (async () => {
      const existingWords = dailyWordsRef.current;
      const requestScope = dailyScopeRef.current;
      setDailyPrefetching(true);
      if (source === 'manual') {
        setDailyError(null);
      }

      try {
        const nextBatch = await loadFreshDailyVocabularyBatch({ existingWords, count });
        if (!requestScope || requestScope !== dailyScopeRef.current) {
          return 0;
        }

        const nextWords = [...existingWords, ...nextBatch];
        dailyWordsRef.current = nextWords;
        setDailyWords(nextWords);
        persistDailyWords(profile.level, nextWords);

        return nextBatch.length;
      } catch (batchError) {
        console.error('Daily vocab prefetch error:', batchError);
        if (source === 'manual') {
          const manualErrorMessage =
            batchError instanceof Error && batchError.message === NO_FRESH_DAILY_VOCABULARY_ERROR
              ? 'Could not find fresh vocabulary right now. Try next again in a moment.'
              : formatProviderError(batchError);
          setDailyError(
            existingWords.length > 0 ? manualErrorMessage : formatProviderError(batchError),
          );
        }
        return 0;
      } finally {
        setDailyPrefetching(false);
        dailyPrefetchPromiseRef.current = null;
      }
    })();

    dailyPrefetchPromiseRef.current = request;
    return request;
    },
    [client, dailyFeature.enabled, formatProviderError, loadFreshDailyVocabularyBatch, persistDailyWords, profile?.level],
  );

  const topUpDailyVocabularyBuffer = useCallback(
    async ({
      existingWords,
      requestScope,
      targetCount,
    }: {
      existingWords: AIDailyVocabularyEntry[];
      requestScope: string;
      targetCount: number;
    }) => {
      if (!client || !dailyFeature.enabled || !profile?.level || existingWords.length >= targetCount) {
        return existingWords;
      }

      try {
        const nextBatch = await loadFreshDailyVocabularyBatch({
          existingWords,
          count: targetCount - existingWords.length,
        });

        if (dailyScopeRef.current !== requestScope || nextBatch.length === 0) {
          return existingWords;
        }

        const nextWords = [...existingWords, ...nextBatch];
        dailyWordsRef.current = nextWords;
        setDailyWords(nextWords);
        persistDailyWords(profile.level, nextWords);
        return nextWords;
      } catch (topUpError) {
        console.error('Daily vocab top-up error:', topUpError);
        return existingWords;
      }
    },
    [client, dailyFeature.enabled, loadFreshDailyVocabularyBatch, persistDailyWords, profile?.level],
  );

  useEffect(() => {
    const fetchDaily = async () => {
      if (!user || !profile?.level) {
        setDailyWords([]);
        setDailyWordIndex(0);
        setDailyError(null);
        dailyScopeLoadedRef.current = null;
        return;
      }

      const requestScope = `${user.uid}:${profile.level}`;
      const isFirstLoadForScope = dailyScopeLoadedRef.current !== requestScope;
      const dailyDocId = getDailyVocabularyDocId(profile.level);
      const dailyDocKey = `${user.uid}_${dailyDocId}`.slice(0, 36);
      const dailyCacheKey = getDailyVocabularyCacheKey(profile.level);
      const legacyCacheKey = getLegacyDailyVocabularyCacheKey(profile.level);

      setDailyLoading(true);
      setDailyError(null);

      try {
        const cachedWords = localStorage.getItem(dailyCacheKey) ?? localStorage.getItem(legacyCacheKey);
        if (cachedWords) {
          const parsedCache = JSON.parse(cachedWords) as unknown;
          const parsedWords = sanitizeDailyVocabularyEntries(
            Array.isArray(parsedCache) ? (parsedCache as AIDailyVocabularyEntry[]) : [],
          );
          if (parsedWords.length > 0 || !client) {
            dailyWordsRef.current = parsedWords;
            setDailyWords(parsedWords);
            if (isFirstLoadForScope) {
              setDailyWordIndex(0);
              dailyScopeLoadedRef.current = requestScope;
            }
            persistDailyWords(profile.level, parsedWords);
            void topUpDailyVocabularyBuffer({
              existingWords: parsedWords,
              requestScope,
              targetCount: INITIAL_DAILY_BATCH_SIZE,
            });
            return;
          }
        }

        let storedPayloadRaw: unknown = null;
        try {
          const dailyDoc = await databases.getDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.dailyVocab, documentId: dailyDocKey });
          storedPayloadRaw = (dailyDoc as unknown as Record<string, unknown>).words;
        } catch { /* 404 = no doc yet */ }
        if (dailyScopeRef.current !== requestScope) {
          return;
        }

        if (storedPayloadRaw !== null) {
          const storedPayload = storedPayloadRaw as unknown;
          const storedWords = sanitizeDailyVocabularyEntries(parseJsonArray<AIDailyVocabularyEntry>(storedPayload));
          if (storedWords.length > 0 || !client) {
            dailyWordsRef.current = storedWords;
            setDailyWords(storedWords);
            if (isFirstLoadForScope) {
              setDailyWordIndex(0);
              dailyScopeLoadedRef.current = requestScope;
            }
            persistDailyWords(profile.level, storedWords);
            void topUpDailyVocabularyBuffer({
              existingWords: storedWords,
              requestScope,
              targetCount: INITIAL_DAILY_BATCH_SIZE,
            });
            return;
          }
        }

        if (!client || !dailyFeature.enabled) {
          dailyWordsRef.current = [];
          setDailyWords([]);
          setDailyWordIndex(0);
          return;
        }

        const initialWords = await loadFreshDailyVocabularyBatch({
          existingWords: [],
          count: INITIAL_DAILY_BATCH_SIZE,
        });
        if (dailyScopeRef.current !== requestScope) {
          return;
        }

        if (initialWords.length === 0) {
          setDailyWords([]);
          setDailyWordIndex(0);
          return;
        }

        dailyWordsRef.current = initialWords;
        setDailyWords(initialWords);
        setDailyWordIndex(0);
        dailyScopeLoadedRef.current = requestScope;
        persistDailyWords(profile.level, initialWords);

        // Keep Firestore limited to the initial batch for the day and store overflow locally.
        try {
          await databases.createDocument({
            databaseId: DATABASE_ID,
            collectionId: COLLECTIONS.dailyVocab,
            documentId: dailyDocKey,
            data: {
              userId: user.uid,
              date: dailyDocId,
              level: profile.level,
              words: stringifyJson(initialWords),
              generatedAt: new Date().toISOString(),
            },
            permissions: [Permission.read(Role.user(user.uid)), Permission.update(Role.user(user.uid))],
          }).catch(() => {
            // If doc already exists (race condition), try update instead
            return databases.updateDocument({
              databaseId: DATABASE_ID,
              collectionId: COLLECTIONS.dailyVocab,
              documentId: dailyDocKey,
              data: { words: stringifyJson(initialWords), generatedAt: new Date().toISOString() },
            });
          });
        } catch (persistError) {
          console.warn('Could not persist the initial daily vocabulary batch:', persistError);
        }
      } catch (loadError) {
        console.error('Daily vocab error:', loadError);
        setDailyError(formatProviderError(loadError));
      } finally {
        setDailyLoading(false);
      }
    };

    void fetchDaily();
  }, [
    client,
    dailyFeature.enabled,
    formatProviderError,
    loadFreshDailyVocabularyBatch,
    persistDailyWords,
    profile?.level,
    topUpDailyVocabularyBuffer,
    user,
  ]);

  const currentDailyWord = dailyWords[dailyWordIndex] ?? null;

  useEffect(() => {
    if (!client || !dailyFeature.enabled || dailyWords.length === 0 || dailyPrefetching) {
      return;
    }

    const prefetchThreshold = dailyWords.length - DAILY_PREFETCH_LOOKAHEAD;
    if (dailyWordIndex < prefetchThreshold) {
      return;
    }

    const prefetchSignature = `${dailyWords.length}:${prefetchThreshold}`;
    if (lastAutoPrefetchSignatureRef.current === prefetchSignature) {
      return;
    }

    lastAutoPrefetchSignatureRef.current = prefetchSignature;
    void appendDailyVocabularyBatch({ source: 'background' });
  }, [
    appendDailyVocabularyBatch,
    client,
    dailyFeature.enabled,
    dailyPrefetching,
    dailyWordIndex,
    dailyWords.length,
  ]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (queryStr.trim().length > 1 && !result && client && suggestionsFeature.enabled) {
        try {
          const generatedSuggestions = await generateWordSuggestions({ query: queryStr });
          if (Array.isArray(generatedSuggestions)) {
            setSuggestions(generatedSuggestions);
            setShowSuggestions(true);
          }
        } catch (suggestionError) {
          console.error('Suggestion error:', suggestionError);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [client, generateWordSuggestions, queryStr, result, suggestionsFeature.enabled]);

  const handleSearch = async (override?: string, depth = 0) => {
    const searchTerm = (override || queryStr).trim();
    if (!searchTerm) return;

    setLoading(true);
    setSearchedQuery(searchTerm);
    setResult(null);
    setError(null);
    setSpeechTip(null);
    setShowSuggestions(false);
    if (override) setQueryStr(override);
    if (depth === 0) setTranslatedFrom(null);

    try {
      let publicResult: SearchResult | null = null;

      // 1. PONS lookup (runs always when key is present)
      if (isPonsSearchConfigured(PONS_API_KEY)) {
        try {
          publicResult = await searchPons(searchTerm, PONS_API_KEY);
        } catch (e) {
          console.warn('PONS error:', e);
        }
      }

      // Validate PONS result: if the returned word shares no meaningful prefix with
      // what was typed (e.g. "avoid" → "adenoid"), treat it as a miss so the English
      // fallback path can correct it.
      if (publicResult && depth === 0 && !hasGermanChars(searchTerm) && !isPonsResultRelevant(searchTerm, publicResult.word)) {
        const germanWord = await translateEnToDe(searchTerm);
        if (germanWord) {
          setTranslatedFrom(searchTerm);
          await handleSearch(germanWord, 1);
          return;
        }
        publicResult = null;
      }

      // 2. PONS found it — show immediately, no AI call
      if (!publicResult) {
        publicResult = await searchFreeDictionary(searchTerm);
      }

      // 3. PONS missed — try free dictionary in parallel with AI enrichment

      // 4. Try AI enrichment — if it fails for any reason, fall back to whatever we have
      if (client) {
        try {
          const aiResult = await lookupDictionaryFallback({
            searchTerm,
            publicResult,
          });
          setResult(mergeDictionaryResult({ publicResult, aiResult }));
          return;
        } catch {
          // AI failed — fall through to show whatever non-AI data we have
        }
      }

      // 5. AI unavailable or failed — show free dictionary if we got it
      if (publicResult) {
        setResult(publicResult);
        return;
      }

      // 6. Last resort — Wiktionary via our language service
      try {
        const wiktionaryResult = await languageService.lookupWord({
          word: searchTerm,
          sourceLang: 'de',
          targetLang: 'en',
        });
        const firstTranslation =
          wiktionaryResult.translations[0]?.text ?? wiktionaryResult.definitions[0]?.text ?? '';
        if (firstTranslation) {
          setResult({
            word: wiktionaryResult.word,
            translation: firstTranslation,
            pronunciation: '',
            example: wiktionaryResult.examples[0]?.de ?? '',
            examples: wiktionaryResult.examples.map((e) => ({ german: e.de, english: e.en ?? '' })),
            synonyms: wiktionaryResult.synonyms.map((s) => s.text),
            antonyms: wiktionaryResult.antonyms.map((a) => a.text),
            grammar: wiktionaryResult.partOfSpeech[0] ?? 'word',
          });
          return;
        }
      } catch {
        // Wiktionary also failed — fall through to error
      }

      // 7. English → German fallback (only on first attempt, skip if word has German chars)
      if (depth === 0 && !hasGermanChars(searchTerm)) {
        const germanWord = await translateEnToDe(searchTerm);
        if (germanWord) {
          setTranslatedFrom(searchTerm);
          await handleSearch(germanWord, 1);
          return;
        }
      }

      setError('Word not found. Please check the spelling or try a different form.');
    } catch (searchError) {
      console.error('Dictionary lookup error:', searchError);
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleStar = async () => {
    if (!user || !result) return;
    const isStarred = starredWords.has(result.word);
    setAdding(true);

    try {
      const existingDocs = await databases.listDocuments({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.srsItems,
        queries: [Query.equal('userId', user.uid), Query.equal('word', result.word)],
      });

      if (isStarred) {
        await Promise.all(
          existingDocs.documents.map((entry) =>
            databases.updateDocument({
              databaseId: DATABASE_ID,
              collectionId: COLLECTIONS.srsItems,
              documentId: entry.$id,
              data: { isStarred: false },
            }),
          ),
        );

        const nextStarred = new Set(starredWords);
        nextStarred.delete(result.word);
        setStarredWords(nextStarred);
      } else {
        if (existingDocs.documents.length === 0) {
          await databases.createDocument({
            databaseId: DATABASE_ID,
            collectionId: COLLECTIONS.srsItems,
            documentId: ID.unique(),
            data: {
              userId: user.uid,
              word: result.word,
              translation: result.translation,
              example: result.example,
              pronunciation: result.pronunciation,
              nextReview: new Date().toISOString(),
              interval: SRS_INITIAL_INTERVAL,
              easeFactor: SRS_INITIAL_EASE,
              repetitionCount: 0,
              isStarred: true,
              createdAt: new Date().toISOString(),
            },
            permissions: [Permission.read(Role.user(user.uid)), Permission.write(Role.user(user.uid))],
          });
        } else {
          await Promise.all(
            existingDocs.documents.map((entry) =>
              databases.updateDocument({
                databaseId: DATABASE_ID,
                collectionId: COLLECTIONS.srsItems,
                documentId: entry.$id,
                data: {
                  translation: result.translation,
                  example: result.example,
                  pronunciation: result.pronunciation,
                  isStarred: true,
                },
              }),
            ),
          );
        }

        const nextStarred = new Set(starredWords);
        nextStarred.add(result.word);
        setStarredWords(nextStarred);

        confetti({
          particleCount: 40,
          spread: 50,
          origin: { y: 0.8 },
          colors: ['#fbbf24'],
        });
      }
    } catch (toggleError) {
      console.error('Error toggling star:', toggleError);
    } finally {
      setAdding(false);
    }
  };

  const playPronunciation = () => {
    if (!result) return;

    if (typeof window === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechTip('Pronunciation audio is not available on this browser or device.');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(result.word);
    utterance.lang = 'de-DE';
    utterance.volume = 1;
    utterance.rate = 0.95;
    utterance.onstart = () => {
      if (isLikelyMobileDevice()) {
        setSpeechTip("If it's quiet on mobile, raise your media volume and turn off silent or vibrate mode.");
      }
    };
    utterance.onerror = () => {
      setSpeechTip("If you can't hear the pronunciation on mobile, raise your media volume and turn off silent or vibrate mode.");
    };
    window.speechSynthesis.speak(utterance);
  };

  const handlePreviousDailyWord = () => {
    setDailyError(null);
    setDailyWordIndex((current) => Math.max(current - 1, 0));
  };

  const handleNextDailyWord = async () => {
    setDailyError(null);
    let nextIndex = -1;
    let needsMoreWords = false;

    setDailyWordIndex((current) => {
      nextIndex = current + 1;

      if (nextIndex < dailyWordsRef.current.length) {
        return nextIndex;
      }

      needsMoreWords = true;
      return current;
    });

    if (!needsMoreWords || !client || !dailyFeature.enabled) {
      return;
    }

    const appendedCount = await appendDailyVocabularyBatch({ source: 'manual' });

    if (appendedCount > 0 && nextIndex >= 0 && nextIndex < dailyWordsRef.current.length) {
      setDailyWordIndex(nextIndex);
    }
  };

  const canGoPrevious = dailyWordIndex > 0;
  const canGoNext = dailyWordIndex < dailyWords.length - 1 || Boolean(client && dailyFeature.enabled);

  const ponsExamples = buildFallbackDictionaryExamples(result);
  const ponsSynonyms = sanitizeDictionaryRelatedWords(result?.synonyms);
  const ponsAntonyms = sanitizeDictionaryRelatedWords(result?.antonyms);

  const freeSynonyms = wordDetail?.synonyms?.map((s) => s.text) ?? [];
  const freeAntonyms = wordDetail?.antonyms?.map((a) => a.text) ?? [];
  const freeExamples = wordDetail?.examples?.map((e) => ({ german: e.de, english: e.en ?? '' })) ?? [];

  const displaySynonyms = freeSynonyms.length > 0 ? freeSynonyms.slice(0, 6) : ponsSynonyms;
  const displayAntonyms = freeAntonyms.length > 0 ? freeAntonyms.slice(0, 6) : ponsAntonyms;
  const displayExamples = freeExamples.length > 0 ? freeExamples.slice(0, 3) : ponsExamples;

  return (
    <div className="mx-auto max-w-lg space-y-6 bg-[#FAF6EC] dark:bg-[#0E2547] min-h-screen p-5 pb-24">
      {/* Status bar spacer */}
      <div className="h-9" />

      <header className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="df-eyebrow mb-1">Wörterbuch</p>
            <h1 className="font-serif text-[32px] font-semibold tracking-[-0.02em] leading-none text-[#0E2547] dark:text-[#FAF6EC]">
              Deutsch<em className="text-[#C9A24E] not-italic">Flow</em>
            </h1>
          </div>
          <button
            onClick={() => setView?.('srs')}
            className="flex items-center gap-1.5 font-sans font-bold text-[11px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-[4px] bg-[rgba(201,162,78,0.18)] text-[#A8842F] dark:text-[#E0BC6B] border border-[rgba(201,162,78,0.40)]"
          >
            <Star size={10} fill="currentColor" /> {starredWords.size}
          </button>
        </div>

        {/* Tab row */}
        <div className="flex gap-2">
          <div className="flex items-center gap-1.5 rounded-full bg-[#0E2547] dark:bg-[#C9A24E] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FAF6EC] dark:text-[#0E2547]">
            <SearchIcon size={11} />
            Lexikon
          </div>
          {setView && (
            <button
              onClick={() => setView('phrasebook')}
              className="flex items-center gap-1.5 rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[rgba(250,246,236,0.04)] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] transition-colors"
            >
              <MessageSquareText size={11} />
              Redewendungen
            </button>
          )}
        </div>
      </header>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleSearch();
        }}
        className="group relative z-20"
      >
        <div className="flex overflow-hidden rounded-xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] transition-all group-focus-within:border-[rgba(201,162,78,0.60)]">
          <input
            type="text"
            value={queryStr}
            onChange={(event) => {
              setQueryStr(event.target.value);
              if (result) setResult(null);
            }}
            onFocus={() => queryStr.trim().length > 1 && suggestions.length > 0 && setShowSuggestions(true)}
            placeholder="Auf Deutsch oder Englisch suchen..."
            className="flex-1 bg-transparent px-4 py-3.5 text-base font-medium text-[#0E2547] dark:text-[#FAF6EC] placeholder:text-[rgba(14,37,71,0.30)] dark:placeholder:text-[rgba(250,246,236,0.30)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center bg-[#C9A24E] px-5 text-[#0E2547] transition-colors hover:bg-[#E0BC6B] disabled:opacity-50"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <SearchIcon size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {showSuggestions && suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-1"
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={`${suggestion}-${index}`}
                  type="button"
                  onClick={() => {
                    void handleSearch(suggestion);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-[rgba(201,162,78,0.06)]"
                >
                  <Sparkles size={12} className="text-[#C9A24E]" />
                  <span className="font-serif text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">{suggestion}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {error && (
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-[#B3232A]">{error}</p>
      )}

      {translatedFrom && result && (
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
          Übersetzt aus dem Englischen: {translatedFrom}
        </p>
      )}

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="group space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-5 transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <h4 className="font-serif text-[28px] font-semibold tracking-[-0.02em] leading-none text-[#0E2547] dark:text-[#FAF6EC]">
                  {searchedQuery}
                </h4>
                <aside className="flex flex-wrap items-center gap-3">
                  {result.pronunciation && (
                    <p className="font-mono text-sm text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                      {result.pronunciation}
                    </p>
                  )}
                  {result.word !== (searchedQuery || result.word) && (
                    <p className="font-serif text-sm font-medium italic text-[#C9A24E]">
                      {result.word}
                    </p>
                  )}
                </aside>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    void toggleStar();
                  }}
                  disabled={adding}
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full border transition-all',
                    starredWords.has(result.word)
                      ? 'border-[rgba(201,162,78,0.5)] bg-[rgba(201,162,78,0.12)] text-[#C9A24E]'
                      : 'border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]',
                  )}
                >
                  <Star size={16} fill={starredWords.has(result.word) ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={playPronunciation}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C9A24E] text-[#0E2547] transition-all hover:bg-[#E0BC6B] active:scale-90"
                >
                  <Volume2 size={16} />
                </button>
              </div>
            </div>

            {speechTip && (
              <p className="text-xs font-medium text-[#C9A24E]">
                {speechTip}
              </p>
            )}

            <div className="space-y-4 border-t border-[rgba(14,37,71,0.06)] dark:border-[rgba(250,246,236,0.06)] pt-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 sm:text-base">
                    {result.translation}
                  </p>
                  <span className="rounded bg-slate-50 px-1.5 py-0.5 text-[9px] font-bold tracking-widest text-slate-400 dark:bg-slate-800 dark:text-slate-600">
                    {result.grammar}
                  </span>
                </div>
              </div>

              {displaySynonyms.length > 0 && (
                <div className="space-y-2 border-t border-slate-50 pt-3 dark:border-slate-800/50">
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Synonyms
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {displaySynonyms.map((synonym) => (
                      <span
                        key={synonym}
                        className="rounded-full bg-slate-50 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      >
                        {synonym}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {displayAntonyms.length > 0 && (
                <div className="space-y-2 border-t border-slate-50 pt-3 dark:border-slate-800/50">
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Antonyms
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {displayAntonyms.map((antonym) => (
                      <span
                        key={antonym}
                        className="rounded-full bg-slate-50 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      >
                        {antonym}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {displayExamples.length > 0 && (
                <div className="space-y-2 border-t border-slate-50 pt-3 dark:border-slate-800/50">
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Examples
                  </p>
                  <div className="space-y-2">
                    {displayExamples.map((example, index) => (
                      <div key={`${example.german}-${index}`} className="space-y-0.5">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {index + 1}. {example.german}
                        </p>
                        {example.english && (
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            [{example.english}]
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="space-y-6">
        <div className="flex items-center gap-4 px-1">
          <h3 className="text-[10px] font-bold uppercase tracking-widest leading-none text-slate-400 dark:text-slate-500">
            Daily Selection
          </h3>
          <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
        </div>

        {dailyError && (
          <p className="px-1 text-[10px] font-bold uppercase tracking-widest text-rose-500">{dailyError}</p>
        )}

        <div className="grid grid-cols-1 gap-3">
          {dailyLoading ? (
            <div className="flex flex-col items-center justify-center space-y-2 rounded-3xl border border-dashed border-slate-200 p-12 dark:border-slate-800">
              <Loader2 className="animate-spin text-slate-200 dark:text-slate-700" size={32} />
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300 dark:text-slate-600">
                Building Your Vocabulary Queue...
              </p>
            </div>
          ) : currentDailyWord ? (
            <div className="group space-y-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <p className="text-[8px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                    Level {profile?.level} vocabulary
                  </p>
                  {dailyPrefetching && (
                    <Loader2 size={12} className="animate-spin text-indigo-500 dark:text-indigo-400" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePreviousDailyWord}
                    disabled={!canGoPrevious}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-all hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => {
                      void handleNextDailyWord();
                    }}
                    disabled={!canGoNext || dailyLoading}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white transition-all hover:bg-black disabled:cursor-not-allowed disabled:bg-slate-200 dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:disabled:bg-slate-700"
                  >
                    {dailyPrefetching && dailyWordIndex >= dailyWords.length - 1 ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <ChevronRight size={16} />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div>
                    <h4
                      onClick={() => {
                        void handleSearch(currentDailyWord.word);
                      }}
                      className="cursor-pointer text-xl font-black uppercase tracking-tight text-slate-800 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                    >
                      {currentDailyWord.word}
                    </h4>
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-slate-400 dark:text-slate-500">{currentDailyWord.translation}</p>
                      <span className="rounded bg-slate-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:bg-slate-800 dark:text-slate-600">
                        {currentDailyWord.pos}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setQueryStr(currentDailyWord.word);
                    void handleSearch(currentDailyWord.word);
                  }}
                  className={cn(
                    'rounded-lg p-2 transition-all hover:bg-slate-50 dark:hover:bg-slate-800',
                    starredWords.has(currentDailyWord.word)
                      ? 'text-amber-500'
                      : 'text-slate-200 hover:text-amber-500 dark:text-slate-700',
                  )}
                >
                  <Star size={16} fill={starredWords.has(currentDailyWord.word) ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-50 pt-2 dark:border-slate-800/50">
                {currentDailyWord.synonyms?.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[8px] font-black uppercase tracking-widest text-emerald-600/50 dark:text-emerald-500/30">
                      Synonyms
                    </p>
                    <div className="flex gap-2">
                      {currentDailyWord.synonyms.map((synonym) => (
                        <button
                          key={synonym}
                          onClick={() => void handleSearch(synonym)}
                          className="rounded-full bg-emerald-50/50 px-2 py-0.5 text-[10px] font-bold text-slate-500 transition-colors hover:bg-emerald-100 hover:text-emerald-700 dark:bg-emerald-900/10 dark:text-slate-400 dark:hover:bg-emerald-900/30 dark:hover:text-emerald-300"
                        >
                          {synonym}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentDailyWord.antonyms?.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[8px] font-black uppercase tracking-widest text-rose-600/50 dark:text-rose-500/30">
                      Antonyms
                    </p>
                    <div className="flex gap-2">
                      {currentDailyWord.antonyms.map((antonym) => (
                        <button
                          key={antonym}
                          onClick={() => void handleSearch(antonym)}
                          className="rounded-full bg-rose-50/50 px-2 py-0.5 text-[10px] font-bold text-slate-500 transition-colors hover:bg-rose-100 hover:text-rose-700 dark:bg-rose-900/10 dark:text-slate-400 dark:hover:bg-rose-900/30 dark:hover:text-rose-300"
                        >
                          {antonym}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : !dailyFeature.enabled ? (
            <AIProviderGate feature="daily_vocabulary" />
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-200 p-10 text-center text-sm font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
              No daily vocabulary is available yet. Try again in a moment.
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-8 dark:border-slate-800">
        {DAILY_SUGGESTIONS.map((word) => (
          <button
            key={word}
            onClick={() => {
              void handleSearch(word);
            }}
            className="group rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition-all hover:border-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-400"
          >
            <p className="mb-1 text-[9px] font-bold uppercase tracking-widest leading-none text-slate-300 dark:text-slate-600">
              Suggestion
            </p>
            <p className="text-sm font-bold tracking-tight text-slate-700 group-hover:text-slate-950 dark:text-slate-200 dark:group-hover:text-white">
              {word}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
