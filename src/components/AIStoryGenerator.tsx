import { type ComponentType, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
import { ACTIVITY_XP, claimDailyReward, recordActivity } from '../lib/progress/activityRewards';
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
    title: typeof raw.title === 'string' ? raw.title : 'Saved Story',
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
  const { profile, user } = useAuth();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { enrichWord, generateStory: generateStoryFromProvider } = useAIClient();
  const { items: srsItems, loading: srsLoading, upsertCard } = useSRSDeck();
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
      // Award XP for generating a story — once per day
      if (claimDailyReward('story')) {
        void recordActivity({
          uid: user.uid,
          activityType: 'story',
          theme: `story:${data.title.slice(0, 50)}`,
          xpEarned: ACTIVITY_XP.story,
        });
      }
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

  const generationDisabled = loading || srsLoading;

  return (
    <div className="mx-auto max-w-2xl bg-[#FAF6EC] dark:bg-[#0E2547] min-h-screen">
      {/* Status bar spacer */}
      <div className="h-14" />

      {/* Top editorial bar */}
      <div className="flex items-center justify-between px-5 h-11 mb-4">
        <div>
          <p className="df-eyebrow mb-0.5">Geschichte · {profile?.level ?? 'A2'}</p>
          <h1 className="font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
            Deutsche <em style={{ color: '#C9A24E', fontStyle: 'italic' }}>Geschichten</em>
          </h1>
        </div>
        {story && (
          <button
            onClick={toggleSaveStory}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-full border transition-all',
              savedStories.some((saved) => saved.title === story.title)
                ? 'border-[rgba(201,162,78,0.40)] bg-[rgba(201,162,78,0.18)] text-[#C9A24E]'
                : 'border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]',
            )}
          >
            {savedStories.some((saved) => saved.title === story.title) ? (
              <BookmarkCheck size={16} />
            ) : (
              <Bookmark size={16} />
            )}
          </button>
        )}
      </div>

      <div className="px-5 pb-24 space-y-6">

        {!story && (
          <AIProviderGate feature="story_generation" mode="overlay">
            <div className="space-y-5 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-5">
              <div className="space-y-3">
                <p className="df-eyebrow">Thema der Geschichte <span className="normal-case tracking-normal font-normal text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">(optional)</span></p>
                <div className="relative">
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Der erste Schnee in München..."
                    className="w-full rounded-xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-[#FAF6EC] dark:bg-[#0E2547] p-4 pr-12 text-base font-medium text-[#0E2547] dark:text-[#FAF6EC] placeholder:text-[rgba(14,37,71,0.38)] dark:placeholder:text-[rgba(250,246,236,0.38)] focus:border-[rgba(201,162,78,0.60)] focus:outline-none transition-colors"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgba(201,162,78,0.50)]">
                    <Wand2 size={18} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {['Abend in Berlin', 'Alpines Geheimnis', 'Der verlorene Brief', 'Kaffeehauskultur'].map((seedTopic) => (
                    <button
                      key={seedTopic}
                      onClick={() => setTopic(seedTopic)}
                      className="rounded-lg border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-[#FBF8F1] dark:bg-[rgba(250,246,236,0.04)] py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] transition-colors hover:border-[rgba(201,162,78,0.40)] hover:text-[#C9A24E]"
                    >
                      {seedTopic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Focus Words */}
              <section className="space-y-3 rounded-xl border border-[rgba(201,162,78,0.20)] bg-[rgba(201,162,78,0.06)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="df-eyebrow mb-0.5">Fokuswörter</p>
                    <p className="text-[11px] font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] leading-relaxed">
                      Schwache und markierte Wörter aus deiner Geschichte eingewebt.
                    </p>
                  </div>
                  {reviewCards.length > 0 && (
                    <span className="shrink-0 font-sans font-bold text-[10px] tracking-[0.14em] px-2 py-1 rounded-sm bg-[rgba(201,162,78,0.18)] text-[#A8842F] dark:text-[#E0BC6B] border border-[rgba(201,162,78,0.40)]">
                      {reviewCards.length}
                    </span>
                  )}
                </div>

                {srsLoading ? (
                  <div className="h-8 animate-pulse rounded-lg bg-[rgba(201,162,78,0.10)]" />
                ) : reviewCards.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {reviewCards.map((item) => {
                      const reason = getReviewReason(item);
                      const Icon = reason === 'starred' ? Star : RotateCcw;
                      return (
                        <span
                          key={item.id}
                          className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white dark:bg-[#0E2547] px-3 py-1.5 text-[10px] font-medium text-[#0E2547] dark:text-[#FAF6EC] border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)]"
                        >
                          <Icon size={11} className={reason === 'starred' ? 'text-[#C9A24E]' : 'text-[#B3232A]'} />
                          <span className="wrap-anywhere">{buildDisplayWord(item.word, item.article)}</span>
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <p className="rounded-lg bg-white/80 dark:bg-[rgba(250,246,236,0.06)] px-3 py-2 text-[11px] font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    Noch keine schwachen oder markierten Wörter — eine allgemeine Geschichte wird erstellt.
                  </p>
                )}
              </section>

              {/* Length */}
              <div className="grid grid-cols-3 gap-2">
                {(['short', 'medium', 'long'] as const).map((nextLength) => (
                  <button
                    key={nextLength}
                    onClick={() => setLength(nextLength)}
                    className={cn(
                      'rounded-xl border py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] transition-all',
                      length === nextLength
                        ? 'border-[#0E2547] bg-[#0E2547] dark:border-[#C9A24E] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]'
                        : 'border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-[#FBF8F1] dark:bg-[rgba(250,246,236,0.04)] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]',
                    )}
                  >
                    {nextLength === 'short' && 'Kurz'}
                    {nextLength === 'medium' && 'Mittel'}
                    {nextLength === 'long' && 'Lang'}
                  </button>
                ))}
              </div>

              {/* Generate button */}
              <button
                onClick={() => void generateStory()}
                disabled={generationDisabled}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#0E2547] dark:bg-[#C9A24E] py-4 font-bold text-white dark:text-[#0E2547] transition-all active:scale-[0.98] disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Geschichte wird erstellt...</span>
                  </>
                ) : (
                  <>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Geschichte erstellen</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </AIProviderGate>
        )}

        {savedStories.length > 0 && !story && (
          <section className="space-y-3">
            <p className="df-eyebrow">Gespeicherte Geschichten</p>
            <div className="space-y-2">
              {savedStories.map((savedStory, index) => (
                <button
                  key={`${savedStory.title}-${index}`}
                  onClick={() => setStory(savedStory)}
                  className="group flex w-full items-center justify-between rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-4 text-left transition-colors hover:border-[rgba(201,162,78,0.40)]"
                >
                  <div className="flex items-center gap-3">
                    <Bookmark size={14} className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] group-hover:text-[#C9A24E] transition-colors" />
                    <div>
                      <h4 className="wrap-anywhere text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC] leading-tight">{savedStory.title}</h4>
                      <p className="df-eyebrow mt-0.5">Gespeicherte Lektüre</p>
                    </div>
                  </div>
                  <ChevronDown size={14} className="-rotate-90 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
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
              className="space-y-6"
            >
              {/* Story article */}
              <article className="overflow-hidden rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A]">
                {/* Story header */}
                <header className="relative border-b border-[rgba(14,37,71,0.06)] dark:border-[rgba(250,246,236,0.06)] bg-[#0E2547] dark:bg-[rgba(14,37,71,0.60)] p-8 text-center">
                  {/* Drop cap */}
                  <div className="absolute top-4 left-6">
                    <em className="font-serif text-[64px] font-semibold italic text-[rgba(201,162,78,0.25)] leading-none select-none">
                      {story.title.charAt(0)}
                    </em>
                  </div>
                  <h2 className="wrap-anywhere mx-auto max-w-md font-serif text-[28px] font-semibold leading-tight tracking-[-0.01em] text-[#FAF6EC]">
                    {story.title}
                  </h2>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <span className="font-sans font-bold text-[10px] tracking-[0.14em] px-2.5 py-1 rounded-[4px] bg-[rgba(201,162,78,0.18)] text-[#E0BC6B] border border-[rgba(201,162,78,0.40)]">
                      {profile?.level}
                    </span>
                    <span className="font-sans font-bold text-[10px] tracking-[0.14em] px-2.5 py-1 rounded-[4px] bg-[rgba(250,246,236,0.12)] text-[rgba(250,246,236,0.70)] border border-[rgba(250,246,236,0.20)]">
                      {length === 'short' ? 'kurz' : length === 'medium' ? 'mittel' : 'lang'}
                    </span>
                    {activeFocusWords.length > 0 && (
                      <span className="font-sans font-bold text-[10px] tracking-[0.14em] px-2.5 py-1 rounded-[4px] bg-[rgba(179,35,42,0.20)] text-[rgba(250,120,120,0.90)] border border-[rgba(179,35,42,0.30)]">
                        {activeFocusWords.length} Wörter
                      </span>
                    )}
                  </div>
                </header>

                <div className="space-y-8 p-5 sm:p-6" onMouseUp={handleTextSelection}>
                  {/* Controls strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(14,37,71,0.08)] dark:border-[rgba(250,246,236,0.08)] bg-[#FBF8F1] dark:bg-[rgba(250,246,236,0.04)] p-2.5">
                    <div className="flex gap-2">
                      <button
                        onClick={isReading ? stopAudio : playStoryAudio}
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-lg transition-all',
                          isReading
                            ? 'bg-[#B3232A] text-white'
                            : 'bg-[#0E2547] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]',
                        )}
                      >
                        {isReading ? <X size={16} /> : <Volume2 size={16} />}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <div className="flex items-center gap-1 rounded-lg border border-[rgba(14,37,71,0.08)] dark:border-[rgba(250,246,236,0.08)] bg-white dark:bg-[#0E2547] p-1">
                        <TypeIcon size={12} className="ml-1 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
                        {STORY_TEXT_SIZE_OPTIONS.map(({ label, value }) => (
                          <button
                            key={value}
                            onClick={() => setFontSize(value)}
                            aria-label={`Set story text size to ${label}`}
                            className={cn(
                              'flex h-7 min-w-7 items-center justify-center rounded px-1.5 text-[9px] font-bold transition-all',
                              fontSize === value
                                ? 'bg-[#0E2547] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]'
                                : 'text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]',
                            )}
                          >
                            {label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-1 rounded-lg border border-[rgba(14,37,71,0.08)] dark:border-[rgba(250,246,236,0.08)] bg-white dark:bg-[#0E2547] p-1">
                        {STORY_TEXT_ALIGN_OPTIONS.map(({ icon: Icon, label, value }) => (
                          <button
                            key={value}
                            onClick={() => setTextAlign(value)}
                            aria-label={`Align story text ${label.toLowerCase()}`}
                            className={cn(
                              'flex h-7 w-7 items-center justify-center rounded transition-all',
                              textAlign === value
                                ? 'bg-[#0E2547] dark:bg-[#C9A24E] text-white dark:text-[#0E2547]'
                                : 'text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]',
                            )}
                          >
                            <Icon size={12} />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Focus words */}
                  {activeFocusWords.length > 0 && (
                    <section className="space-y-3 rounded-xl border border-[rgba(179,35,42,0.20)] bg-[rgba(179,35,42,0.05)] p-4">
                      <div className="flex items-center gap-2">
                        <RotateCcw size={14} className="text-[#B3232A]" />
                        <p className="df-eyebrow">Wiederholungsvokabular</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeFocusWords.map((entry) => (
                          <span
                            key={`${entry.reason}-${entry.word}`}
                            className="wrap-anywhere rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#0E2547] px-3 py-1 text-[10px] font-medium text-[#0E2547] dark:text-[#FAF6EC]"
                          >
                            {entry.word}
                          </span>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* German text */}
                  <section className="space-y-4">
                    <p className="df-eyebrow">Deutscher Text</p>
                    <div className="h-px bg-[#C9A24E] opacity-40" />
                    <p
                      className={cn(
                        'wrap-anywhere select-text hyphens-auto font-semibold leading-relaxed transition-all text-[#0E2547] dark:text-[#FAF6EC]',
                        'selection:bg-[rgba(201,162,78,0.20)]',
                        fontSize,
                        STORY_TEXT_ALIGN_CLASS[textAlign],
                      )}
                    >
                      {story.content}
                    </p>
                  </section>

                  {/* Translation */}
                  <section className="space-y-4 border-t border-[rgba(14,37,71,0.06)] dark:border-[rgba(250,246,236,0.06)] pt-6">
                    <p className="df-eyebrow">Übersetzung</p>
                    <div
                      className="border-l-2 border-[#C9A24E] pl-4"
                    >
                      <p className={cn(
                        'wrap-anywhere hyphens-auto font-medium leading-relaxed italic text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]',
                        'selection:bg-[rgba(201,162,78,0.20)]',
                        fontSize,
                        STORY_TEXT_ALIGN_CLASS[textAlign],
                      )}>
                        {story.translation}
                      </p>
                    </div>
                  </section>
                </div>

                {/* Word selection tooltip */}
                <AnimatePresence>
                  {selection && storyWordFeature.enabled && (
                    <motion.button
                      initial={{ scale: 0.8, opacity: 0, y: 10 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      onClick={() => { void saveSelectedWord(); }}
                      style={{
                        position: 'fixed',
                        left: selection.x,
                        top: selection.y,
                        zIndex: 50,
                        transform: 'translateX(-50%)',
                      }}
                      className="flex items-center gap-2 rounded-full bg-[#0E2547] px-4 py-2 text-xs font-bold text-white shadow-2xl ring-4 ring-white dark:ring-[#0E2547]"
                    >
                      {savingWord ? <Loader2 size={12} className="animate-spin" /> : <PlusCircle size={12} />}
                      <span>Zu SRS hinzufügen</span>
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Vocabulary & Grammar breakdown */}
                <div className="space-y-8 border-t border-[rgba(14,37,71,0.06)] dark:border-[rgba(250,246,236,0.06)] bg-[#FBF8F1] dark:bg-[rgba(250,246,236,0.03)] p-5 sm:p-6">
                  <section className="space-y-4">
                    <div className="flex items-center gap-2">
                      <ListChecks size={15} className="text-[#C9A24E]" />
                      <p className="df-eyebrow">Vokabelauszug</p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      {story.vocabulary.map((entry, index) => (
                        <div
                          key={`${entry.word}-${index}`}
                          className="rounded-xl border border-[rgba(14,37,71,0.08)] dark:border-[rgba(250,246,236,0.08)] bg-white dark:bg-[#16315A] p-4"
                        >
                          <div className="mb-1 flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between">
                            <p className="wrap-anywhere min-w-0 font-serif text-[17px] font-semibold leading-tight text-[#0E2547] dark:text-[#FAF6EC]">{entry.word}</p>
                            <span className="wrap-anywhere text-[9px] font-medium italic text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                              {entry.pronunciation}
                            </span>
                          </div>
                          <p className="wrap-anywhere mb-2 df-eyebrow">
                            {entry.translation}
                          </p>
                          <p className="wrap-anywhere text-[11px] leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">"{entry.example}"</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-4">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={15} className="text-[#C9A24E]" />
                      <p className="df-eyebrow">Grammatikanalyse</p>
                    </div>
                    <div className="space-y-3">
                      {story.grammar.map((entry, index) => (
                        <div
                          key={`${entry.point}-${index}`}
                          className="flex gap-3 rounded-xl border border-[rgba(14,37,71,0.08)] dark:border-[rgba(250,246,236,0.08)] bg-white dark:bg-[#16315A] p-4"
                        >
                          <em className="font-serif text-[14px] italic text-[#C9A24E] shrink-0 mt-0.5">
                            {String(index + 1).padStart(2, '0')}
                          </em>
                          <div className="min-w-0 space-y-1">
                            <p className="wrap-anywhere text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">{entry.point}</p>
                            <p className="wrap-anywhere text-[11px] leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                              {entry.explanation}
                            </p>
                            <p className="wrap-anywhere mt-1.5 inline-block rounded-lg border border-[rgba(201,162,78,0.30)] bg-[rgba(201,162,78,0.08)] px-2.5 py-1 text-[10px] font-medium text-[#A8842F] dark:text-[#E0BC6B]">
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
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E2547] dark:bg-[#C9A24E] py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white dark:text-[#0E2547] transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <span>Neue Geschichte verfassen</span>
                <Wand2 size={15} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="rounded-2xl border border-[rgba(179,35,42,0.30)] bg-[rgba(179,35,42,0.06)] px-4 py-3 text-sm font-medium text-[#B3232A]">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
