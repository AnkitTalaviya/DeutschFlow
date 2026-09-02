import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Search as SearchIcon, Volume2, Loader2, Sparkles, Star, ChevronLeft, ChevronRight, MessageSquareText } from 'lucide-react';
import type { AppView } from '../types';
import { srsApi } from '../lib/api/index';
import confetti from 'canvas-confetti';

import { getDailyVocabularyCacheKey, getLegacyDailyVocabularyCacheKey } from '../lib/date';
import { buildGermanDictionaryQueryCandidates } from '../lib/dictionaryQueries';
import { useAuth } from '../hooks/useAuth';
import { cn } from '../lib/utils';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAIClient } from '../hooks/useAIClient';
import { isPonsSearchConfigured, searchPons } from '../lib/pons';
import { lookupLocal, type LocalLookup } from '../lib/search/localDictionary';
import { buildDailySelection } from '../lib/search/dailySelection';
import { languageService } from '../services/language';
import type { WordLookupResult } from '../services/language';
import type { AIDailyVocabularyEntry, AIDictionaryEntry, AIDictionaryExample } from '../lib/ai/types';
import { useFeatureToggle } from '../hooks/useAIFeatureToggles';
import { FeatureOffBanner } from './billing/FeatureOffBanner';
import { readContentCache, writeContentCache } from '../lib/content/contentCache';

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
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const { client, getFeatureAvailability, formatProviderError } = useAIProvider();
  const { generateWordSuggestions, lookupDictionaryFallback } = useAIClient();
  const [queryStr, setQueryStr] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  /**
   * Set when the answer came from the learner's own decks rather than the
   * network, so the result can say so and offer to look further.
   */
  const [localHit, setLocalHit] = useState<LocalLookup | null>(null);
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
  const vocabToggled = useFeatureToggle('dailyVocab');
  const dictLookupToggled = useFeatureToggle('dictionaryLookup');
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
      const cards = await srsApi.all();
      const starred = new Set(cards.filter((c) => c.isStarred).map((c) => c.word));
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

      /**
       * From the library, not from a model.
       *
       * The app knows exactly which words it teaches at each level, with their
       * meanings and parts of speech. Asking Gemini to invent a list of B1
       * nouns was doing that work a second time, worse, for credits — and it
       * only ran at all for learners who had configured a provider.
       *
       * The shape is unchanged, so everything downstream — the cache, the
       * prev/next navigation, starring, the tap-through to a full lookup —
       * carries on untouched.
       */
      const words = await buildDailySelection({
        level: profile.level,
        count,
        exclude: existingWords
          .slice(-excludeWordsLimit)
          .map(({ word }) => word)
          .filter(Boolean),
      });

      return sanitizeDailyVocabularyEntries(
        words,
        new Set(existingWords.map(({ word }) => normalizeDailyWordKey(word))),
      );
    },
    [profile?.level],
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
    /**
      * Only one gate left, and it is the only one that was ever about the
      * learner rather than the bill.
      *
      * This used to also require an AI client, the dailyVocab feature flag, the
      * per-feature credit toggle and a daily call budget. All four guarded
      * spend on a Gemini call that no longer happens — and `!client` meant
      * anyone who had never configured a provider saw no daily selection at
      * all, which is a strange fate for the one part of the app that is
      * supposed to turn up on its own every morning.
      */
    // The only two questions left. The level decides which words; the toggle is
    // the learner saying whether they want this section at all. Everything else
    // that used to be asked here — an AI client, a feature flag, a credit
    // toggle, a daily call budget — was about paying for a Gemini call that no
    // longer happens, and `!client` meant anyone without a provider configured
    // never saw a daily selection in the first place.
    if (!profile?.level || !vocabToggled) {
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
              ? t('dictionary.noFreshVocab')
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
    [formatProviderError, loadFreshDailyVocabularyBatch, persistDailyWords, profile?.level],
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
      if (!profile?.level || !vocabToggled || existingWords.length >= targetCount) {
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
    [loadFreshDailyVocabularyBatch, persistDailyWords, profile?.level, vocabToggled],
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

        if (!vocabToggled) {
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
      } catch (loadError) {
        console.error('Daily vocab error:', loadError);
        setDailyError(formatProviderError(loadError));
      } finally {
        setDailyLoading(false);
      }
    };

    void fetchDaily();
  }, [
    vocabToggled,
    formatProviderError,
    loadFreshDailyVocabularyBatch,
    persistDailyWords,
    profile?.level,
    topUpDailyVocabularyBuffer,
    user,
  ]);

  // Clear words immediately when the user turns off Daily Vocabulary in settings.
  useEffect(() => {
    if (!vocabToggled) {
      dailyWordsRef.current = [];
      setDailyWords([]);
      setDailyWordIndex(0);
      setDailyError(null);
    }
  }, [vocabToggled]);

  const currentDailyWord = dailyWords[dailyWordIndex] ?? null;

  useEffect(() => {
    if (dailyWords.length === 0 || dailyPrefetching) {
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

  const handleSearch = async (override?: string, depth = 0, skipLocal = false) => {
    const searchTerm = (override || queryStr).trim();
    if (!searchTerm) return;

    setLoading(true);
    setSearchedQuery(searchTerm);
    setResult(null);
    setLocalHit(null);
    setError(null);
    setSpeechTip(null);
    setShowSuggestions(false);
    if (override) setQueryStr(override);
    if (depth === 0) setTranslatedFrom(null);

    try {
      /**
       * 0. The app's own vocabulary, before any network call.
       *
       * A large share of what gets typed here is a word from a deck the learner
       * was revising minutes ago. Asking PONS, then a free dictionary API, then
       * Gemini for something already on the device costs a wait and a credit for
       * an answer we could give instantly and offline.
       *
       * A miss falls straight through to the chain below, unchanged. The
       * "search online" button on the result sets skipLocal, so nobody is stuck
       * with the short answer when they want the full one.
       */
      if (!skipLocal) {
        try {
          const local = await lookupLocal(searchTerm);
          if (local) {
            const { entry } = local;
            setLocalHit(local);
            setResult({
              word: entry.a ? `${entry.a} ${entry.w}` : entry.w,
              translation: entry.t,
              pronunciation: '',
              example: entry.ex ?? '',
              grammar: [
                local.partOfSpeech,
                entry.p ? `Plural: ${entry.p}` : null,
                entry.lv,
              ].filter(Boolean).join(' · '),
            });
            setLoading(false);
            return;
          }
        } catch (e) {
          // The index is a dynamic import; a failed chunk must not take the
          // dictionary down, only this shortcut.
          console.warn('Local dictionary lookup failed:', e);
        }
      }

      let publicResult: SearchResult | null = null;

      // 1. PONS lookup (runs whenever the server-side proxy is configured)
      if (isPonsSearchConfigured()) {
        try {
          publicResult = await searchPons(searchTerm);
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

      // 4. Try AI enrichment — check cache first, then call API
      if (client && dictLookupToggled) {
        const dictCacheKey = `dict-ai:${searchTerm.toLowerCase()}`;
        const cachedAI = readContentCache<AIDictionaryEntry>(dictCacheKey, 7 * 24 * 60 * 60 * 1000);
        if (cachedAI) {
          setResult(mergeDictionaryResult({ publicResult, aiResult: cachedAI }));
          return;
        }
        try {
          const aiResult = await lookupDictionaryFallback({
            searchTerm,
            publicResult,
          });
          writeContentCache(dictCacheKey, aiResult);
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

      setError(t('dictionary.notFound'));
    } catch (searchError) {
      console.error('Dictionary lookup error:', searchError);
      setError(t('dictionary.searchFailed'));
    } finally {
      setLoading(false);
    }
  };

  const toggleStar = async () => {
    if (!user || !result) return;
    const isStarred = starredWords.has(result.word);
    setAdding(true);

    try {
      const allCards = await srsApi.all();
      const existing = allCards.find((c) => c.word === result.word);

      if (isStarred) {
        if (existing) await srsApi.star(existing.id, false);
        const nextStarred = new Set(starredWords);
        nextStarred.delete(result.word);
        setStarredWords(nextStarred);
      } else {
        if (existing) {
          await srsApi.star(existing.id, true);
        } else {
          await srsApi.create({
            word: result.word,
            translation: result.translation,
            example: result.example,
            pronunciation: result.pronunciation,
            isStarred: true,
          });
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
      setSpeechTip(t('dictionary.speechTip'));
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

    if (!needsMoreWords) {
      return;
    }

    const appendedCount = await appendDailyVocabularyBatch({ source: 'manual' });

    if (appendedCount > 0 && nextIndex >= 0 && nextIndex < dailyWordsRef.current.length) {
      setDailyWordIndex(nextIndex);
    }
  };

  const canGoPrevious = dailyWordIndex > 0;
  // Always true now that the next batch is a local read rather than a call
  // that might not be affordable, permitted, or possible without a provider.
  const canGoNext = dailyWordIndex < dailyWords.length - 1 || dailyWords.length > 0;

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
    <div className="mx-auto max-w-lg space-y-8 p-4 pb-24 transition-colors duration-300 sm:p-6">
      <header className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-3xl font-black leading-none tracking-tight text-df-tx">{t('dictionary.title')}</h1>
            <p className="mt-1.5 text-sm font-medium text-df-tx4">{t('dictionary.subtitle')}</p>
          </div>
          {setView && (
            <button
              onClick={() => setView('starred')}
              className="flex items-center gap-1.5 rounded-full bg-df-s1 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-df-s3 dark:bg-df-coral dark:hover:bg-df-coral-dim"
            >
              <Star size={10} fill="currentColor" /> {t('dictionary.starredBadge', { count: starredWords.size })}
            </button>
          )}
        </div>

        {/* The "Dictionary" pill that used to sit here just repeated the
            heading. Its neighbour linked to the Phrasebook under a third name
            ("Real Life Scenarios"); it now carries that screen's own name. */}
        {setView && (
          <div className="flex gap-2">
            <button
              onClick={() => setView('phrasebook')}
              className="flex items-center gap-1.5 rounded-full border border-df-line bg-df-s1 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-df-tx3 transition-colors hover:border-df-coral hover:text-df-coral"
            >
              <MessageSquareText size={11} />
              {t('phrasebook.title')}
            </button>
          </div>
        )}
      </header>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleSearch();
        }}
        className="group relative z-20"
      >
        <div className="flex overflow-hidden rounded-2xl border border-df-line bg-df-s2 shadow-sm transition-all group-focus-within:border-df-coral group-focus-within:bg-white dark:group-focus-within:border-df-coral dark:group-focus-within:bg-df-s1">
          <input
            type="text"
            value={queryStr}
            onChange={(event) => {
              setQueryStr(event.target.value);
              if (result) setResult(null);
            }}
            onFocus={() => queryStr.trim().length > 1 && suggestions.length > 0 && setShowSuggestions(true)}
            placeholder={t('dictionary.searchPlaceholder')}
            className="flex-1 bg-transparent p-4 text-lg font-bold text-df-tx placeholder:text-df-tx4 focus:outline-none dark:placeholder:text-df-tx2"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center bg-df-s1 px-6 text-white transition-colors hover:bg-black disabled:bg-df-s3 dark:bg-df-coral dark:hover:bg-df-coral-dim dark:disabled:bg-df-s2"
          >
            {loading ? <Loader2 size={20} className="animate-spin text-df-tx4" /> : <SearchIcon size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {showSuggestions && suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-df-line p-1 shadow-xl bg-df-s1"
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={`${suggestion}-${index}`}
                  type="button"
                  onClick={() => {
                    void handleSearch(suggestion);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-df-s2 dark:hover:bg-df-s2"
                >
                  <Sparkles size={12} className="text-df-coral dark:text-df-coral" />
                  <span className="text-sm font-bold text-df-tx2">{suggestion}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {error && (
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-[#FF7A8A]">{error}</p>
      )}

      {translatedFrom && result && (
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-df-tx4">
          {t('dictionary.translatedFrom', { word: translatedFrom })}
        </p>
      )}

      {/*
        An answer from the learner's own decks says so, and offers the online
        lookup rather than replacing it. Silently showing a shorter entry would
        make the dictionary look like it had got worse; naming the source makes
        it a feature — this is a word they have already met.
      */}
      {localHit && result && (
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-df-mint">
            {localHit.decks.length > 0
              ? t('dictionary.fromYourDecks', { deck: localHit.decks[0] })
              : t('dictionary.fromYourVocabulary')}
          </span>
          <button
            type="button"
            onClick={() => void handleSearch(searchedQuery || queryStr, 0, true)}
            className="text-[10px] font-bold uppercase tracking-widest text-df-tx4 underline underline-offset-2 transition-colors hover:text-df-coral"
          >
            {t('dictionary.searchOnline')}
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="group space-y-4 rounded-2xl border border-df-line p-5 shadow-sm transition-all bg-df-s1"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <h4 className="text-xl font-black tracking-tight text-df-tx">
                  {searchedQuery}
                </h4>
                <aside className="flex flex-wrap items-center gap-3">
                  {result.pronunciation && (
                    <p className="font-mono text-sm text-df-coral">
                      {result.pronunciation}
                    </p>
                  )}
                  {result.word !== (searchedQuery || result.word) && (
                    <p className="text-sm font-semibold text-df-tx2">
                      {result.word}
                    </p>
                  )}
                </aside>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    void toggleStar();
                  }}
                  disabled={adding}
                  className={cn(
                    'rounded-lg p-2 transition-all hover:bg-df-s2 dark:hover:bg-df-s2',
                    starredWords.has(result.word)
                      ? 'text-df-amber'
                      : 'text-df-tx2 hover:text-df-amber text-df-tx4',
                  )}
                >
                  <Star size={18} fill={starredWords.has(result.word) ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={playPronunciation}
                  className="rounded-lg p-2 text-df-coral transition-all hover:bg-df-s2 dark:text-df-coral dark:hover:bg-df-s2"
                >
                  <Volume2 size={18} />
                </button>
              </div>
            </div>

            {speechTip && (
              <p className="text-xs font-medium text-df-amber">
                {speechTip}
              </p>
            )}

            <div className="space-y-4 border-t border-df-line pt-3 border-df-line/50">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-df-tx3 sm:text-base">
                    {result.translation}
                  </p>
                  <span className="rounded bg-df-s2 px-1.5 py-0.5 text-[9px] font-bold tracking-widest text-df-tx4">
                    {result.grammar}
                  </span>
                </div>
              </div>

              {displaySynonyms.length > 0 && (
                <div className="space-y-2 border-t border-df-line pt-3 border-df-line/50">
                  <p className="text-[8px] font-black uppercase tracking-widest text-df-tx4">
                    {t('dictionary.synonyms')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {displaySynonyms.map((synonym) => (
                      <span
                        key={synonym}
                        className="rounded-full bg-df-s2 px-2 py-0.5 text-[10px] font-bold text-df-tx3"
                      >
                        {synonym}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {displayAntonyms.length > 0 && (
                <div className="space-y-2 border-t border-df-line pt-3 border-df-line/50">
                  <p className="text-[8px] font-black uppercase tracking-widest text-df-tx4">
                    {t('dictionary.antonyms')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {displayAntonyms.map((antonym) => (
                      <span
                        key={antonym}
                        className="rounded-full bg-df-s2 px-2 py-0.5 text-[10px] font-bold text-df-tx3"
                      >
                        {antonym}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {displayExamples.length > 0 && (
                <div className="space-y-2 border-t border-df-line pt-3 border-df-line/50">
                  <p className="text-[8px] font-black uppercase tracking-widest text-df-tx4">
                    {t('dictionary.examples')}
                  </p>
                  <div className="space-y-2">
                    {displayExamples.map((example, index) => (
                      <div key={`${example.german}-${index}`} className="space-y-0.5">
                        <p className="text-sm font-semibold text-df-tx">
                          {index + 1}. {example.german}
                        </p>
                        {example.english && (
                          <p className="text-xs text-df-tx3">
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
          <h3 className="text-[10px] font-bold uppercase tracking-widest leading-none text-df-tx4">
            {t('dictionary.dailySelection')}
          </h3>
          <div className="h-px flex-1 bg-df-s2" />
        </div>

        {!vocabToggled && (
          <FeatureOffBanner feature="dailyVocab" />
        )}

        {vocabToggled && dailyError && (
          <div className="rounded-2xl bg-[#FF7A8A]/10 px-4 py-3 text-sm font-bold text-[#FF7A8A]">{dailyError}</div>
        )}

        <div className="grid grid-cols-1 gap-3">
          {dailyLoading ? (
            <div className="flex flex-col items-center justify-center space-y-2 rounded-3xl border border-dashed border-df-line-soft p-12">
              <Loader2 className="animate-spin text-df-tx4" size={32} />
              <p className="text-[10px] font-bold uppercase tracking-widest text-df-tx4">
                {t('dictionary.buildingQueue')}
              </p>
            </div>
          ) : currentDailyWord ? (
            <div className="group space-y-4 rounded-2xl border border-df-line p-5 shadow-sm transition-all bg-df-s1">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <p className="text-[8px] font-black uppercase tracking-widest text-df-coral dark:text-df-coral">
                    {t('dictionary.levelVocab', { level: profile?.level })}
                  </p>
                  {dailyPrefetching && (
                    <Loader2 size={12} className="animate-spin text-df-coral dark:text-df-coral" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePreviousDailyWord}
                    disabled={!canGoPrevious}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-df-line text-df-tx3 transition-all hover:border-df-line hover:text-df-tx disabled:cursor-not-allowed disabled:opacity-40 dark:hover:text-white"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => {
                      void handleNextDailyWord();
                    }}
                    disabled={!canGoNext || dailyLoading}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-df-s1 text-white transition-all hover:bg-black disabled:cursor-not-allowed disabled:bg-df-s3 dark:bg-df-coral dark:hover:bg-df-coral-dim dark:disabled:bg-df-s3"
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
                      className="cursor-pointer text-xl font-black uppercase tracking-tight text-df-tx transition-colors hover:text-df-coral dark:hover:text-df-coral"
                    >
                      {currentDailyWord.word}
                    </h4>
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-df-tx4">{currentDailyWord.translation}</p>
                      <span className="rounded bg-df-s2 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-df-tx4">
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
                    'rounded-lg p-2 transition-all hover:bg-df-s2 dark:hover:bg-df-s2',
                    starredWords.has(currentDailyWord.word)
                      ? 'text-df-amber'
                      : 'text-df-tx2 hover:text-df-amber text-df-tx4',
                  )}
                >
                  <Star size={16} fill={starredWords.has(currentDailyWord.word) ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-df-line pt-2 border-df-line/50">
                {currentDailyWord.synonyms?.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[8px] font-black uppercase tracking-widest text-df-mint/50 dark:text-df-mint/30">
                      {t('dictionary.synonyms')}
                    </p>
                    <div className="flex gap-2">
                      {currentDailyWord.synonyms.map((synonym) => (
                        <button
                          key={synonym}
                          onClick={() => void handleSearch(synonym)}
                          className="rounded-full bg-df-mint/10 px-2 py-0.5 text-[10px] font-bold text-df-tx3 transition-colors hover:bg-df-mint/10 hover:text-df-mint dark:hover:bg-df-mint/10 dark:hover:text-df-mint"
                        >
                          {synonym}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentDailyWord.antonyms?.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[8px] font-black uppercase tracking-widest text-df-rose/50 dark:text-df-rose/30">
                      {t('dictionary.antonyms')}
                    </p>
                    <div className="flex gap-2">
                      {currentDailyWord.antonyms.map((antonym) => (
                        <button
                          key={antonym}
                          onClick={() => void handleSearch(antonym)}
                          className="rounded-full bg-df-rose/10 px-2 py-0.5 text-[10px] font-bold text-df-tx3 transition-colors hover:bg-df-rose/10 hover:text-df-rose dark:hover:bg-df-rose/10 dark:hover:text-df-rose"
                        >
                          {antonym}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-df-line p-10 text-center text-sm font-medium text-df-tx3">
              {t('dictionary.noVocabYet')}
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 border-t border-df-line pt-8">
        {DAILY_SUGGESTIONS.map((word) => (
          <button
            key={word}
            onClick={() => {
              void handleSearch(word);
            }}
            className="group rounded-2xl border border-df-line p-4 text-left shadow-sm transition-all hover:border-df-coral bg-df-s1 dark:hover:border-df-coral"
          >
            <p className="mb-1 text-[9px] font-bold uppercase tracking-widest leading-none text-df-tx4">
              {t('dictionary.suggestion')}
            </p>
            <p className="text-sm font-bold tracking-tight text-df-tx2 group-hover:text-df-tx dark:group-hover:text-white">
              {word}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
