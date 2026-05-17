import { type ComponentType, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import {
  Sparkles,
  Wand2,
  ArrowRight,
  Loader2,
  ChevronDown,
  ListChecks,
  GraduationCap,
  Type as TypeIcon,
  PlusCircle,
  Volume2,
  Bookmark,
  BookmarkCheck,
  X,
  AlignCenter,
  AlignJustify,
  AlignLeft,
  RotateCcw,
  Star,
} from 'lucide-react';
import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, Role } from '../lib/appwrite';
import { parseJsonArray, stringifyJson } from '../lib/appwrite/json';
import { useAuth } from '../hooks/useAuth';
import { cn } from '../lib/utils';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAIClient } from '../hooks/useAIClient';
import { useSRSDeck } from '../hooks/useSRSDeck';
import { AIProviderGate } from './AIProviderGate';
import { buildDisplayWord } from '../lib/srs/defaults';
import { LEARN_STORY_INTENT_KEY } from '../lib/learn/activityIntents';
import { claimDailyReward, recordActivity } from '../lib/progress/activityRewards';
import { useLearningSession } from '../hooks/useLearningSession';
import type { AIStoryFocusWord, AIStoryResult, AIWordEnrichment } from '../lib/ai/types';
import type { SRSItem } from '../types';

type StoryLength = 'short' | 'medium' | 'long';
type StoryTextSize = 'text-lg' | 'text-xl' | 'text-2xl' | 'text-3xl';
type StoryTextAlign = 'left' | 'center' | 'justify';

const REVIEW_STORY_WORD_LIMIT = 5;

const STORY_TEXT_SIZE_OPTIONS: Array<{ label: string; value: StoryTextSize }> = [
  { label: 'S', value: 'text-lg' },
  { label: 'M', value: 'text-xl' },
  { label: 'L', value: 'text-2xl' },
  { label: 'XL', value: 'text-3xl' },
];

const STORY_TEXT_ALIGN_OPTIONS: Array<{
  icon: ComponentType<{ size: number }>;
  label: string;
  value: StoryTextAlign;
}> = [
  { icon: AlignLeft, label: 'Left', value: 'left' },
  { icon: AlignCenter, label: 'Center', value: 'center' },
  { icon: AlignJustify, label: 'Justify', value: 'justify' },
];

const STORY_TEXT_ALIGN_CLASS: Record<StoryTextAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  justify: 'text-justify',
};

function normalizeStoredStory(raw: Record<string, unknown>): AIStoryResult {
  return {
    title: typeof raw.title === 'string' ? raw.title : '',
    content: typeof raw.content === 'string' ? raw.content : '',
    translation: typeof raw.translation === 'string' ? raw.translation : '',
    vocabulary: parseJsonArray<AIStoryResult['vocabulary'][number]>(raw.vocabulary),
    grammar: parseJsonArray<AIStoryResult['grammar'][number]>(raw.grammar),
  };
}

function getReviewReason(item: SRSItem): AIStoryFocusWord['reason'] {
  if (item.status === 'learn_again' && item.isStarred) {
    return 'learn_again_starred';
  }

  return item.status === 'learn_again' ? 'learn_again' : 'starred';
}

function buildReviewCards(items: SRSItem[]) {
  const seen = new Set<string>();

  return [...items]
    .filter((item) => item.status === 'learn_again' || item.isStarred)
    .sort((left, right) => {
      const leftLearnAgain = left.status === 'learn_again' ? 1 : 0;
      const rightLearnAgain = right.status === 'learn_again' ? 1 : 0;
      if (leftLearnAgain !== rightLearnAgain) {
        return rightLearnAgain - leftLearnAgain;
      }

      const mistakeDelta = (right.mistakeCount ?? 0) - (left.mistakeCount ?? 0);
      if (mistakeDelta !== 0) {
        return mistakeDelta;
      }

      const leftStarred = left.isStarred ? 1 : 0;
      const rightStarred = right.isStarred ? 1 : 0;
      if (leftStarred !== rightStarred) {
        return rightStarred - leftStarred;
      }

      return left.word.localeCompare(right.word, 'de', { sensitivity: 'base' });
    })
    .filter((item) => {
      const key = (item.normalizedWord || `${item.article ?? ''} ${item.word}`).trim().toLocaleLowerCase('de');
      if (seen.has(key)) {
        return false;
      }

      seen.add(key);
      return true;
    })
    .slice(0, REVIEW_STORY_WORD_LIMIT);
}

function mapCardToFocusWord(item: SRSItem): AIStoryFocusWord {
  const primaryExample = item.examples?.find((example) => example.de.trim())?.de ?? item.example ?? '';

  return {
    word: buildDisplayWord(item.word, item.article),
    translation: item.translation,
    example: primaryExample,
    reason: getReviewReason(item),
    mistakeCount: item.mistakeCount,
  };
}

export function AIStoryGenerator() {
  const { t } = useTranslation();
  const { profile, user } = useAuth();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { enrichWord, generateStory: generateStoryFromProvider } = useAIClient();
  const { items: srsItems, loading: srsLoading, upsertCard } = useSRSDeck();
  const ls = useLearningSession();
  // Track when the story appeared so we can validate reading time
  const storyShownAtRef = useRef<number | null>(null);
  const [topic, setTopic] = useState('');
  const [length, setLength] = useState<StoryLength>('short');
  const [story, setStory] = useState<AIStoryResult | null>(null);
  const [activeFocusWords, setActiveFocusWords] = useState<AIStoryFocusWord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState<StoryTextSize>('text-xl');
  const [textAlign, setTextAlign] = useState<StoryTextAlign>('left');
  const [selection, setSelection] = useState<{ text: string; x: number; y: number } | null>(null);
  const [savingWord, setSavingWord] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [savedStories, setSavedStories] = useState<AIStoryResult[]>([]);
  const [autoGenerateFromIntent, setAutoGenerateFromIntent] = useState(false);
  const storyFeature = getFeatureAvailability('story_generation');
  const storyWordFeature = getFeatureAvailability('story_word_enrichment');
  const reviewCards = useMemo(() => buildReviewCards(srsItems), [srsItems]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const rawIntent = window.sessionStorage.getItem(LEARN_STORY_INTENT_KEY);
    if (!rawIntent) {
      return;
    }

    window.sessionStorage.removeItem(LEARN_STORY_INTENT_KEY);

    try {
      const intent = JSON.parse(rawIntent) as { title?: string; topic?: string; level?: string };
      const intentTopic = [intent.title, intent.topic].filter(Boolean).join(': ');
      if (intentTopic) {
        setTopic(intentTopic);
      }
      setLength('short');
      setAutoGenerateFromIntent(Boolean(intentTopic));
    } catch {
      setTopic('');
    }
  }, []);

  useEffect(() => {
    const fetchStories = async () => {
      if (!user) return;

      try {
        const result = await databases.listDocuments({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.savedStories,
          queries: [Query.equal('userId', user.uid), Query.orderDesc('createdAt'), Query.limit(50)],
        });
        const fetched = result.documents.map((d) => normalizeStoredStory(d as unknown as Record<string, unknown>));
        setSavedStories(fetched);
      } catch (err) {
        console.error('Error fetching saved stories:', err);
      }
    };

    void fetchStories();
  }, [user]);

  const toggleSaveStory = async () => {
    if (!story || !user) return;
    const isSaved = savedStories.some((saved) => saved.title === story.title);

    try {
      if (isSaved) {
        setSavedStories((prev) => prev.filter((saved) => saved.title !== story.title));
        const toDelete = await databases.listDocuments({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.savedStories,
          queries: [Query.equal('userId', user.uid), Query.equal('title', story.title), Query.limit(10)],
        });
        await Promise.all(
          toDelete.documents.map((d) =>
            databases.deleteDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.savedStories, documentId: d.$id }),
          ),
        );
      } else {
        const newStory = {
          ...story,
          createdAt: new Date().toISOString(),
          level: profile?.level || 'A1',
        };
        setSavedStories((prev) => [newStory, ...prev]);
        await databases.createDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.savedStories,
          documentId: ID.unique(),
          data: {
            ...newStory,
            userId: user.uid,
            vocabulary: stringifyJson(newStory.vocabulary),
            grammar: stringifyJson(newStory.grammar),
          },
          permissions: [Permission.read(Role.user(user.uid)), Permission.delete(Role.user(user.uid))],
        });
      }
    } catch (err) {
      console.error('Error toggling story save:', err);
    }
  };

  const playStoryAudio = () => {
    if (!story || isReading) return;
    setIsReading(true);
    const utterance = new SpeechSynthesisUtterance(story.content);
    utterance.lang = 'de-DE';
    utterance.rate = 0.9;
    utterance.onend = () => setIsReading(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopAudio = () => {
    window.speechSynthesis.cancel();
    setIsReading(false);
  };

  const handleTextSelection = () => {
    if (!storyWordFeature.enabled) {
      setSelection(null);
      return;
    }

    const currentSelection = window.getSelection();
    const selectedText = currentSelection?.toString().trim();

    if (selectedText && selectedText.length > 0 && selectedText.length < 50) {
      const range = currentSelection?.getRangeAt(0);
      const rect = range?.getBoundingClientRect();

      if (rect) {
        setSelection({
          text: selectedText,
          x: rect.left + rect.width / 2,
          y: rect.top - 50,
        });
      }
    } else {
      setSelection(null);
    }
  };

  const saveSelectedWord = async () => {
    if (!selection || !user || !profile) return;

    if (!storyWordFeature.enabled) {
      openSetup(storyWordFeature.setupMode);
      return;
    }

    setSavingWord(true);

    try {
      const response = await enrichWord({
        word: selection.text,
        level: profile.level,
      });

      const safeResponse: AIWordEnrichment = {
        translation: response.translation,
        pronunciation: response.pronunciation,
        example: response.example,
      };

      await upsertCard({
        word: selection.text,
        translation: safeResponse.translation,
        pronunciation: safeResponse.pronunciation,
        example: safeResponse.example,
        isStarred: true,
      });

      setSelection(null);
    } catch (err) {
      console.error('Error saving word:', err);
      setError(formatProviderError(err));
    } finally {
      setSavingWord(false);
    }
  };

  const generateStory = async () => {
    if (!profile || !user) return;

    if (!storyFeature.enabled) {
      openSetup(storyFeature.setupMode);
      return;
    }

    const focusWords = reviewCards.map(mapCardToFocusWord);

    setLoading(true);
    setStory(null);
    setError(null);

    try {
      const data = await generateStoryFromProvider({
        level: profile.level,
        topic: topic.trim() || 'a memorable everyday situation that helps me remember vocabulary',
        length,
        starredWords: [],
        focusWords,
      });

      setActiveFocusWords(focusWords);
      setStory(data);
      storyShownAtRef.current = Date.now();
      ls.signalInteraction();
      // XP is awarded when the user has actually read the story (see readStory handler below)
    } catch (providerError) {
      console.error('AI story error:', providerError);
      setError(formatProviderError(providerError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!autoGenerateFromIntent || loading || srsLoading || !profile || !user) {
      return;
    }

    setAutoGenerateFromIntent(false);
    void generateStory();
    // generateStory intentionally stays local to this component; this effect only fires once per learning intent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoGenerateFromIntent, loading, profile, srsLoading, user]);

  // Award story XP once the user has spent ≥ 60 s reading a story
  useEffect(() => {
    if (!story || !user) return;
    storyShownAtRef.current = storyShownAtRef.current ?? Date.now();
    const timer = setTimeout(() => {
      if (!claimDailyReward('story')) return;
      const award = ls.trackEvent('story_completed');
      void recordActivity({
        uid: user.uid,
        activityType: 'story',
        theme: `story:${story.title.slice(0, 50)}`,
        xpEarned: award?.finalXp ?? 20,
      });
    }, 60_000); // 60 s on the story page = meaningful read
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [story, user]);

  const generationDisabled = loading || srsLoading;

  return (
    <div className="mx-auto max-w-2xl space-y-8 p-6 pb-24">
      <header className="space-y-2 text-center sm:text-left">
        <div className="mb-1 inline-flex items-center space-x-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 dark:border-slate-800 dark:bg-indigo-900/30">
          <Sparkles size={14} className="text-indigo-600 dark:text-indigo-400" />
          <span className="text-[10px] font-bold uppercase tracking-widest leading-none text-indigo-700 dark:text-indigo-300">
            {storyFeature.enabled ? t('aiStory.aiPowered') : t('aiStory.bringYourOwnAI')}
          </span>
        </div>
        <h1 className="text-3xl font-black leading-none tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t('aiStory.germanStories')}
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {t('aiStory.readingPractice', { level: profile?.level })}
        </p>
      </header>

      {!story && (
        <AIProviderGate feature="story_generation" mode="overlay">
          <div className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  {t('aiStory.storyTopicOptional')}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder={t('aiStory.storyTopicPlaceholder')}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 p-4 pr-12 text-lg font-bold text-slate-900 placeholder:text-slate-300 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-600 dark:focus:bg-slate-900"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-300 dark:text-indigo-800">
                    <Wand2 size={20} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {['Evening in Berlin', 'Alpine Mystery', 'The Lost Letter', 'Coffee House Culture'].map((seedTopic) => (
                    <button
                      key={seedTopic}
                      onClick={() => setTopic(seedTopic)}
                      className="rounded-xl border border-slate-100 bg-white py-3 text-[9px] font-bold uppercase tracking-widest text-slate-400 transition-all hover:border-indigo-200 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500 dark:hover:text-indigo-400"
                    >
                      {seedTopic}
                    </button>
                  ))}
                </div>
              </div>

              <section className="space-y-3 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">
                      {t('aiStory.focusWords')}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                      {t('aiStory.focusWordsDesc')}
                    </p>
                  </div>
                  {reviewCards.length > 0 && (
                    <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[10px] font-black text-indigo-600 dark:bg-slate-900 dark:text-indigo-300">
                      {reviewCards.length}
                    </span>
                  )}
                </div>

                {srsLoading ? (
                  <div className="h-10 animate-pulse rounded-xl bg-white/70 dark:bg-slate-900/60" />
                ) : reviewCards.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {reviewCards.map((item) => {
                      const reason = getReviewReason(item);
                      const Icon = reason === 'starred' ? Star : RotateCcw;
                      return (
                        <span
                          key={item.id}
                          className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"
                        >
                          <Icon size={12} className={reason === 'starred' ? 'text-amber-500' : 'text-rose-500'} />
                          <span className="wrap-anywhere">{buildDisplayWord(item.word, item.article)}</span>
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <p className="rounded-xl bg-white/80 px-3 py-2 text-xs font-medium text-slate-500 dark:bg-slate-900/70 dark:text-slate-400">
                    {t('aiStory.noFocusWords')}
                  </p>
                )}
              </section>

              <div className="grid grid-cols-3 gap-3">
                {(['short', 'medium', 'long'] as const).map((nextLength) => (
                  <button
                    key={nextLength}
                    onClick={() => setLength(nextLength)}
                    className={cn(
                      'rounded-xl border p-3 text-[10px] font-bold uppercase tracking-widest transition-all',
                      length === nextLength
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-100 dark:shadow-none'
                        : 'border-slate-100 bg-white text-slate-400 hover:border-indigo-200 dark:border-slate-700 dark:bg-slate-800',
                    )}
                  >
                    {nextLength === 'short' && t('aiStory.lengthShort')}
                    {nextLength === 'medium' && t('aiStory.lengthMedium')}
                    {nextLength === 'long' && t('aiStory.lengthFull')}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => void generateStory()}
              disabled={generationDisabled}
              className="flex w-full items-center justify-center space-x-3 rounded-xl bg-indigo-600 p-4 font-bold text-white transition-all active:scale-[0.98] hover:bg-indigo-700 disabled:bg-slate-100 disabled:text-slate-300 dark:disabled:bg-slate-800"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 size={20} className="animate-spin" />
                  <span className="text-sm font-bold tracking-widest">{t('aiStory.craftingStory')}</span>
                </div>
              ) : (
                <>
                  <span>{t('aiStory.createStory')}</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </div>
        </AIProviderGate>
      )}

      {savedStories.length > 0 && !story && (
        <section className="space-y-4">
          <div className="flex items-center gap-4 px-1">
            <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {t('aiStory.archivedStories')}
            </h3>
            <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
          </div>
          <div className="grid grid-cols-1 gap-3">
            {savedStories.map((savedStory, index) => (
              <button
                key={`${savedStory.title}-${index}`}
                onClick={() => setStory(savedStory)}
                className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 text-left shadow-sm transition-all hover:border-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-400"
              >
                <div className="flex items-center gap-4">
                  <Bookmark size={16} className="text-slate-200 group-hover:text-amber-500 dark:text-slate-700" />
                  <div>
                    <h4 className="wrap-anywhere leading-tight font-bold text-slate-800 dark:text-white">{savedStory.title}</h4>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {t('aiStory.savedReading')}
                    </p>
                  </div>
                </div>
                <ChevronDown size={16} className="-rotate-90 text-slate-200" />
              </button>
            ))}
          </div>
        </section>
      )}

      <AnimatePresence>
        {story && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="space-y-8"
          >
            <article className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
              <header className="relative overflow-hidden border-b border-slate-100 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-800/50 md:p-12">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-100 bg-white text-xl font-black text-indigo-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-indigo-400">
                  {story.title.charAt(0)}
                </div>
                <h2 className="wrap-anywhere mx-auto max-w-md text-3xl font-black leading-tight tracking-normal text-slate-900 dark:text-white sm:text-4xl">
                  {story.title}
                </h2>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-white dark:bg-indigo-600">
                    {profile?.level}
                  </span>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                    {t('aiStory.lengthFormat', { length })}
                  </span>
                  {activeFocusWords.length > 0 && (
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
                      {t('aiStory.reviewWords', { count: activeFocusWords.length })}
                    </span>
                  )}
                </div>
              </header>

              <div className="space-y-12 p-6 sm:p-8 md:p-12" onMouseUp={handleTextSelection}>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
                  <div className="flex gap-2">
                    <button
                      onClick={isReading ? stopAudio : playStoryAudio}
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-xl transition-all',
                        isReading
                          ? 'bg-rose-500 text-white'
                          : 'bg-indigo-600 text-white shadow-md shadow-indigo-100 dark:shadow-none',
                      )}
                    >
                      {isReading ? <X size={18} /> : <Volume2 size={18} />}
                    </button>
                    <button
                      onClick={toggleSaveStory}
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-xl border transition-all',
                        savedStories.some((saved) => saved.title === story.title)
                          ? 'border-amber-100 bg-amber-50 text-amber-500 dark:border-amber-800 dark:bg-amber-900/30'
                          : 'border-slate-100 bg-white text-slate-400 hover:text-amber-500 dark:border-slate-600 dark:bg-slate-700',
                      )}
                    >
                      {savedStories.some((saved) => saved.title === story.title) ? (
                        <BookmarkCheck size={18} />
                      ) : (
                        <Bookmark size={18} />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap justify-end gap-2">
                    <div className="flex items-center gap-1 rounded-xl bg-white p-1 dark:bg-slate-700">
                      <TypeIcon size={14} className="ml-1 text-slate-400 dark:text-slate-500" />
                      {STORY_TEXT_SIZE_OPTIONS.map(({ label, value }) => (
                        <button
                          key={value}
                          onClick={() => setFontSize(value)}
                          aria-label={`Set story text size to ${label}`}
                          className={cn(
                            'flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-[10px] font-black transition-all',
                            fontSize === value
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-400 hover:bg-slate-100 dark:text-slate-500 dark:hover:bg-slate-600',
                          )}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 rounded-xl bg-white p-1 dark:bg-slate-700">
                      {STORY_TEXT_ALIGN_OPTIONS.map(({ icon: Icon, label, value }) => (
                        <button
                          key={value}
                          onClick={() => setTextAlign(value)}
                          aria-label={`Align story text ${label.toLowerCase()}`}
                          className={cn(
                            'flex h-8 w-8 items-center justify-center rounded-lg transition-all',
                            textAlign === value
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-400 hover:bg-slate-100 dark:text-slate-500 dark:hover:bg-slate-600',
                          )}
                        >
                          <Icon size={14} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {activeFocusWords.length > 0 && (
                  <section className="space-y-3 rounded-2xl border border-rose-100 bg-rose-50/70 p-4 dark:border-rose-900/40 dark:bg-rose-950/20">
                    <div className="flex items-center gap-2">
                      <RotateCcw size={16} className="text-rose-500" />
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-600 dark:text-rose-300">
                        {t('aiStory.repeatedReview')}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeFocusWords.map((entry) => (
                        <span
                          key={`${entry.reason}-${entry.word}`}
                          className="wrap-anywhere rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"
                        >
                          {entry.word}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                <section className="space-y-6 text-slate-800 dark:text-slate-200">
                  <div className="flex items-center gap-4">
                    <p className="shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-300 dark:text-indigo-800">
                      {t('aiStory.germanText')}
                    </p>
                    <div className="h-px flex-1 bg-indigo-50 dark:bg-slate-800" />
                  </div>
                  <p
                    className={cn(
                      'wrap-anywhere select-text hyphens-auto font-semibold leading-relaxed transition-all selection:bg-indigo-100 dark:selection:bg-indigo-900',
                      fontSize,
                      STORY_TEXT_ALIGN_CLASS[textAlign],
                    )}
                  >
                    {story.content}
                  </p>
                </section>

                <section className="space-y-6 border-t border-slate-50 pt-8 dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    <p className="shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300 dark:text-slate-600">
                      {t('aiStory.storyTranslation')}
                    </p>
                    <div className="h-px flex-1 bg-slate-50 dark:bg-slate-800" />
                  </div>
                  <p className={cn(
                    'wrap-anywhere hyphens-auto font-medium leading-relaxed text-slate-500 selection:bg-indigo-100 dark:text-slate-400 dark:selection:bg-indigo-900',
                    fontSize,
                    STORY_TEXT_ALIGN_CLASS[textAlign],
                  )}>
                    {story.translation}
                  </p>
                </section>
              </div>

              <AnimatePresence>
                {selection && storyWordFeature.enabled && (
                  <motion.button
                    initial={{ scale: 0.8, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    onClick={() => {
                      void saveSelectedWord();
                    }}
                    style={{
                      position: 'fixed',
                      left: selection.x,
                      top: selection.y,
                      zIndex: 50,
                      transform: 'translateX(-50%)',
                    }}
                    className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-2xl ring-4 ring-white dark:ring-slate-900"
                  >
                    {savingWord ? <Loader2 size={14} className="animate-spin" /> : <PlusCircle size={14} />}
                    <span>{t('aiStory.addToSRS')}</span>
                  </motion.button>
                )}
              </AnimatePresence>

              <div className="space-y-12 border-t border-slate-100 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800/50 sm:p-8 md:p-12">
                <section className="space-y-8">
                  <div className="flex items-center gap-2">
                    <ListChecks size={18} className="text-indigo-600 dark:text-indigo-400" />
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600 dark:text-slate-400">
                      {t('aiStory.vocabularyExtraction')}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {story.vocabulary.map((entry, index) => (
                      <div
                        key={`${entry.word}-${index}`}
                        className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                          <p className="wrap-anywhere min-w-0 text-lg leading-tight font-bold text-slate-900 dark:text-white">{entry.word}</p>
                          <span className="wrap-anywhere text-[9px] font-bold uppercase tracking-widest text-slate-400 italic dark:text-slate-500">
                            {entry.pronunciation}
                          </span>
                        </div>
                        <p className="wrap-anywhere mb-3 text-[10px] font-bold uppercase tracking-[0.05em] text-indigo-600 dark:text-indigo-400">
                          {entry.translation}
                        </p>
                        <p className="wrap-anywhere text-xs leading-relaxed text-slate-500 dark:text-slate-400">"{entry.example}"</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-8">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={18} className="text-rose-600 dark:text-rose-400" />
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600 dark:text-slate-400">
                      {t('aiStory.grammarBreakdown')}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {story.grammar.map((entry, index) => (
                      <div
                        key={`${entry.point}-${index}`}
                        className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-xs font-bold text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                          {index + 1}
                        </div>
                        <div className="min-w-0 space-y-1">
                          <p className="wrap-anywhere text-base font-bold text-slate-900 dark:text-white">{entry.point}</p>
                          <p className="wrap-anywhere text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {entry.explanation}
                          </p>
                          <p className="wrap-anywhere mt-2 inline-block rounded-lg bg-indigo-50 px-3 py-1.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                            {entry.usage_in_story}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </article>

            <button
              onClick={() => setStory(null)}
              className="flex w-full items-center justify-center space-x-2 rounded-2xl bg-slate-900 p-5 text-sm font-bold text-white shadow-lg shadow-indigo-500/10 transition-all hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
            >
              <span>{t('aiStory.composeNew')}</span>
              <Wand2 size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-200">
          {error}
        </div>
      )}
    </div>
  );
}
