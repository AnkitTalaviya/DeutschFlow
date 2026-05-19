import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  HelpCircle,
  Layers3,
  Loader2,
  Lock,
  MessageCircle,
  Mic,
  MicOff,
  PenLine,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';

import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { LearningChapter, LearningChapterProgress } from '../../data/learn';
import { grammarRepository } from '../../lib/content/grammarRepository';
import { storyRepository, type StaticReading } from '../../lib/content/storyRepository';
import {
  LEARN_DECK_INTENT_KEY,
  LEARN_PRONUNCIATION_INTENT_KEY,
  LEARN_QUIZ_INTENT_KEY,
  LEARN_RETURN_CHAPTER_KEY,
  LEARN_STORY_INTENT_KEY,
} from '../../lib/learn/activityIntents';
import { buildChapterListeningLines, buildChapterPronunciationItems } from '../../lib/learn/activityPayloads';
import { safeResolveChapter } from '../../lib/learn/contentValidation';
import { cn } from '../../lib/utils';
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import type { AppView } from '../../types';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
// ActivityCard replaced by inline compact tiles
import { ProgressBar } from './ProgressBar';

type ActivePanel = 'grammar' | 'quiz' | 'story' | 'listening' | 'writing' | 'speaking' | null;

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

const ACTIVITY_ANCHOR = {
  grammar: 'grammar',
  flashcards: 'flashcards',
  pronunciation: 'pronunciation',
  story: 'story',
  quiz: 'quiz',
  listening: 'listening',
  writing: 'writing',
  speaking: 'speaking',
} as const;

interface ChapterDetailPageProps {
  chapter: LearningChapter;
  progress: LearningChapterProgress;
  setView: (view: AppView) => void;
  onBack: () => void;
  onCompleteActivity: (chapter: LearningChapter, activityId: string, patch?: Partial<LearningChapterProgress>) => Promise<unknown>;
  onTouchChapter: (chapter: LearningChapter) => Promise<unknown>;
}

export function ChapterDetailPage({
  chapter,
  progress,
  setView,
  onBack,
  onCompleteActivity,
  onTouchChapter,
}: ChapterDetailPageProps) {
  const { t } = useTranslation();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { generateText } = useAIClient();
  const { speak, stop, error: speechError, mobileTip } = useSpeechSynthesis();
  const [listeningRate, setListeningRate] = useState(1.0);
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [writingText, setWritingText] = useState('');
  const [writingFeedback, setWritingFeedback] = useState<string | null>(null);
  const [writingChecking, setWritingChecking] = useState(false);
  const [speakingTranscript, setSpeakingTranscript] = useState('');
  const [speakingFeedback, setSpeakingFeedback] = useState<string | null>(null);
  const [speakingChecking, setSpeakingChecking] = useState(false);
  const [speakingListening, setSpeakingListening] = useState(false);
  const [speakingError, setSpeakingError] = useState<string | null>(null);
  const [grammarTopics, setGrammarTopics] = useState<GrammarTopicDefinition[]>([]);
  const [grammarLoading, setGrammarLoading] = useState(false);
  const [staticReading, setStaticReading] = useState<StaticReading | null>(null);
  const [storyLoading, setStoryLoading] = useState(false);
  const panelRef = useRef<HTMLElement | null>(null);
  const resolvedChapter = useMemo(() => safeResolveChapter(chapter), [chapter]);
  const pronunciationItems = useMemo(() => buildChapterPronunciationItems(chapter), [chapter]);
  const listeningLines = useMemo(() => buildChapterListeningLines(chapter), [chapter]);
  const storyFeature = getFeatureAvailability('story_generation');
  const aiFeedbackFeature = getFeatureAvailability('grammar_explanations');
  const locked = progress.status === 'locked';
  const completedActivityIds = new Set(progress.completedActivityIds);
  const [openOutcomes, setOpenOutcomes] = useState(false);

  const ACTIVITY_ICONS = {
    grammar: BookOpen,
    flashcards: Layers3,
    pronunciation: Volume2,
    story: BookOpen,
    quiz: HelpCircle,
    listening: Headphones,
    writing: PenLine,
    speaking: Mic,
  } as const;

  const ACTIVITY_TYPE_LABELS: Record<string, string> = {
    grammar: t('chapterDetail.typeGrammar'),
    flashcards: t('chapterDetail.typeFlashcards'),
    pronunciation: t('chapterDetail.typePronunciation'),
    story: t('chapterDetail.typeReading'),
    quiz: t('chapterDetail.typeQuiz'),
    listening: t('chapterDetail.typeListening'),
    writing: t('chapterDetail.typeWriting'),
    speaking: t('chapterDetail.typeSpeaking'),
  };

  const ACTIVITY_COLORS: Record<string, { icon: string; bg: string; border: string }> = {
    grammar:       { icon: 'text-indigo-600 dark:text-indigo-300',  bg: 'bg-indigo-50 dark:bg-indigo-950/50',   border: 'border-indigo-100 dark:border-indigo-900/50' },
    flashcards:    { icon: 'text-violet-600 dark:text-violet-300',  bg: 'bg-violet-50 dark:bg-violet-950/50',   border: 'border-violet-100 dark:border-violet-900/50' },
    pronunciation: { icon: 'text-sky-600 dark:text-sky-300',        bg: 'bg-sky-50 dark:bg-sky-950/50',         border: 'border-sky-100 dark:border-sky-900/50' },
    story:         { icon: 'text-amber-600 dark:text-amber-300',    bg: 'bg-amber-50 dark:bg-amber-950/50',     border: 'border-amber-100 dark:border-amber-900/50' },
    quiz:          { icon: 'text-rose-600 dark:text-rose-300',      bg: 'bg-rose-50 dark:bg-rose-950/50',       border: 'border-rose-100 dark:border-rose-900/50' },
    listening:     { icon: 'text-teal-600 dark:text-teal-300',      bg: 'bg-teal-50 dark:bg-teal-950/50',       border: 'border-teal-100 dark:border-teal-900/50' },
    writing:       { icon: 'text-emerald-600 dark:text-emerald-300', bg: 'bg-emerald-50 dark:bg-emerald-950/50', border: 'border-emerald-100 dark:border-emerald-900/50' },
    speaking:      { icon: 'text-orange-600 dark:text-orange-300',  bg: 'bg-orange-50 dark:bg-orange-950/50',   border: 'border-orange-100 dark:border-orange-900/50' },
  };

  const doneCount = completedActivityIds.size;
  const totalCount = resolvedChapter.activities.length;

  useEffect(() => {
    void onTouchChapter(chapter);
    // Touch once when the user opens the chapter page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.id]);

  useEffect(() => {
    if (!activePanel) {
      return;
    }

    window.setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }, [activePanel]);

  const markActivity = (activityId: string, patch?: Partial<LearningChapterProgress>) => {
    void onCompleteActivity(chapter, activityId, patch).catch((error) => {
      console.error('Learning path progress update failed:', error);
    });
  };

  const openGrammarTopic = (topicId: string) => {
    markActivity(`${chapter.id}-${ACTIVITY_ANCHOR.grammar}`);
    window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, topicId);
    window.sessionStorage.setItem(LEARN_RETURN_CHAPTER_KEY, chapter.id);
    window.sessionStorage.setItem(
      LEARN_QUIZ_INTENT_KEY,
      JSON.stringify({
        chapterId: chapter.id,
        activityId: `${chapter.id}-${ACTIVITY_ANCHOR.quiz}`,
        topicId,
        minQuizScore: chapter.completionRules.minQuizScore,
      }),
    );
    setView('grammar-topic');
  };

  const loadGrammarTopics = async () => {
    if (grammarTopics.length > 0) {
      return grammarTopics;
    }

    setGrammarLoading(true);
    try {
      const topics = await grammarRepository.getTopics({ ids: chapter.grammarTopicIds });
      setGrammarTopics(topics);
      return topics;
    } catch (error) {
      console.error('Chapter grammar load failed:', error);
      setGrammarTopics([]);
      return [];
    } finally {
      setGrammarLoading(false);
    }
  };

  const openQuiz = async () => {
    const topics = await loadGrammarTopics();
    const firstTopic = topics[0];
    if (!firstTopic) {
      setActivePanel('quiz');
      return;
    }

    window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, firstTopic.id);
    window.sessionStorage.setItem(LEARN_RETURN_CHAPTER_KEY, chapter.id);
    window.sessionStorage.setItem(
      LEARN_QUIZ_INTENT_KEY,
      JSON.stringify({
        chapterId: chapter.id,
        activityId: `${chapter.id}-${ACTIVITY_ANCHOR.quiz}`,
        topicId: firstTopic.id,
        minQuizScore: chapter.completionRules.minQuizScore,
      }),
    );
    setView('grammar-quiz');
  };

  const loadFlashcards = () => {
    window.sessionStorage.setItem(LEARN_RETURN_CHAPTER_KEY, chapter.id);
    window.sessionStorage.setItem(
      LEARN_DECK_INTENT_KEY,
      JSON.stringify({
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        level: chapter.level,
        themes: chapter.vocabThemes,
      }),
    );
    setView('srs');
  };

  const loadStaticStory = async () => {
    if (staticReading) {
      return staticReading;
    }

    setStoryLoading(true);
    try {
      const reading = chapter.storyPrompt.fallbackStaticReadingId
        ? await storyRepository.getReadingById(chapter.storyPrompt.fallbackStaticReadingId)
        : await storyRepository.getReadingForChapter(chapter.id);
      setStaticReading(reading);
      return reading;
    } catch (error) {
      console.error('Chapter story load failed:', error);
      setStaticReading(null);
      return null;
    } finally {
      setStoryLoading(false);
    }
  };

  const openStory = async () => {
    if (storyFeature.enabled) {
      window.sessionStorage.setItem(LEARN_RETURN_CHAPTER_KEY, chapter.id);
      window.sessionStorage.setItem(
        LEARN_STORY_INTENT_KEY,
        JSON.stringify({
          title: chapter.storyPrompt.title,
          topic: chapter.storyPrompt.topic,
          level: chapter.level,
        }),
      );
      markActivity(`${chapter.id}-${ACTIVITY_ANCHOR.story}`, { storyCompleted: true });
      setView('story');
      return;
    }

    const reading = await loadStaticStory();
    if (reading) {
      setActivePanel('story');
      markActivity(`${chapter.id}-${ACTIVITY_ANCHOR.story}`, { storyCompleted: true });
      return;
    }

    openSetup();
  };

  const handleActivity = async (activityId: string) => {
    const activity = resolvedChapter.activities.find((entry) => entry.id === activityId);
    if (!activity || locked || !activity.available) {
      return;
    }

    switch (activity.type) {
      case 'grammar': {
        setActivePanel('grammar');
        const topics = await loadGrammarTopics();
        if (topics.length === 1) {
          openGrammarTopic(topics[0].id);
        }
        break;
      }
      case 'flashcards':
        loadFlashcards();
        break;
      case 'pronunciation':
        window.sessionStorage.setItem(LEARN_RETURN_CHAPTER_KEY, chapter.id);
        window.sessionStorage.setItem(
          LEARN_PRONUNCIATION_INTENT_KEY,
          JSON.stringify({
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            level: chapter.level,
            focus: chapter.pronunciationFocus,
            items: pronunciationItems,
          }),
        );
        markActivity(activity.id, { pronunciationCompleted: true });
        setView('quiz');
        break;
      case 'story':
        void openStory();
        break;
      case 'quiz':
        void openQuiz();
        break;
      case 'listening':
        setActivePanel('listening');
        void loadStaticStory();
        markActivity(activity.id);
        break;
      case 'writing':
        setActivePanel('writing');
        break;
      case 'speaking':
        setActivePanel('speaking');
        break;
    }
  };

  const saveWriting = async () => {
    if (writingText.trim().split(/\s+/).filter(Boolean).length < chapter.writingPrompt.minWords) {
      return;
    }

    markActivity(`${chapter.id}-${ACTIVITY_ANCHOR.writing}`, { writingCompleted: true });
  };

  const playListeningPractice = async () => {
    const script = chapter.listeningPrompt.script;
    if (script) {
      await speak(script, { lang: 'de-DE', rate: listeningRate });
      return;
    }
    const reading = staticReading ?? await loadStaticStory();
    const listeningText = [
      reading?.content ?? chapter.listeningPrompt.title,
      ...(reading ? [] : listeningLines),
    ].join('. ');
    await speak(listeningText, { lang: 'de-DE', rate: listeningRate });
  };

  const checkWritingWithAI = async () => {
    if (!writingText.trim()) {
      return;
    }

    if (!aiFeedbackFeature.enabled) {
      openSetup(aiFeedbackFeature.setupMode);
      return;
    }

    setWritingChecking(true);
    setWritingFeedback(null);
    try {
      const feedback = await generateText({
        level: chapter.level,
        prompt: [
          `You are a German language teacher grading a CEFR ${chapter.level} writing task.`,
          `Chapter: ${chapter.title}`,
          `Writing prompt: ${chapter.writingPrompt.prompt}`,
          `Minimum words required: ${chapter.writingPrompt.minWords}`,
          `Student answer:\n${writingText}`,
          '',
          'Give your feedback as plain readable text (no JSON, no code blocks). Use this structure:',
          'Score: [X/100]',
          'Mistakes: [list each error]',
          'Corrected version: [rewrite the student text correctly]',
          'Tip: [one actionable improvement suggestion]',
        ].join('\n'),
      });
      setWritingFeedback(feedback.trim());
      markActivity(`${chapter.id}-${ACTIVITY_ANCHOR.writing}`, { writingCompleted: true });
    } catch (error) {
      setWritingFeedback(formatProviderError(error));
    } finally {
      setWritingChecking(false);
    }
  };

  const startSpeakingRecording = async () => {
    setSpeakingError(null);
    setSpeakingFeedback(null);
    setSpeakingTranscript('');

    if (Capacitor.isNativePlatform()) {
      try {
        const { available } = await SpeechRecognition.available();
        if (!available) {
          setSpeakingError('Speech recognition is not available on this device.');
          return;
        }

        const currentPermission = await SpeechRecognition.checkPermissions();
        let permission = currentPermission.speechRecognition;
        if (permission !== 'granted') {
          permission = (await SpeechRecognition.requestPermissions()).speechRecognition;
        }

        if (permission !== 'granted') {
          setSpeakingError('Microphone permission is blocked. Allow microphone access and try again.');
          return;
        }

        setSpeakingListening(true);
        const response = await SpeechRecognition.start({
          language: 'de-DE',
          maxResults: 3,
          prompt: 'Sprechen Sie jetzt',
          partialResults: false,
          popup: false,
        });
        setSpeakingTranscript(response.matches?.[0] ?? '');
      } catch (error) {
        setSpeakingError(error instanceof Error ? error.message : 'Speech recognition could not start.');
      } finally {
        setSpeakingListening(false);
      }
      return;
    }

    const WebSpeechRecognition = (window as unknown as {
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      SpeechRecognition?: new () => SpeechRecognitionLike;
    }).webkitSpeechRecognition || (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition;

    if (!WebSpeechRecognition) {
      setSpeakingError('Speech recognition is not available in this browser.');
      return;
    }

    const recognition = new WebSpeechRecognition();
    recognition.lang = 'de-DE';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      setSpeakingTranscript(event.results[0]?.[0]?.transcript ?? '');
      setSpeakingListening(false);
    };
    recognition.onerror = () => {
      setSpeakingError('Speech recognition could not start. Check microphone permission and try again.');
      setSpeakingListening(false);
    };
    recognition.onend = () => setSpeakingListening(false);

    setSpeakingListening(true);
    recognition.start();
  };

  const checkSpeakingWithAI = async () => {
    if (!speakingTranscript.trim()) {
      return;
    }

    if (!aiFeedbackFeature.enabled) {
      openSetup(aiFeedbackFeature.setupMode);
      return;
    }

    setSpeakingChecking(true);
    setSpeakingFeedback(null);
    try {
      const feedback = await generateText({
        level: chapter.level,
        prompt: [
          `You are a German language teacher rating a spoken German transcript for CEFR ${chapter.level}.`,
          `Chapter: ${chapter.title}`,
          `Speaking goal: ${chapter.realLifeGoal}`,
          `Transcript:\n${speakingTranscript}`,
          '',
          'Give your feedback as plain readable text (no JSON, no code blocks). Use this structure:',
          'Score: [X/100]',
          'Fluency: [notes on fluency and delivery]',
          'Errors: [list grammar and vocabulary errors]',
          'Corrected version: [rewrite the transcript correctly]',
          'Drill: [one speaking exercise to improve]',
        ].join('\n'),
      });
      setSpeakingFeedback(feedback.trim());
      markActivity(`${chapter.id}-${ACTIVITY_ANCHOR.speaking}`);
    } catch (error) {
      setSpeakingFeedback(formatProviderError(error));
    } finally {
      setSpeakingChecking(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4 pb-8">

      {/* Sticky header */}
      <header className="sticky top-0 z-10 -mx-4 bg-slate-50/95 px-4 py-3 backdrop-blur dark:bg-slate-950/95 sm:-mx-6 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to course"
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm transition-colors hover:text-slate-900 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <ArrowLeft size={16} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
              {chapter.level} · {t('learnPath.chapter', { order: chapter.order })}
            </p>
            <h1 className="truncate text-base font-black tracking-tight text-slate-900 dark:text-white">
              {chapter.title}
            </h1>
          </div>
          <span className="flex-shrink-0 rounded-2xl bg-indigo-50 px-2.5 py-1 text-sm font-black text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
            {progress.completionPercent}%
          </span>
        </div>
      </header>

      {/* Chapter hero card */}
      <section className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Top accent strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-500" />
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                {t('chapterDetail.realLifeGoal')}
              </p>
              <h2 className="mt-1 text-lg font-black tracking-tight text-slate-900 dark:text-white">
                {chapter.subtitle}
              </h2>
              <p className="mt-1.5 text-sm font-medium leading-5 text-slate-500 dark:text-slate-400">
                {chapter.realLifeGoal}
              </p>
            </div>
            <div className="flex flex-shrink-0 flex-col items-end gap-1.5">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                {chapter.estimatedMinutes} min
              </span>
              {locked && (
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-black text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                  {t('chapterDetail.locked')}
                </span>
              )}
            </div>
          </div>

          {/* Progress */}
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
                {doneCount === 0
                  ? t('chapterDetail.notStarted')
                  : doneCount === totalCount
                  ? t('chapterDetail.allDone')
                  : t('chapterDetail.activitiesDone', { done: doneCount, total: totalCount })}
              </span>
              <span className="text-[10px] font-black text-slate-400 dark:text-slate-500">
                {doneCount}/{totalCount}
              </span>
            </div>
            <ProgressBar value={progress.completionPercent} className="h-2" />
          </div>
        </div>
      </section>

      {/* Collapsible outcomes */}
      {chapter.outcomes.length > 0 && (
        <section className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setOpenOutcomes((v) => !v)}
            className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
          >
            <span className="flex items-center gap-2.5">
              <CheckCircle2 size={15} className="flex-shrink-0 text-emerald-500" />
              <span className="text-sm font-black text-slate-900 dark:text-white">
                {t('chapterDetail.youWillLearn')}
              </span>
            </span>
            <span className="flex items-center gap-1 text-[10px] font-medium text-slate-400 dark:text-slate-500">
              {openOutcomes ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              {openOutcomes ? t('common.hide') : t('common.show')}
            </span>
          </button>
          {openOutcomes && (
            <div className="border-t border-slate-50 px-5 pb-5 pt-4 dark:border-slate-800">
              <ul className="grid gap-2 sm:grid-cols-2">
                {chapter.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                    <span className="text-xs font-medium leading-5 text-slate-600 dark:text-slate-300">
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Activity tiles */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
            {t('chapterDetail.activities')}
          </p>
          {doneCount > 0 && (
            <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              {doneCount}/{totalCount} {t('chapterDetail.done')}
            </p>
          )}
        </div>
        {resolvedChapter.activities.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {resolvedChapter.activities.map((activity) => {
              const Icon = (ACTIVITY_ICONS as Record<string, React.ElementType>)[activity.type] ?? MessageCircle;
              const typeLabel = ACTIVITY_TYPE_LABELS[activity.type] ?? activity.type;
              const colors = ACTIVITY_COLORS[activity.type] ?? ACTIVITY_COLORS.grammar;
              const done = completedActivityIds.has(activity.id);
              const isActivityLocked = locked || activity.status === 'locked';
              const disabled = isActivityLocked || !activity.available;
              return (
                <button
                  key={activity.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => void handleActivity(activity.id)}
                  className={cn(
                    'flex flex-col gap-3 rounded-2xl border p-4 text-left transition-all active:scale-95',
                    done
                      ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                      : disabled
                      ? 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-55 dark:border-slate-800 dark:bg-slate-900/40'
                      : cn('border-slate-100 bg-white shadow-sm hover:shadow-md dark:border-slate-800 dark:bg-slate-900', `hover:${colors.border}`),
                  )}
                >
                  {/* Icon row: colored icon + type label + time */}
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl',
                        done
                          ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300'
                          : disabled
                          ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                          : cn(colors.bg, colors.icon),
                      )}
                    >
                      {isActivityLocked ? <Lock size={14} /> : done ? <CheckCircle2 size={14} /> : <Icon size={14} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <p className={cn(
                        'truncate text-[10px] font-black uppercase tracking-widest',
                        done ? 'text-emerald-600 dark:text-emerald-400' : disabled ? 'text-slate-400 dark:text-slate-600' : colors.icon,
                      )}>
                        {typeLabel}
                      </p>
                    </span>
                    <span className="flex-shrink-0 text-[9px] font-bold text-slate-400 dark:text-slate-500">
                      {activity.estimatedMinutes}m
                    </span>
                  </div>

                  {/* Activity title */}
                  <p className={cn(
                    'text-sm font-black leading-snug',
                    done ? 'text-slate-600 dark:text-slate-300' : disabled ? 'text-slate-400 dark:text-slate-600' : 'text-slate-900 dark:text-white',
                  )}>
                    {activity.title}
                  </p>

                  {/* Footer badge */}
                  {done ? (
                    <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={10} strokeWidth={3} />
                      {t('chapterDetail.done')}
                    </span>
                  ) : activity.required ? (
                    <span className="self-start rounded-md bg-amber-100 px-1.5 py-0.5 text-[9px] font-black text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                      {t('learnPath.required')}
                    </span>
                  ) : (
                    <span className="text-[9px] font-medium text-slate-300 dark:text-slate-700">
                      {t('learnPath.optional')}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
              {t('chapterDetail.comingSoon')}
            </p>
          </div>
        )}
      </section>

      {/* Completion rule footer strip */}
      <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-3 text-center dark:border-slate-700">
        <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
          {t('chapterDetail.completionRule', {
            score: chapter.completionRules.minQuizScore,
            count: chapter.completionRules.minFlashcardsReviewed,
          })}
        </p>
      </div>

      {activePanel && (
        <section
          ref={panelRef}
          className="scroll-mt-20 rounded-3xl border border-indigo-100 bg-indigo-50 p-5 shadow-sm dark:border-indigo-900/40 dark:bg-indigo-950/20"
        >
          {activePanel === 'grammar' && (
            <div className="space-y-3">
              <PanelTitle icon={BookOpen} title={t('chapterDetail.grammarLessons')} />
              {grammarLoading ? (
                <PracticeBox>{t('chapterDetail.loadingGrammar')}</PracticeBox>
              ) : grammarTopics.length > 0 ? (
                <div className="space-y-2">
                  {grammarTopics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => openGrammarTopic(topic.id)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-left text-sm font-black text-slate-800 shadow-sm transition-colors hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-indigo-300"
                    >
                      {topic.title}
                      <BookOpen size={15} className="text-slate-400" />
                    </button>
                  ))}
                </div>
              ) : (
                <FallbackMessage message={t('chapterDetail.noGrammarTopics')} />
              )}
            </div>
          )}

          {activePanel === 'quiz' && (
            <div className="space-y-3">
              <PanelTitle icon={HelpCircle} title={t('chapterDetail.grammarQuizTitle')} />
              <FallbackMessage message={t('chapterDetail.noGrammarForQuiz')} />
            </div>
          )}

          {activePanel === 'story' && (
            <div className="space-y-3">
              <PanelTitle icon={Sparkles} title={staticReading?.title ?? chapter.storyPrompt.title} />
              {storyLoading ? (
                <PracticeBox>{t('chapterDetail.loadingStory')}</PracticeBox>
              ) : staticReading ? (
                <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
                  <p className="text-base font-semibold leading-7 text-slate-800 dark:text-slate-100">
                    {staticReading.content}
                  </p>
                  <p className="mt-4 text-sm font-medium leading-6 text-slate-500 dark:text-slate-400">
                    {staticReading.translation}
                  </p>
                </div>
              ) : (
                <FallbackMessage message={t('chapterDetail.noStory')} />
              )}
            </div>
          )}

          {activePanel === 'listening' && (
            <div className="space-y-3">
              <PanelTitle icon={Headphones} title={chapter.listeningPrompt.title} />
              <PracticeBox>
                <p>{chapter.listeningPrompt.task}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void playListeningPractice()}
                    className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-indigo-700"
                  >
                    <Volume2 size={14} />
                    {t('chapterDetail.listen')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void stop()}
                    className="inline-flex items-center gap-2 rounded-2xl bg-slate-200 px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-700 transition-colors hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
                  >
                    <Square size={12} />
                    {t('chapterDetail.stop')}
                  </button>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">{t('chapterDetail.speed')}</span>
                  <div className="flex gap-1">
                    {([0.5, 0.75, 1.0, 1.25, 1.5] as const).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setListeningRate(rate)}
                        className={cn(
                          'rounded-lg px-2 py-1 text-[10px] font-black transition-colors',
                          listeningRate === rate
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700',
                        )}
                      >
                        {rate === 1.0 ? '1×' : `${rate}×`}
                      </button>
                    ))}
                  </div>
                </div>
                {chapter.listeningPrompt.script ? (
                  <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {t('chapterDetail.listeningText')}
                    </p>
                    <p className="mt-2 text-sm font-black leading-6 text-slate-800 dark:text-slate-100">
                      {chapter.listeningPrompt.script}
                    </p>
                    {chapter.listeningPrompt.translation && (
                      <p className="mt-3 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">
                        {chapter.listeningPrompt.translation}
                      </p>
                    )}
                  </div>
                ) : storyLoading ? (
                  <p className="mt-4 text-sm font-black text-slate-400">{t('chapterDetail.loadingListening')}</p>
                ) : staticReading ? (
                  <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {t('chapterDetail.listeningText')}
                    </p>
                    <p className="mt-2 text-sm font-black leading-6 text-slate-800 dark:text-slate-100">
                      {staticReading.content}
                    </p>
                    <p className="mt-3 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">
                      {staticReading.translation}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-2">
                    {listeningLines.map((line) => (
                      <div
                        key={line}
                        className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                )}
                {(speechError || mobileTip) && (
                  <p className="mt-3 rounded-2xl bg-slate-50 px-4 py-3 text-xs font-medium text-slate-500 dark:bg-slate-950 dark:text-slate-400">
                    {speechError ?? mobileTip}
                  </p>
                )}
              </PracticeBox>
            </div>
          )}

          {activePanel === 'writing' && (
            <div className="space-y-3">
              <PanelTitle icon={PenLine} title={chapter.writingPrompt.title} />
              <PracticeBox>
                <p>{chapter.writingPrompt.prompt}</p>
                <textarea
                  value={writingText}
                  onChange={(event) => setWritingText(event.target.value)}
                  rows={5}
                  className="mt-4 w-full resize-none rounded-2xl border border-slate-200 bg-white p-3 text-sm font-medium text-slate-800 outline-none transition-colors focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  placeholder={t('chapterDetail.minWords', { count: chapter.writingPrompt.minWords })}
                />
                <button
                  type="button"
                  onClick={() => void saveWriting()}
                  className={cn(
                    'mt-3 rounded-2xl px-4 py-2.5 text-xs font-black uppercase tracking-widest transition-colors',
                    writingText.trim().split(/\s+/).filter(Boolean).length >= chapter.writingPrompt.minWords
                      ? 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200'
                      : 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600',
                  )}
                >
                  {t('chapterDetail.saveWriting')}
                </button>
                <button
                  type="button"
                  onClick={() => void checkWritingWithAI()}
                  disabled={writingChecking || !writingText.trim()}
                  className="ml-2 inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800"
                >
                  {writingChecking ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                  {t('chapterDetail.checkWithAI')}
                </button>
                {writingFeedback && (
                  <div className="mt-4 whitespace-pre-wrap rounded-2xl border border-indigo-100 bg-indigo-50 p-4 text-sm font-semibold leading-6 text-slate-700 dark:border-indigo-900/40 dark:bg-indigo-950/20 dark:text-slate-200">
                    {writingFeedback}
                  </div>
                )}
              </PracticeBox>
            </div>
          )}

          {activePanel === 'speaking' && (
            <div className="space-y-3">
              <PanelTitle icon={Mic} title={t('chapterDetail.speakingRoleplay')} />
              <PracticeBox>
                <p>
                  {t('chapterDetail.speakFor60s', { goal: chapter.realLifeGoal })}
                </p>
                <p className="mt-3">
                  {t('chapterDetail.includeVocab', { themes: chapter.vocabThemes.join(', ') || chapter.level })}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void startSpeakingRecording()}
                    disabled={speakingListening}
                    className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
                  >
                    {speakingListening ? <MicOff size={14} /> : <Mic size={14} />}
                    {speakingListening ? t('chapterDetail.listening') : t('chapterDetail.record')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void checkSpeakingWithAI()}
                    disabled={speakingChecking || !speakingTranscript.trim()}
                    className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800"
                  >
                    {speakingChecking ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    {t('chapterDetail.checkWithAI')}
                  </button>
                </div>
                {speakingTranscript && (
                  <div className="mt-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('chapterDetail.transcript')}</p>
                    <p className="mt-2 text-sm font-black text-slate-800 dark:text-slate-100">
                      {speakingTranscript}
                    </p>
                  </div>
                )}
                {speakingError && (
                  <p className="mt-3 rounded-2xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-600 dark:bg-rose-950/30 dark:text-rose-300">
                    {speakingError}
                  </p>
                )}
                {speakingFeedback && (
                  <div className="mt-4 whitespace-pre-wrap rounded-2xl border border-indigo-100 bg-indigo-50 p-4 text-sm font-semibold leading-6 text-slate-700 dark:border-indigo-900/40 dark:bg-indigo-950/20 dark:text-slate-200">
                    {speakingFeedback}
                  </div>
                )}
              </PracticeBox>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function PanelTitle({ icon: Icon, title }: { icon: ComponentType<{ size?: number; className?: string }>; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-indigo-600 dark:bg-slate-900 dark:text-indigo-300">
        <Icon size={16} />
      </span>
      <h3 className="text-base font-black text-slate-900 dark:text-white">{title}</h3>
    </div>
  );
}

function PracticeBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-4 text-sm font-semibold leading-6 text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200">
      {children}
    </div>
  );
}

function FallbackMessage({ message = 'Practice activity coming soon.' }: { message?: string }) {
  return (
    <PracticeBox>
      {message}
    </PracticeBox>
  );
}
