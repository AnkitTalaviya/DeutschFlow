import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Headphones,
  HelpCircle,
  Layers3,
  Loader2,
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
import { ActivityCard } from './ActivityCard';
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
    <div className="mx-auto max-w-3xl space-y-5 pb-8">
      <header className="sticky top-0 z-10 -mx-4 bg-[#FAF6EC]/95 px-4 py-3 backdrop-blur dark:bg-[#0E2547]/95 sm:-mx-6 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to course"
            className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              {chapter.level} Course · Chapter {chapter.order}
            </p>
            <h1 className="truncate text-lg font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
              {chapter.title}
            </h1>
          </div>
        </div>
      </header>

      <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-black uppercase tracking-widest text-[#3B7A4D] dark:text-emerald-300">
              Real-life goal
            </p>
            <h2 className="mt-2 text-2xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
              {chapter.subtitle}
            </h2>
            <p className="mt-2 text-sm font-semibold leading-6 text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              {chapter.realLifeGoal}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF6EC] px-4 py-3 text-right dark:bg-[#0E2547]">
            <p className="text-2xl font-black text-[#0E2547] dark:text-[#FAF6EC]">{progress.completionPercent}%</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Complete
            </p>
          </div>
        </div>
        <ProgressBar value={progress.completionPercent} className="mt-4" />
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-[rgba(14,37,71,0.10)] px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]">
            {chapter.estimatedMinutes} min
          </span>
          <span className="rounded-full border border-[rgba(14,37,71,0.10)] px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]">
            {chapter.difficulty}
          </span>
          {locked && (
            <span className="rounded-full bg-amber-100 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#C9A24E] dark:bg-amber-900/30 dark:text-[#C9A24E]">
              Locked
            </span>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <p className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          You will learn
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {chapter.outcomes.map((outcome) => (
            <div key={outcome} className="flex gap-2 rounded-2xl bg-[#FAF6EC] p-3 dark:bg-[#0E2547]">
              <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-[#3B7A4D]" />
              <p className="text-xs font-semibold leading-5 text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{outcome}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Activities
            </p>
            <p className="mt-1 text-sm font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Content opens only when you choose an activity.
            </p>
          </div>
        </div>
        {resolvedChapter.activities.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {resolvedChapter.activities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                locked={locked || activity.status === 'locked'}
                completed={completedActivityIds.has(activity.id)}
                onAction={() => void handleActivity(activity.id)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-6 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
            <p className="text-sm font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Practice activity coming soon.
            </p>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <p className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          Completion Checklist
        </p>
        <div className="mt-4 space-y-2">
          {chapter.completionRules.requiredActivityIds.map((activityId) => {
            const activity = chapter.activities.find((entry) => entry.id === activityId);
            const done = completedActivityIds.has(activityId);
            return (
              <div key={activityId} className="flex items-center gap-2 text-sm font-bold">
                <CheckCircle2 size={16} className={done ? 'text-[#3B7A4D]' : 'text-[rgba(14,37,71,0.10)] dark:text-[rgba(250,246,236,0.10)]'} />
                <span className={done ? 'text-[#0E2547] dark:text-[#FAF6EC]' : 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]'}>
                  {activity?.title ?? 'Required activity'}
                </span>
              </div>
            );
          })}
          <div className="flex items-center gap-2 text-sm font-bold">
            <HelpCircle size={16} className={progress.quizBestScore >= chapter.completionRules.minQuizScore ? 'text-[#3B7A4D]' : 'text-[rgba(14,37,71,0.10)] dark:text-[rgba(250,246,236,0.10)]'} />
            <span className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              Quiz score {progress.quizBestScore}% / {chapter.completionRules.minQuizScore}%
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold">
            <Layers3 size={16} className={progress.flashcardsReviewed >= chapter.completionRules.minFlashcardsReviewed ? 'text-[#3B7A4D]' : 'text-[rgba(14,37,71,0.10)] dark:text-[rgba(250,246,236,0.10)]'} />
            <span className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              Flashcards reviewed {progress.flashcardsReviewed} / {chapter.completionRules.minFlashcardsReviewed}
            </span>
          </div>
        </div>
      </section>

      {activePanel && (
        <section
          ref={panelRef}
          className="scroll-mt-20 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]"
        >
          {activePanel === 'grammar' && (
            <div className="space-y-3">
              <PanelTitle icon={BookOpen} title="Grammar lessons" />
              {grammarLoading ? (
                <PracticeBox>Loading grammar lessons...</PracticeBox>
              ) : grammarTopics.length > 0 ? (
                <div className="space-y-2">
                  {grammarTopics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => openGrammarTopic(topic.id)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white px-4 py-3 text-left text-sm font-bold text-[#0E2547] transition-colors hover:text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[#FAF6EC] dark:hover:text-[#C9A24E]"
                    >
                      {topic.title}
                      <BookOpen size={15} className="text-slate-400" />
                    </button>
                  ))}
                </div>
              ) : (
                <FallbackMessage message="No grammar topics in this chapter." />
              )}
            </div>
          )}

          {activePanel === 'quiz' && (
            <div className="space-y-3">
              <PanelTitle icon={HelpCircle} title="Grammar Quiz" />
              <FallbackMessage message="No grammar topics available for this chapter. Open the Grammar activity first to load topics." />
            </div>
          )}

          {activePanel === 'story' && (
            <div className="space-y-3">
              <PanelTitle icon={Sparkles} title={staticReading?.title ?? chapter.storyPrompt.title} />
              {storyLoading ? (
                <PracticeBox>Loading story...</PracticeBox>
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
                <FallbackMessage message="No story content available for this chapter." />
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
                    className="inline-flex items-center gap-2 rounded-full bg-[#0E2547] px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-[#FAF6EC] transition-colors dark:bg-[#C9A24E] dark:text-[#0E2547]"
                  >
                    <Volume2 size={14} />
                    Listen
                  </button>
                  <button
                    type="button"
                    onClick={() => void stop()}
                    className="inline-flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] transition-colors dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
                  >
                    <Square size={12} />
                    Stop
                  </button>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Speed</span>
                  <div className="flex gap-1">
                    {([0.5, 0.75, 1.0, 1.25, 1.5] as const).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setListeningRate(rate)}
                        className={cn(
                          'rounded-lg px-2 py-1 text-[10px] font-black transition-colors',
                          listeningRate === rate
                            ? 'bg-[#C9A24E] text-[#0E2547]'
                            : 'bg-[rgba(14,37,71,0.05)] text-[rgba(14,37,71,0.55)] hover:bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.55)] dark:hover:bg-[rgba(250,246,236,0.10)]',
                        )}
                      >
                        {rate === 1.0 ? '1×' : `${rate}×`}
                      </button>
                    ))}
                  </div>
                </div>
                {storyLoading ? (
                  <p className="mt-4 text-sm font-black text-slate-400">Loading listening story...</p>
                ) : staticReading ? (
                  <div className="mt-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                      Listening text
                    </p>
                    <p className="mt-2 text-sm font-bold leading-6 text-[#0E2547] dark:text-[#FAF6EC]">
                      {staticReading.content}
                    </p>
                    <p className="mt-3 text-xs font-semibold leading-5 text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                      {staticReading.translation}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-2">
                    {listeningLines.map((line) => (
                      <div
                        key={line}
                        className="rounded-xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] px-3 py-2 text-[#0E2547] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547] dark:text-[#FAF6EC]"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                )}
                {(speechError || mobileTip) && (
                  <p className="mt-3 rounded-2xl bg-[#FAF6EC] px-4 py-3 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:bg-[#0E2547] dark:text-[rgba(250,246,236,0.55)]">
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
                  className="mt-4 w-full resize-none rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-3 text-sm font-medium text-[#0E2547] outline-none transition-colors focus:border-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[#FAF6EC]"
                  placeholder={`Minimum ${chapter.writingPrompt.minWords} words`}
                />
                <button
                  type="button"
                  onClick={() => void saveWriting()}
                  className={cn(
                    'mt-3 rounded-2xl px-4 py-2.5 text-xs font-black uppercase tracking-widest transition-colors',
                    writingText.trim().split(/\s+/).filter(Boolean).length >= chapter.writingPrompt.minWords
                      ? 'bg-[#0E2547] text-[#FAF6EC] hover:opacity-90 dark:bg-[#C9A24E] dark:text-[#0E2547]'
                      : 'cursor-not-allowed bg-[rgba(14,37,71,0.05)] text-[rgba(14,37,71,0.38)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.38)]',
                  )}
                >
                  Save Writing
                </button>
                <button
                  type="button"
                  onClick={() => void checkWritingWithAI()}
                  disabled={writingChecking || !writingText.trim()}
                  className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#C9A24E] px-4 py-2.5 text-xs font-black uppercase tracking-widest text-[#0E2547] transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {writingChecking ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                  Check with AI
                </button>
                {writingFeedback && (
                  <div className="mt-4 whitespace-pre-wrap rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 text-sm font-semibold leading-6 text-[#0E2547] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547] dark:text-[#FAF6EC]">
                    {writingFeedback}
                  </div>
                )}
              </PracticeBox>
            </div>
          )}

          {activePanel === 'speaking' && (
            <div className="space-y-3">
              <PanelTitle icon={Mic} title="Speaking roleplay" />
              <PracticeBox>
                <p>
                  Speak for 60 seconds about this chapter goal: {chapter.realLifeGoal}
                </p>
                <p className="mt-3">
                  Include at least three vocabulary words from {chapter.vocabThemes.join(', ') || chapter.level}.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void startSpeakingRecording()}
                    disabled={speakingListening}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0E2547] px-4 py-2.5 text-xs font-black uppercase tracking-widest text-[#FAF6EC] transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#FAF6EC] dark:text-[#0E2547]"
                  >
                    {speakingListening ? <MicOff size={14} /> : <Mic size={14} />}
                    {speakingListening ? 'Listening...' : 'Record'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void checkSpeakingWithAI()}
                    disabled={speakingChecking || !speakingTranscript.trim()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C9A24E] px-4 py-2.5 text-xs font-black uppercase tracking-widest text-[#0E2547] transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {speakingChecking ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    Check with AI
                  </button>
                </div>
                {speakingTranscript && (
                  <div className="mt-4 rounded-2xl bg-[#FAF6EC] p-4 dark:bg-[#0E2547]">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Transcript</p>
                    <p className="mt-2 text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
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
                  <div className="mt-4 whitespace-pre-wrap rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 text-sm font-semibold leading-6 text-[#0E2547] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547] dark:text-[#FAF6EC]">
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
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] bg-white text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <Icon size={16} />
      </span>
      <h3 className="text-base font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">{title}</h3>
    </div>
  );
}

function PracticeBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 text-sm font-semibold leading-6 text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]">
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
