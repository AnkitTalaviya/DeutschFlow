import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, Volume2, Loader2, Book, Check, Sparkles, Star } from 'lucide-react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import confetti from 'canvas-confetti';

import { db } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { SRS_INITIAL_EASE, SRS_INITIAL_INTERVAL } from '../constants';
import { cn } from '../lib/utils';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAIClient } from '../hooks/useAIClient';
import { AIProviderGate } from './AIProviderGate';
import type { AIDailyVocabularyEntry, AIDictionaryEntry } from '../lib/ai/types';

type SearchResult = AIDictionaryEntry;

export function DictionarySearch() {
  const { user, profile } = useAuth();
  const { client, getFeatureAvailability, formatProviderError } = useAIProvider();
  const { generateDailyVocabulary, generateWordSuggestions, lookupDictionaryFallback } = useAIClient();
  const [queryStr, setQueryStr] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [resultSource, setResultSource] = useState<'public' | 'ai' | null>(null);
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dailyWords, setDailyWords] = useState<AIDailyVocabularyEntry[]>([]);
  const [dailyLoading, setDailyLoading] = useState(false);
  const [starredWords, setStarredWords] = useState<Set<string>>(new Set());
  const dictionaryFeature = getFeatureAvailability('dictionary_ai');
  const dailyFeature = getFeatureAvailability('daily_vocabulary');
  const suggestionsFeature = getFeatureAvailability('word_suggestions');

  useEffect(() => {
    if (!user) return;

    const fetchStarred = async () => {
      const starredQuery = query(collection(db, `users/${user.uid}/srs_items`));
      const snapshot = await getDocs(starredQuery);
      const starred = new Set(snapshot.docs.map((entry) => entry.data().word as string));
      setStarredWords(starred);
    };

    void fetchStarred();
  }, [user]);

  useEffect(() => {
    const fetchDaily = async () => {
      if (!user || !profile?.level) return;

      const todayLabel = new Date().toDateString();
      const dailyDocId = todayLabel.replace(/\s/g, '_');
      const dailyDocRef = doc(db, `users/${user.uid}/daily_vocab`, dailyDocId);
      const dailyCacheKey = `daily_vocab_${todayLabel}_${profile.level}`;

      setDailyLoading(true);

      try {
        const dailySnapshot = await getDoc(dailyDocRef);

        if (dailySnapshot.exists()) {
          const words = dailySnapshot.data().words as AIDailyVocabularyEntry[];
          setDailyWords(words);
          localStorage.setItem(dailyCacheKey, JSON.stringify(words));
          return;
        }

        const cachedWords = localStorage.getItem(dailyCacheKey);
        if (cachedWords && !client) {
          setDailyWords(JSON.parse(cachedWords) as AIDailyVocabularyEntry[]);
          return;
        }

        if (!client) {
          setDailyWords([]);
          return;
        }

        const generatedWords = await generateDailyVocabulary({
          level: profile.level,
        });

        if (Array.isArray(generatedWords)) {
          setDailyWords(generatedWords);
          await setDoc(dailyDocRef, {
            date: dailyDocId,
            level: profile.level,
            words: generatedWords,
            createdAt: serverTimestamp(),
          });
          localStorage.setItem(dailyCacheKey, JSON.stringify(generatedWords));
        }
      } catch (dailyError) {
        console.error('Daily vocab error:', dailyError);
      } finally {
        setDailyLoading(false);
      }
    };

    void fetchDaily();
  }, [client, generateDailyVocabulary, profile?.level, user]);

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

  const handleSearch = async (override?: string) => {
    const searchTerm = (override || queryStr).trim();
    if (!searchTerm) return;

    setLoading(true);
    setResult(null);
    setResultSource(null);
    setError(null);
    setShowSuggestions(false);
    if (override) setQueryStr(override);

    try {
      let apiData: SearchResult | null = null;

      try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/de/${searchTerm.toLowerCase()}`);
        if (response.ok) {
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
          const primaryDefinition = primaryMeaning?.definitions?.[0];
          const definitionAsTranslation = primaryDefinition?.definition || '';
          const exampleSentence =
            primaryMeaning?.definitions?.find((definition) => Boolean(definition.example))?.example || '';

          apiData = {
            word: entry.word || searchTerm,
            translation: definitionAsTranslation || 'Public dictionary definition available',
            pronunciation: entry.phonetic || entry.phonetics?.[0]?.text || '',
            example: exampleSentence || 'No example available from the public dictionary source.',
            grammar: primaryMeaning?.partOfSpeech || 'Word',
          };
        }
      } catch (publicError) {
        console.warn('Third-party API failed, falling back to AI', publicError);
      }

      if (!client) {
        if (apiData) {
          setResult(apiData);
          setResultSource('public');
          return;
        }

        setError(
          'This word was not found in the public dictionary source. Connect Gemini, OpenAI, or Anthropic for broader dictionary lookups.',
        );
        return;
      }

      try {
        const aiResult = await lookupDictionaryFallback({
          searchTerm,
          publicResult: apiData,
        });

        setResult({
          word: apiData?.word || aiResult.word,
          translation: aiResult.translation || apiData?.translation || 'No translation available.',
          pronunciation: aiResult.pronunciation || apiData?.pronunciation || '',
          example: aiResult.example || apiData?.example || '',
          grammar: aiResult.grammar || apiData?.grammar || 'Word',
        });
        setResultSource('ai');
      } catch (aiError) {
        if (apiData) {
          setResult(apiData);
          setResultSource('public');
          setError('AI enrichment is unavailable right now, so only the public dictionary result is shown.');
        } else {
          setError(formatProviderError(aiError));
        }
      }
    } catch (searchError) {
      console.error('Dictionary lookup error:', searchError);
      setError(searchError instanceof Error ? searchError.message : 'Failed to look up the word.');
    } finally {
      setLoading(false);
    }
  };

  const toggleStar = async () => {
    if (!user || !result) return;
    const isStarred = starredWords.has(result.word);
    setAdding(true);

    try {
      if (isStarred) {
        const starredQuery = query(collection(db, `users/${user.uid}/srs_items`), where('word', '==', result.word));
        const snapshot = await getDocs(starredQuery);
        const deletePromises = snapshot.docs.map((entry) =>
          deleteDoc(doc(db, `users/${user.uid}/srs_items`, entry.id)),
        );
        await Promise.all(deletePromises);

        const nextStarred = new Set(starredWords);
        nextStarred.delete(result.word);
        setStarredWords(nextStarred);
      } else {
        await addDoc(collection(db, `users/${user.uid}/srs_items`), {
          word: result.word,
          translation: result.translation,
          example: result.example,
          pronunciation: result.pronunciation,
          nextReview: new Date().toISOString(),
          interval: SRS_INITIAL_INTERVAL,
          easeFactor: SRS_INITIAL_EASE,
          repetitionCount: 0,
          isStarred: true,
          createdAt: serverTimestamp(),
        });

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
    const utterance = new SpeechSynthesisUtterance(result.word);
    utterance.lang = 'de-DE';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="mx-auto max-w-lg space-y-8 p-4 pb-24 transition-colors duration-300 sm:p-6">
      <header className="space-y-2">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-black leading-none tracking-tight text-slate-900 dark:text-white">Lexikon</h1>
          <div className="flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-white shadow-sm dark:bg-indigo-600">
            <Star size={10} fill="currentColor" /> {starredWords.size} Starred
          </div>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-widest leading-none text-slate-400 dark:text-slate-500">
          Public dictionary + optional AI
        </p>
      </header>

      {!dictionaryFeature.enabled && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          AI enrichments are off right now. Public dictionary lookups still work when the third-party source has the word.
        </div>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleSearch();
        }}
        className="group relative z-20"
      >
        <div className="flex overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm transition-all group-focus-within:border-indigo-600 group-focus-within:bg-white dark:border-slate-700 dark:bg-slate-800 dark:group-focus-within:border-indigo-400 dark:group-focus-within:bg-slate-900">
          <input
            type="text"
            value={queryStr}
            onChange={(event) => {
              setQueryStr(event.target.value);
              if (result) setResult(null);
            }}
            onFocus={() => queryStr.trim().length > 1 && suggestions.length > 0 && setShowSuggestions(true)}
            placeholder="Search word..."
            className="flex-1 bg-transparent p-4 text-lg font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none dark:text-white dark:placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center bg-slate-900 px-6 text-white transition-colors hover:bg-black disabled:bg-slate-200 dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:disabled:bg-slate-800"
          >
            {loading ? <Loader2 size={20} className="animate-spin text-slate-400" /> : <SearchIcon size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {showSuggestions && suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-slate-700 dark:bg-slate-900"
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={`${suggestion}-${index}`}
                  type="button"
                  onClick={() => {
                    void handleSearch(suggestion);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Sparkles size={12} className="text-indigo-400 dark:text-indigo-500" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{suggestion}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {error && (
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-rose-500">{error}</p>
      )}

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-indigo-500/5 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="space-y-8 p-6 sm:p-8">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h2 className="pr-4 text-3xl leading-none font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    {result.word}
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-100 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      {result.grammar}
                    </span>
                    <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      <Check size={10} strokeWidth={4} /> {resultSource === 'ai' ? 'AI Enriched' : 'Public Source'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      void toggleStar();
                    }}
                    disabled={adding}
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-xl border transition-all',
                      starredWords.has(result.word)
                        ? 'border-amber-100 bg-amber-50 text-amber-500 dark:border-amber-900/50 dark:bg-amber-900/30 dark:text-amber-400'
                        : 'border-slate-100 bg-white text-slate-200 hover:text-amber-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-700 dark:hover:text-amber-400',
                    )}
                  >
                    <Star size={24} fill={starredWords.has(result.word) ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={playPronunciation}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 shadow-sm transition-all hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50"
                  >
                    <Volume2 size={24} />
                  </button>
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Translation
                  </p>
                  <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    {result.translation}
                  </p>
                  <p className="mt-2 inline-block rounded bg-indigo-50 px-2 py-1 font-mono text-xs text-indigo-400 dark:bg-indigo-900/20 dark:text-indigo-500">
                    {result.pronunciation}
                  </p>
                </div>

                <div className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="absolute right-0 top-0 p-4 opacity-[0.05] dark:opacity-[0.1]">
                    <Book size={40} className="dark:text-white" />
                  </div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Usage Example
                  </p>
                  <p className="text-base leading-snug font-bold text-slate-800 dark:text-slate-100 sm:text-lg">
                    "{result.example}"
                  </p>
                </div>
              </div>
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

        <div className="grid grid-cols-1 gap-3">
          {dailyLoading ? (
            <div className="flex flex-col items-center justify-center space-y-2 rounded-3xl border border-dashed border-slate-200 p-12 dark:border-slate-800">
              <Loader2 className="animate-spin text-slate-200 dark:text-slate-700" size={32} />
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300 dark:text-slate-600">
                Generating Vocabulary...
              </p>
            </div>
          ) : dailyWords.length > 0 ? (
            dailyWords.map((word, index) => (
              <div
                key={`${word.word}-${index}`}
                className="group space-y-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-[9px] font-bold text-slate-300">0{index + 1}</div>
                    <div>
                      <h4
                        onClick={() => {
                          void handleSearch(word.word);
                        }}
                        className="cursor-pointer text-xl font-black uppercase tracking-tight text-slate-800 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                      >
                        {word.word}
                      </h4>
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold text-slate-400 dark:text-slate-500">{word.translation}</p>
                        <span className="rounded bg-slate-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:bg-slate-800 dark:text-slate-600">
                          {word.pos}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setQueryStr(word.word);
                      void handleSearch(word.word);
                    }}
                    className={cn(
                      'rounded-lg p-2 transition-all hover:bg-slate-50 dark:hover:bg-slate-800',
                      starredWords.has(word.word)
                        ? 'text-amber-500'
                        : 'text-slate-200 hover:text-amber-500 dark:text-slate-700',
                    )}
                  >
                    <Star size={16} fill={starredWords.has(word.word) ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-50 pt-2 dark:border-slate-800/50">
                  {word.synonyms?.length > 0 && (
                    <div className="space-y-1">
                      <p className="text-[8px] font-black uppercase tracking-widest text-emerald-600/50 dark:text-emerald-500/30">
                        Synonyms
                      </p>
                      <div className="flex gap-2">
                        {word.synonyms.map((synonym) => (
                          <span
                            key={synonym}
                            className="rounded-full bg-emerald-50/50 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-emerald-900/10 dark:text-slate-400"
                          >
                            {synonym}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {word.antonyms?.length > 0 && (
                    <div className="space-y-1">
                      <p className="text-[8px] font-black uppercase tracking-widest text-rose-600/50 dark:text-rose-500/30">
                        Antonyms
                      </p>
                      <div className="flex gap-2">
                        {word.antonyms.map((antonym) => (
                          <span
                            key={antonym}
                            className="rounded-full bg-rose-50/50 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-rose-900/10 dark:text-slate-400"
                          >
                            {antonym}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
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
        {['Krankenhaus', 'Vielleicht', 'Eichhörnchen', 'Fingerspitzengefühl'].map((word) => (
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
