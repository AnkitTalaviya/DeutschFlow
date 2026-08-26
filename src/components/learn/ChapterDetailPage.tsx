import { useEffect, useMemo, useRef, useState, type CSSProperties, type ComponentType, type ElementType, type ReactNode } from 'react';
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
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import type { AppView } from '../../types';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { ProgressBar } from '../ui/ProgressBar';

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

const ACTIVITY_ICONS: Record<string, ElementType> = {
  grammar: BookOpen,
  flashcards: Layers3,
  pronunciation: Volume2,
  story: BookOpen,
  quiz: HelpCircle,
  listening: Headphones,
  writing: PenLine,
  speaking: Mic,
};

const ACTIVITY_PALETTE: Record<string, { icon: string; bg: string }> = {
  grammar:       { icon: colors.semantic.ai,        bg: 'rgba(123,140,255,0.12)' },
  flashcards:    { icon: colors.brand.coral,         bg: colors.brand.coralGlow },
  pronunciation: { icon: colors.semantic.attention,  bg: 'rgba(255,178,62,0.12)' },
  story:         { icon: colors.semantic.attention,  bg: 'rgba(255,178,62,0.10)' },
  quiz:          { icon: colors.semantic.error,      bg: 'rgba(255,122,138,0.12)' },
  listening:     { icon: colors.semantic.success,    bg: 'rgba(107,226,181,0.12)' },
  writing:       { icon: colors.semantic.successDim, bg: 'rgba(107,226,181,0.10)' },
  speaking:      { icon: colors.brand.coral,         bg: colors.brand.coralGlow },
};

const col: CSSProperties = { display: 'flex', flexDirection: 'column' };
const row: CSSProperties = { display: 'flex', alignItems: 'center' };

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
  const [grammarError, setGrammarError] = useState<string | null>(null);
  const [staticReading, setStaticReading] = useState<StaticReading | null>(null);
  const [storyLoading, setStoryLoading] = useState(false);
  const [storyError, setStoryError] = useState<string | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const resolvedChapter = useMemo(() => safeResolveChapter(chapter), [chapter]);
  const pronunciationItems = useMemo(() => buildChapterPronunciationItems(chapter), [chapter]);
  const listeningLines = useMemo(() => buildChapterListeningLines(chapter), [chapter]);
  const storyFeature = getFeatureAvailability('story_generation');
  const aiFeedbackFeature = getFeatureAvailability('grammar_explanations');
  const locked = progress.status === 'locked';
  const completedActivityIds = new Set(progress.completedActivityIds);
  const [openOutcomes, setOpenOutcomes] = useState(false);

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
    setGrammarError(null);
    try {
      const topics = await grammarRepository.getTopics({ ids: chapter.grammarTopicIds });
      setGrammarTopics(topics);
      return topics;
    } catch (error) {
      console.error('Chapter grammar load failed:', error);
      setGrammarError(t('common.loadError'));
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
    setStoryError(null);
    try {
      const reading = chapter.storyPrompt.fallbackStaticReadingId
        ? await storyRepository.getReadingById(chapter.storyPrompt.fallbackStaticReadingId)
        : await storyRepository.getReadingForChapter(chapter.id);
      setStaticReading(reading);
      return reading;
    } catch (error) {
      console.error('Chapter story load failed:', error);
      setStoryError(t('common.loadError'));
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
        feature: 'writingFeedback',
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
        feature: 'pronunciationFeedback',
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

  const wordCount = writingText.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', paddingBottom: 32 }}>

      {/* ── Sticky header ─────────────────────────────────────────────────────── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 10,
        background: colors.background.glass,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${colors.line.default}`,
        padding: '12px 16px',
        margin: '0 -16px 16px',
      }}>
        <div style={{ ...row, gap: 12 }}>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to course"
            style={{
              flexShrink: 0, width: 36, height: 36,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: radius.lg,
              background: colors.surface.s2,
              border: `1px solid ${colors.line.default}`,
              color: colors.text.secondary, cursor: 'pointer',
            }}
          >
            <ArrowLeft size={16} />
          </button>
          <div style={{ minWidth: 0, flex: 1 }}>
            <p style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              color: colors.text.quaternary, margin: 0,
            }}>
              {chapter.level} · {t('learnPath.chapter', { order: chapter.order })}
            </p>
            <h1 style={{
              fontFamily: fonts.display, fontSize: 16, fontWeight: 700,
              letterSpacing: '-0.02em', color: colors.text.primary,
              margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {chapter.title}
            </h1>
          </div>
          <span style={{
            flexShrink: 0, fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
            padding: '4px 10px', borderRadius: radius.full,
            background: colors.brand.coralGlow, color: colors.brand.coral,
          }}>
            {progress.completionPercent}%
          </span>
        </div>
      </header>

      {/* ── Hero card ─────────────────────────────────────────────────────────── */}
      <section style={{
        overflow: 'hidden', borderRadius: radius['3xl'],
        border: `1px solid ${colors.line.default}`,
        background: colors.surface.s1, marginBottom: 12,
      }}>
        <div style={{ height: 2, background: `linear-gradient(90deg, ${colors.brand.coral}, ${colors.semantic.ai})` }} />
        <div style={{ padding: 20 }}>
          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <p style={{
                fontFamily: fonts.mono, fontSize: 9, fontWeight: 700,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: colors.brand.coral, margin: 0,
              }}>
                {t('chapterDetail.realLifeGoal')}
              </p>
              <h2 style={{
                fontFamily: fonts.display, fontSize: 18, fontWeight: 700,
                letterSpacing: '-0.02em', color: colors.text.primary,
                margin: '4px 0', lineHeight: 1.2,
              }}>
                {chapter.subtitle}
              </h2>
              <p style={{
                fontFamily: fonts.body, fontSize: 13, fontWeight: 400,
                lineHeight: 1.5, color: colors.text.secondary, margin: 0,
              }}>
                {chapter.realLifeGoal}
              </p>
            </div>
            <div style={{ ...col, flexShrink: 0, alignItems: 'flex-end', gap: 6 }}>
              <span style={{
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                padding: '3px 10px', borderRadius: radius.full,
                background: colors.surface.s3, color: colors.text.tertiary,
              }}>
                {chapter.estimatedMinutes} min
              </span>
              {locked && (
                <span style={{
                  fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                  padding: '3px 10px', borderRadius: radius.full,
                  background: 'rgba(255,178,62,0.15)', color: colors.semantic.attention,
                }}>
                  {t('chapterDetail.locked')}
                </span>
              )}
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ ...row, justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, color: colors.text.tertiary }}>
                {doneCount === 0
                  ? t('chapterDetail.notStarted')
                  : doneCount === totalCount
                  ? t('chapterDetail.allDone')
                  : t('chapterDetail.activitiesDone', { done: doneCount, total: totalCount })}
              </span>
              <span style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.text.tertiary }}>
                {doneCount}/{totalCount}
              </span>
            </div>
            <ProgressBar value={progress.completionPercent / 100} size="sm" />
          </div>
        </div>
      </section>

      {/* ── Collapsible outcomes ───────────────────────────────────────────────── */}
      {chapter.outcomes.length > 0 && (
        <section style={{
          overflow: 'hidden', borderRadius: radius['3xl'],
          border: `1px solid ${colors.line.default}`,
          background: colors.surface.s1, marginBottom: 12,
        }}>
          <button
            type="button"
            onClick={() => setOpenOutcomes((v) => !v)}
            style={{
              display: 'flex', width: '100%', alignItems: 'center',
              justifyContent: 'space-between', gap: 12,
              padding: '14px 20px', background: 'none', border: 'none',
              cursor: 'pointer', textAlign: 'left',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle2 size={15} color={colors.semantic.success} />
              <span style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 700, color: colors.text.primary }}>
                {t('chapterDetail.youWillLearn')}
              </span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, color: colors.text.tertiary }}>
              {openOutcomes ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              {openOutcomes ? t('common.hide') : t('common.show')}
            </span>
          </button>
          {openOutcomes && (
            <div style={{ borderTop: `1px solid ${colors.line.soft}`, padding: '16px 20px 20px' }}>
              <ul style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                gap: 8, margin: 0, padding: 0, listStyle: 'none',
              }}>
                {chapter.outcomes.map((outcome) => (
                  <li key={outcome} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <span style={{
                      marginTop: 7, width: 5, height: 5, flexShrink: 0,
                      borderRadius: '50%', background: colors.semantic.success,
                    }} />
                    <span style={{
                      fontFamily: fonts.body, fontSize: 12, fontWeight: 400,
                      lineHeight: 1.6, color: colors.text.secondary,
                    }}>
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* ── Activity tiles ─────────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 12 }}>
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 10 }}>
          <p style={{
            fontFamily: fonts.mono, fontSize: 9, fontWeight: 700,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: colors.text.quaternary, margin: 0,
          }}>
            {t('chapterDetail.activities')}
          </p>
          {doneCount > 0 && (
            <p style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.semantic.success, margin: 0 }}>
              {doneCount}/{totalCount} {t('chapterDetail.done')}
            </p>
          )}
        </div>

        {resolvedChapter.activities.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {resolvedChapter.activities.map((activity) => {
              const Icon = ACTIVITY_ICONS[activity.type] ?? MessageCircle;
              const typeLabel = ACTIVITY_TYPE_LABELS[activity.type] ?? activity.type;
              const palette = ACTIVITY_PALETTE[activity.type] ?? ACTIVITY_PALETTE.grammar;
              const done = completedActivityIds.has(activity.id);
              const isActivityLocked = locked || activity.status === 'locked';
              const disabled = isActivityLocked || !activity.available;
              return (
                <button
                  key={activity.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => void handleActivity(activity.id)}
                  style={{
                    ...col, gap: 12, borderRadius: radius['2xl'], padding: 16, textAlign: 'left',
                    border: `1px solid ${done ? 'rgba(107,226,181,0.25)' : colors.line.soft}`,
                    background: done
                      ? 'rgba(107,226,181,0.06)'
                      : disabled
                      ? colors.surface.s2
                      : colors.surface.s1,
                    opacity: disabled && !done ? 0.55 : 1,
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    transition: 'transform 150ms ease',
                  }}
                  onMouseDown={(e) => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.97)'; }}
                  onMouseUp={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
                >
                  {/* Icon row */}
                  <div style={{ ...row, gap: 8 }}>
                    <span style={{
                      flexShrink: 0, width: 36, height: 36,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      borderRadius: radius.lg,
                      background: done ? 'rgba(107,226,181,0.15)' : disabled ? colors.surface.s3 : palette.bg,
                      color: done ? colors.semantic.success : disabled ? colors.text.quaternary : palette.icon,
                    }}>
                      {isActivityLocked ? <Lock size={14} /> : done ? <CheckCircle2 size={14} /> : <Icon size={14} />}
                    </span>
                    <span style={{ minWidth: 0, flex: 1 }}>
                      <p style={{
                        fontFamily: fonts.mono, fontSize: 9, fontWeight: 700,
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                        color: done ? colors.semantic.success : disabled ? colors.text.quaternary : palette.icon,
                        margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {typeLabel}
                      </p>
                    </span>
                    <span style={{ flexShrink: 0, fontFamily: fonts.mono, fontSize: 9, fontWeight: 600, color: colors.text.quaternary }}>
                      {activity.estimatedMinutes}m
                    </span>
                  </div>

                  {/* Activity title */}
                  <p style={{
                    fontFamily: fonts.body, fontSize: 14, fontWeight: 600, lineHeight: 1.3,
                    color: done ? colors.text.secondary : disabled ? colors.text.quaternary : colors.text.primary,
                    margin: 0,
                  }}>
                    {/* Activity titles come from backend chapter content, where
                        some are plain text and some (C1 chapter 1) are i18n
                        keys. defaultValue makes both work: a key resolves, and
                        anything that is not a key passes through unchanged
                        instead of rendering as the literal string. */}
                    {t(activity.title, { defaultValue: activity.title })}
                  </p>

                  {/* Footer badge */}
                  {done ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.semantic.success }}>
                      <CheckCircle2 size={10} strokeWidth={3} />
                      {t('chapterDetail.done')}
                    </span>
                  ) : activity.required ? (
                    <span style={{
                      alignSelf: 'flex-start', fontFamily: fonts.mono, fontSize: 9, fontWeight: 700,
                      padding: '2px 7px', borderRadius: radius.sm,
                      background: 'rgba(255,178,62,0.15)', color: colors.semantic.attention,
                    }}>
                      {t('learnPath.required')}
                    </span>
                  ) : (
                    <span style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 500, color: colors.text.quaternary }}>
                      {t('learnPath.optional')}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div style={{
            borderRadius: radius['3xl'], border: `1px dashed ${colors.line.default}`,
            background: colors.surface.s1, padding: 24, textAlign: 'center',
          }}>
            <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 500, color: colors.text.tertiary, margin: 0 }}>
              {t('chapterDetail.comingSoon')}
            </p>
          </div>
        )}
      </section>

      {/* ── Completion rule strip ─────────────────────────────────────────────── */}
      <div style={{
        borderRadius: radius['2xl'], border: `1px dashed ${colors.line.default}`,
        padding: '10px 16px', textAlign: 'center', marginBottom: 12,
      }}>
        <p style={{ fontFamily: fonts.body, fontSize: 11, fontWeight: 400, color: colors.text.tertiary, margin: 0 }}>
          {t('chapterDetail.completionRule', {
            score: chapter.completionRules.minQuizScore,
            count: chapter.completionRules.minFlashcardsReviewed,
          })}
        </p>
      </div>

      {/* ── Active panel ──────────────────────────────────────────────────────── */}
      {activePanel && (
        <section
          ref={panelRef}
          style={{
            scrollMarginTop: 80, borderRadius: radius.sheet,
            border: `1px solid ${colors.line.default}`,
            background: colors.surface.s1, padding: 20,
          }}
        >

          {activePanel === 'grammar' && (
            <div style={{ ...col, gap: 12 }}>
              <PanelTitle icon={BookOpen} title={t('chapterDetail.grammarLessons')} iconColor={colors.semantic.ai} />
              {grammarLoading ? (
                <PracticeBox>{t('chapterDetail.loadingGrammar')}</PracticeBox>
              ) : grammarError ? (
                <FallbackMessage message={grammarError} />
              ) : grammarTopics.length > 0 ? (
                <div style={{ ...col, gap: 8 }}>
                  {grammarTopics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => openGrammarTopic(topic.id)}
                      style={{
                        display: 'flex', width: '100%', alignItems: 'center',
                        justifyContent: 'space-between', gap: 12,
                        borderRadius: radius['2xl'],
                        background: colors.surface.s2,
                        border: `1px solid ${colors.line.default}`,
                        padding: '12px 16px', textAlign: 'left',
                        fontFamily: fonts.body, fontSize: 14, fontWeight: 600,
                        color: colors.text.primary, cursor: 'pointer',
                      }}
                    >
                      {topic.title}
                      <BookOpen size={15} color={colors.text.tertiary} />
                    </button>
                  ))}
                </div>
              ) : (
                <FallbackMessage message={t('chapterDetail.noGrammarTopics')} />
              )}
            </div>
          )}

          {activePanel === 'quiz' && (
            <div style={{ ...col, gap: 12 }}>
              <PanelTitle icon={HelpCircle} title={t('chapterDetail.grammarQuizTitle')} iconColor={colors.semantic.error} />
              <FallbackMessage message={t('chapterDetail.noGrammarForQuiz')} />
            </div>
          )}

          {activePanel === 'story' && (
            <div style={{ ...col, gap: 12 }}>
              <PanelTitle icon={Sparkles} title={staticReading?.title ?? chapter.storyPrompt.title} iconColor={colors.semantic.attention} />
              {storyLoading ? (
                <PracticeBox>{t('chapterDetail.loadingStory')}</PracticeBox>
              ) : storyError ? (
                <FallbackMessage message={storyError} />
              ) : staticReading ? (
                <div style={{
                  borderRadius: radius['2xl'],
                  background: colors.surface.s2,
                  border: `1px solid ${colors.line.soft}`,
                  padding: 16,
                }}>
                  <p style={{ fontFamily: fonts.body, fontSize: 15, fontWeight: 500, lineHeight: 1.7, color: colors.text.primary, margin: 0 }}>
                    {staticReading.content}
                  </p>
                  <p style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 400, lineHeight: 1.6, color: colors.text.secondary, margin: '12px 0 0' }}>
                    {staticReading.translation}
                  </p>
                </div>
              ) : (
                <FallbackMessage message={t('chapterDetail.noStory')} />
              )}
            </div>
          )}

          {activePanel === 'listening' && (
            <div style={{ ...col, gap: 12 }}>
              <PanelTitle icon={Headphones} title={chapter.listeningPrompt.title} iconColor={colors.semantic.success} />
              <PracticeBox>
                <p style={{ margin: 0 }}>{chapter.listeningPrompt.task}</p>
                {/* Playback controls */}
                <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => void playListeningPractice()}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      borderRadius: radius['2xl'], background: colors.brand.coral,
                      border: 'none', padding: '9px 16px',
                      fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                      color: 'white', cursor: 'pointer',
                    }}
                  >
                    <Volume2 size={14} />
                    {t('chapterDetail.listen')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void stop()}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      borderRadius: radius['2xl'], background: colors.surface.s3,
                      border: `1px solid ${colors.line.default}`, padding: '9px 16px',
                      fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                      color: colors.text.secondary, cursor: 'pointer',
                    }}
                  >
                    <Square size={12} />
                    {t('chapterDetail.stop')}
                  </button>
                </div>
                {/* Speed selector */}
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    fontFamily: fonts.mono, fontSize: 9, fontWeight: 700,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: colors.text.quaternary,
                  }}>
                    {t('chapterDetail.speed')}
                  </span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {([0.5, 0.75, 1.0, 1.25, 1.5] as const).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setListeningRate(rate)}
                        style={{
                          borderRadius: radius.sm, padding: '3px 8px',
                          fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                          border: 'none', cursor: 'pointer',
                          background: listeningRate === rate ? colors.brand.coral : colors.surface.s3,
                          color: listeningRate === rate ? 'white' : colors.text.tertiary,
                          transition: 'background 150ms ease',
                        }}
                      >
                        {rate === 1.0 ? '1×' : `${rate}×`}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Script or reading content */}
                {chapter.listeningPrompt.script ? (
                  <div style={{
                    marginTop: 16, borderRadius: radius['2xl'],
                    border: `1px solid ${colors.line.soft}`,
                    background: colors.surface.s2, padding: 16,
                  }}>
                    <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.text.quaternary, margin: 0 }}>
                      {t('chapterDetail.listeningText')}
                    </p>
                    <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 600, lineHeight: 1.6, color: colors.text.primary, margin: '8px 0 0' }}>
                      {chapter.listeningPrompt.script}
                    </p>
                    {chapter.listeningPrompt.translation && (
                      <p style={{ fontFamily: fonts.body, fontSize: 12, fontWeight: 400, lineHeight: 1.5, color: colors.text.secondary, margin: '10px 0 0' }}>
                        {chapter.listeningPrompt.translation}
                      </p>
                    )}
                  </div>
                ) : storyLoading ? (
                  <p style={{ marginTop: 16, fontFamily: fonts.body, fontSize: 14, fontWeight: 500, color: colors.text.tertiary }}>
                    {t('chapterDetail.loadingListening')}
                  </p>
                ) : staticReading ? (
                  <div style={{
                    marginTop: 16, borderRadius: radius['2xl'],
                    border: `1px solid ${colors.line.soft}`,
                    background: colors.surface.s2, padding: 16,
                  }}>
                    <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.text.quaternary, margin: 0 }}>
                      {t('chapterDetail.listeningText')}
                    </p>
                    <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 600, lineHeight: 1.6, color: colors.text.primary, margin: '8px 0 0' }}>
                      {staticReading.content}
                    </p>
                    <p style={{ fontFamily: fonts.body, fontSize: 12, fontWeight: 400, lineHeight: 1.5, color: colors.text.secondary, margin: '10px 0 0' }}>
                      {staticReading.translation}
                    </p>
                  </div>
                ) : (
                  <div style={{ marginTop: 16, ...col, gap: 8 }}>
                    {listeningLines.map((line) => (
                      <div
                        key={line}
                        style={{
                          borderRadius: radius.xl, border: `1px solid ${colors.line.soft}`,
                          background: colors.surface.s2, padding: '8px 12px',
                          fontFamily: fonts.body, fontSize: 14, fontWeight: 400,
                          color: colors.text.primary,
                        }}
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                )}
                {(speechError || mobileTip) && (
                  <p style={{
                    marginTop: 12, borderRadius: radius['2xl'],
                    background: colors.surface.s2, padding: '10px 16px',
                    fontFamily: fonts.body, fontSize: 12, fontWeight: 400,
                    color: colors.text.tertiary,
                  }}>
                    {speechError ?? mobileTip}
                  </p>
                )}
              </PracticeBox>
            </div>
          )}

          {activePanel === 'writing' && (
            <div style={{ ...col, gap: 12 }}>
              <PanelTitle icon={PenLine} title={chapter.writingPrompt.title} iconColor={colors.semantic.success} />
              <PracticeBox>
                <p style={{ margin: 0 }}>{chapter.writingPrompt.prompt}</p>
                <textarea
                  value={writingText}
                  onChange={(event) => setWritingText(event.target.value)}
                  rows={5}
                  style={{
                    marginTop: 16, width: '100%', boxSizing: 'border-box',
                    resize: 'none', borderRadius: radius['2xl'],
                    border: `1px solid ${colors.line.default}`,
                    background: colors.surface.s2, padding: 12,
                    fontFamily: fonts.body, fontSize: 14, fontWeight: 400,
                    color: colors.text.primary, outline: 'none',
                  }}
                  placeholder={t('chapterDetail.minWords', { count: chapter.writingPrompt.minWords })}
                />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                  <button
                    type="button"
                    onClick={() => void saveWriting()}
                    style={{
                      borderRadius: radius['2xl'], padding: '9px 16px',
                      fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                      border: 'none', cursor: wordCount >= chapter.writingPrompt.minWords ? 'pointer' : 'not-allowed',
                      background: wordCount >= chapter.writingPrompt.minWords ? colors.surface.s4 : colors.surface.s3,
                      color: wordCount >= chapter.writingPrompt.minWords ? colors.text.primary : colors.text.quaternary,
                    }}
                  >
                    {t('chapterDetail.saveWriting')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void checkWritingWithAI()}
                    disabled={writingChecking || !writingText.trim()}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      borderRadius: radius['2xl'], padding: '9px 16px',
                      fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase', border: 'none',
                      background: writingChecking || !writingText.trim() ? colors.surface.s3 : colors.semantic.ai,
                      color: writingChecking || !writingText.trim() ? colors.text.quaternary : 'white',
                      cursor: writingChecking || !writingText.trim() ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {writingChecking
                      ? <Loader2 size={14} className="animate-spin" />
                      : <Sparkles size={14} />}
                    {t('chapterDetail.checkWithAI')}
                  </button>
                </div>
                {writingFeedback && (
                  <div style={{
                    marginTop: 16, whiteSpace: 'pre-wrap', borderRadius: radius['2xl'],
                    border: 'rgba(123,140,255,0.25) 1px solid',
                    background: 'rgba(123,140,255,0.06)', padding: 16,
                    fontFamily: fonts.body, fontSize: 14, fontWeight: 400,
                    lineHeight: 1.6, color: colors.text.secondary,
                  }}>
                    {writingFeedback}
                  </div>
                )}
              </PracticeBox>
            </div>
          )}

          {activePanel === 'speaking' && (
            <div style={{ ...col, gap: 12 }}>
              <PanelTitle icon={Mic} title={t('chapterDetail.speakingRoleplay')} iconColor={colors.brand.coral} />
              <PracticeBox>
                <p style={{ margin: 0 }}>{t('chapterDetail.speakFor60s', { goal: chapter.realLifeGoal })}</p>
                <p style={{ margin: '12px 0 0', color: colors.text.tertiary }}>
                  {t('chapterDetail.includeVocab', { themes: chapter.vocabThemes.join(', ') || chapter.level })}
                </p>
                <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => void startSpeakingRecording()}
                    disabled={speakingListening}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      borderRadius: radius['2xl'], padding: '9px 16px',
                      fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase', border: 'none',
                      background: speakingListening ? colors.surface.s3 : colors.brand.coral,
                      color: speakingListening ? colors.text.quaternary : 'white',
                      cursor: speakingListening ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {speakingListening ? <MicOff size={14} /> : <Mic size={14} />}
                    {speakingListening ? t('chapterDetail.listening') : t('chapterDetail.record')}
                  </button>
                  <button
                    type="button"
                    onClick={() => void checkSpeakingWithAI()}
                    disabled={speakingChecking || !speakingTranscript.trim()}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      borderRadius: radius['2xl'], padding: '9px 16px',
                      fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase', border: 'none',
                      background: speakingChecking || !speakingTranscript.trim() ? colors.surface.s3 : colors.semantic.ai,
                      color: speakingChecking || !speakingTranscript.trim() ? colors.text.quaternary : 'white',
                      cursor: speakingChecking || !speakingTranscript.trim() ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {speakingChecking
                      ? <Loader2 size={14} className="animate-spin" />
                      : <Sparkles size={14} />}
                    {t('chapterDetail.checkWithAI')}
                  </button>
                </div>
                {speakingTranscript && (
                  <div style={{
                    marginTop: 16, borderRadius: radius['2xl'],
                    background: colors.surface.s2,
                    border: `1px solid ${colors.line.soft}`,
                    padding: 16,
                  }}>
                    <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.text.quaternary, margin: 0 }}>
                      {t('chapterDetail.transcript')}
                    </p>
                    <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 600, color: colors.text.primary, margin: '8px 0 0' }}>
                      {speakingTranscript}
                    </p>
                  </div>
                )}
                {speakingError && (
                  <p style={{
                    marginTop: 12, borderRadius: radius['2xl'],
                    background: 'rgba(255,122,138,0.08)', padding: '10px 16px',
                    fontFamily: fonts.body, fontSize: 12, fontWeight: 400,
                    color: colors.semantic.error,
                  }}>
                    {speakingError}
                  </p>
                )}
                {speakingFeedback && (
                  <div style={{
                    marginTop: 16, whiteSpace: 'pre-wrap', borderRadius: radius['2xl'],
                    border: 'rgba(123,140,255,0.25) 1px solid',
                    background: 'rgba(123,140,255,0.06)', padding: 16,
                    fontFamily: fonts.body, fontSize: 14, fontWeight: 400,
                    lineHeight: 1.6, color: colors.text.secondary,
                  }}>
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

function PanelTitle({
  icon: Icon,
  title,
  iconColor,
}: {
  icon: ComponentType<{ size?: number }>;
  title: string;
  iconColor: string;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{
        flexShrink: 0, width: 36, height: 36,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: radius.lg, background: colors.surface.s2, color: iconColor,
      }}>
        <Icon size={16} />
      </span>
      <h3 style={{
        fontFamily: fonts.display, fontSize: 16, fontWeight: 700,
        letterSpacing: '-0.01em', color: colors.text.primary, margin: 0,
      }}>
        {title}
      </h3>
    </div>
  );
}

function PracticeBox({ children }: { children: ReactNode }) {
  return (
    <div style={{
      borderRadius: radius['2xl'],
      background: colors.surface.s2,
      border: `1px solid ${colors.line.soft}`,
      padding: 16,
      fontFamily: fonts.body, fontSize: 14, fontWeight: 400,
      lineHeight: 1.6, color: colors.text.secondary,
    }}>
      {children}
    </div>
  );
}

function FallbackMessage({ message = 'Practice activity coming soon.' }: { message?: string }) {
  return <PracticeBox>{message}</PracticeBox>;
}
