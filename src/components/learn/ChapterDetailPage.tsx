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
import { createRecognizer, type Recognizer } from '../../lib/speech/recognition';
import { analyzeFluency, createFluencyTracker, type FluencySignals } from '../../lib/speech/fluency';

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
import type { AISpeakingFeedback, AIWritingFeedback, AIWritingIssue } from '../../lib/ai/types';
import { partitionIssues } from '../../lib/ai/writingFeedback';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { ProgressBar } from '../ui/ProgressBar';

type ActivePanel = 'grammar' | 'quiz' | 'story' | 'listening' | 'writing' | 'speaking' | null;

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
  // generateText is gone from this screen: both practice exercises return structured,
  // validated feedback now, so nothing here consumes a free-text completion.
  const { checkWriting, checkSpeaking } = useAIClient();
  const { speak, stop, error: speechError, mobileTip } = useSpeechSynthesis();
  const [listeningRate, setListeningRate] = useState(1.0);
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [writingText, setWritingText] = useState('');
  // Two slots on purpose. `writingReport` is the structured result; `writingFeedback`
  // stays for provider errors, which are still plain strings and still render the way
  // they always did.
  const [writingReport, setWritingReport] = useState<AIWritingFeedback | null>(null);
  const [writingFeedback, setWritingFeedback] = useState<string | null>(null);
  const [writingChecking, setWritingChecking] = useState(false);
  const [speakingTranscript, setSpeakingTranscript] = useState('');
  const [speakingFeedback, setSpeakingFeedback] = useState<string | null>(null);
  const [speakingReport, setSpeakingReport] = useState<AISpeakingFeedback | null>(null);
  const [speakingFluency, setSpeakingFluency] = useState<FluencySignals | null>(null);
  // Held so the learner can stop a continuous session; it no longer ends on its own.
  const recognizerRef = useRef<Recognizer | null>(null);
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
    setWritingReport(null);
    try {
      // The prompt moved into src/lib/ai/prompts.ts. It used to be assembled here, which
      // is how writing feedback ended up with a shape nothing could validate and a
      // "Score: [X/100]" that was rendered as if it meant something.
      const report = await checkWriting({
        level:        chapter.level,
        chapterTitle: chapter.title,
        task:         chapter.writingPrompt.prompt,
        minWords:     chapter.writingPrompt.minWords,
        text:         writingText,
      });

      if (report) {
        setWritingReport(report);
        markActivity(`${chapter.id}-${ACTIVITY_ANCHOR.writing}`, { writingCompleted: true });
      } else {
        // Valid JSON, nothing usable in it. Better to say so than to render an empty
        // report that looks like "your writing is perfect".
        setWritingFeedback(t('chapterDetail.feedbackUnavailable'));
      }
    } catch (error) {
      setWritingFeedback(formatProviderError(error));
    } finally {
      setWritingChecking(false);
    }
  };

  const stopSpeakingRecording = () => {
    recognizerRef.current?.stop();
  };

  const startSpeakingRecording = () => {
    setSpeakingError(null);
    setSpeakingFeedback(null);
    setSpeakingReport(null);
    setSpeakingTranscript('');
    setSpeakingFluency(null);

    // Continuous, with interim results. Without `continuous` the session ended at the
    // learner's first pause, so a "speak for 60 seconds" task captured one sentence and
    // every later one was discarded. Interim results are what make pause timing
    // measurable at all.
    const recognizer = createRecognizer({
      lang: 'de-DE', maxAlternatives: 3, continuous: true, interimResults: true,
    });
    if (!recognizer) {
      setSpeakingError(
        'Speech recognition is not available in this browser. Chrome, Edge or Safari support this exercise.',
      );
      return;
    }

    recognizerRef.current = recognizer;
    const tracker = createFluencyTracker();
    const finals: string[] = [];

    // Every recognition event is a moment speech was heard; the gaps between them are
    // what the pause metric is built from.
    recognizer.onPartial = () => tracker.mark();

    recognizer.onResult = (alternatives) => {
      tracker.mark();
      const best = alternatives[0]?.transcript ?? '';
      if (best) finals.push(best);
      // Accumulate. The old code assigned, so each utterance erased the last.
      setSpeakingTranscript(finals.join(' '));
    };

    recognizer.onEnd = () => {
      setSpeakingListening(false);
      recognizerRef.current = null;
      setSpeakingFluency(analyzeFluency(finals.join(' '), tracker.finish()));
    };

    recognizer.onError = (kind) => {
      setSpeakingError(
        kind === 'blocked'
          ? 'Microphone access is blocked. Allow it in your browser’s site settings and try again.'
          : kind === 'no-mic'
            ? 'No microphone was found. Connect one and try again.'
            : 'Speech recognition could not start. Check your microphone and try again.',
      );
      setSpeakingListening(false);
      recognizerRef.current = null;
    };

    setSpeakingListening(true);
    recognizer.start();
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
    setSpeakingReport(null);
    try {
      // The fluency numbers were measured while recording; the model interprets them.
      // Asking it to judge "delivery" from a transcript alone, as this used to, is
      // asking it to invent — a transcript carries no timing and no sound.
      const report = await checkSpeaking({
        level:      chapter.level,
        goal:       chapter.realLifeGoal,
        transcript: speakingTranscript,
        fluency:    speakingFluency ?? analyzeFluency(speakingTranscript, {
          // No timeline: the learner typed or the session ended oddly. analyzeFluency
          // then reports pause data as unavailable rather than guessing at it.
          startedAt: 0, endedAt: 0, activityAt: [],
        }),
      });

      if (report) {
        setSpeakingReport(report);
        markActivity(`${chapter.id}-${ACTIVITY_ANCHOR.speaking}`);
      } else {
        setSpeakingFeedback(t('chapterDetail.feedbackUnavailable'));
      }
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
                {writingReport && <WritingReportView report={writingReport} />}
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
                    // Recording is continuous now, so it does not stop by itself at the
                    // first pause. The same button has to end it, or the learner has no
                    // way to finish.
                    onClick={() => speakingListening ? stopSpeakingRecording() : startSpeakingRecording()}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      borderRadius: radius['2xl'], padding: '9px 16px',
                      fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase', border: 'none',
                      background: speakingListening ? colors.semantic.error : colors.brand.coral,
                      color: 'white',
                      cursor: 'pointer',
                    }}
                  >
                    {speakingListening ? <MicOff size={14} /> : <Mic size={14} />}
                    {speakingListening ? t('chapterDetail.stopRecording') : t('chapterDetail.record')}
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
                {speakingReport && (
                  <SpeakingReportView report={speakingReport} fluency={speakingFluency} />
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

/**
 * Structured writing feedback.
 *
 * The grouping is the point, so it is carried by the layout rather than left in the
 * prose: mistakes, suggestions and unconfident guesses each get their own block with its
 * own colour. Rendering them as one list — which is what the old free-text "Mistakes:"
 * heading did — is what teaches a learner that their correct German is broken.
 */
function WritingReportView({ report }: { report: AIWritingFeedback }) {
  const { t } = useTranslation();
  const { errors, suggestions, uncertain } = partitionIssues(report);

  const block: CSSProperties = {
    marginTop: 12, borderRadius: radius['2xl'], padding: 14,
    fontFamily: fonts.body, fontSize: 14, lineHeight: 1.6,
  };

  const heading: CSSProperties = {
    margin: '0 0 8px', fontSize: 11, fontWeight: 800,
    letterSpacing: '0.16em', textTransform: 'uppercase',
  };

  const renderIssues = (
    items: AIWritingIssue[],
    label: string,
    accent: string,
    tint: string,
  ) => items.length > 0 && (
    <div style={{ ...block, border: `${accent}40 1px solid`, background: tint }}>
      <p style={{ ...heading, color: accent }}>{label}</p>
      <div style={{ display: 'grid', gap: 10 }}>
        {items.map((issue, index) => (
          <div key={`${issue.original}-${index}`}>
            <p style={{ margin: 0, color: colors.text.primary }}>
              <span style={{ textDecoration: 'line-through', opacity: 0.7 }}>{issue.original}</span>
              {issue.corrected && (
                <>
                  {' → '}
                  <strong style={{ color: accent }}>{issue.corrected}</strong>
                </>
              )}
            </p>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: colors.text.tertiary }}>
              {issue.category}: {issue.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ marginTop: 16 }}>
      {report.correctedText && (
        <div style={{ ...block, marginTop: 0, border: `${colors.semantic.success}40 1px solid`, background: 'rgba(107,226,181,0.06)' }}>
          <p style={{ ...heading, color: colors.semantic.success }}>{t('chapterDetail.correctedVersion')}</p>
          <p style={{ margin: 0, whiteSpace: 'pre-wrap', color: colors.text.primary }}>{report.correctedText}</p>
        </div>
      )}

      {renderIssues(errors, t('chapterDetail.mistakes'), colors.semantic.error, 'rgba(255,122,138,0.06)')}
      {renderIssues(suggestions, t('chapterDetail.moreNatural'), colors.semantic.attention, 'rgba(255,178,62,0.06)')}
      {/* Shown as "worth checking", never as a fault — the model said it was unsure. */}
      {renderIssues(uncertain, t('chapterDetail.worthChecking'), colors.text.tertiary, 'rgba(153,153,163,0.06)')}

      {report.strengths.length > 0 && (
        <div style={{ ...block, border: `${colors.semantic.success}40 1px solid`, background: 'rgba(107,226,181,0.06)' }}>
          <p style={{ ...heading, color: colors.semantic.success }}>{t('chapterDetail.strengths')}</p>
          <ul style={{ margin: 0, paddingLeft: 18, color: colors.text.secondary }}>
            {report.strengths.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {(report.vocabularyFeedback || report.coherenceFeedback || report.recommendedPractice.length > 0) && (
        <div style={{ ...block, border: 'rgba(123,140,255,0.25) 1px solid', background: 'rgba(123,140,255,0.06)' }}>
          {report.vocabularyFeedback && (
            <p style={{ margin: 0, color: colors.text.secondary }}>{report.vocabularyFeedback}</p>
          )}
          {report.coherenceFeedback && (
            <p style={{ margin: '8px 0 0', color: colors.text.secondary }}>{report.coherenceFeedback}</p>
          )}
          {report.recommendedPractice.length > 0 && (
            <ul style={{ margin: '8px 0 0', paddingLeft: 18, color: colors.text.secondary }}>
              {report.recommendedPractice.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          )}
        </div>
      )}

      {report.cefrEstimate && (
        // Labelled an estimate in the copy itself — it is a model's impression of one
        // short text, not a placement.
        <p style={{ margin: '10px 2px 0', fontSize: 12, color: colors.text.quaternary }}>
          {t('chapterDetail.cefrEstimate', { level: report.cefrEstimate })}
        </p>
      )}
    </div>
  );
}

/**
 * Spoken-practice feedback.
 *
 * The four things §23 requires to stay apart are kept apart here: measured fluency,
 * grammar, vocabulary — and pronunciation, which is stated as NOT assessed rather than
 * quietly implied. The old card printed "Fluency: …" straight from a model that had
 * only ever seen a transcript.
 */
function SpeakingReportView({
  report,
  fluency,
}: {
  report: AISpeakingFeedback;
  fluency: FluencySignals | null;
}) {
  const { t } = useTranslation();
  const { errors, suggestions, uncertain } = partitionIssues(report);

  const block: CSSProperties = {
    marginTop: 12, borderRadius: radius['2xl'], padding: 14,
    fontFamily: fonts.body, fontSize: 14, lineHeight: 1.6,
  };
  const heading: CSSProperties = {
    margin: '0 0 8px', fontSize: 11, fontWeight: 800,
    letterSpacing: '0.16em', textTransform: 'uppercase',
  };

  const renderIssues = (items: AIWritingIssue[], label: string, accent: string, tint: string) =>
    items.length > 0 && (
      <div style={{ ...block, border: `${accent}40 1px solid`, background: tint }}>
        <p style={{ ...heading, color: accent }}>{label}</p>
        <div style={{ display: 'grid', gap: 10 }}>
          {items.map((issue, index) => (
            <div key={`${issue.original}-${index}`}>
              <p style={{ margin: 0, color: colors.text.primary }}>
                <span style={{ textDecoration: 'line-through', opacity: 0.7 }}>{issue.original}</span>
                {issue.corrected && <>{' → '}<strong style={{ color: accent }}>{issue.corrected}</strong></>}
              </p>
              <p style={{ margin: '2px 0 0', fontSize: 13, color: colors.text.tertiary }}>
                {issue.category}: {issue.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>
    );

  return (
    <div style={{ marginTop: 16 }}>
      {fluency && (
        <div style={{ ...block, marginTop: 0, border: 'rgba(123,140,255,0.25) 1px solid', background: 'rgba(123,140,255,0.06)' }}>
          <p style={{ ...heading, color: colors.semantic.ai }}>{t('chapterDetail.fluency')}</p>
          {/* Measured in the browser, not estimated by the model. */}
          <p style={{ margin: 0, fontFamily: fonts.mono, fontSize: 12, color: colors.text.secondary }}>
            {t('chapterDetail.spokeFor', { seconds: fluency.durationSeconds, words: fluency.wordCount })}
            {fluency.wordsPerMinute !== null && ` · ${t('chapterDetail.wpm', { rate: fluency.wordsPerMinute })}`}
            {fluency.pauseCount > 0 && ` · ${t('chapterDetail.pauses', { count: fluency.pauseCount })}`}
          </p>
          {report.fluencyComment && (
            <p style={{ margin: '8px 0 0', color: colors.text.secondary }}>{report.fluencyComment}</p>
          )}
        </div>
      )}

      {report.correctedText && (
        <div style={{ ...block, border: `${colors.semantic.success}40 1px solid`, background: 'rgba(107,226,181,0.06)' }}>
          <p style={{ ...heading, color: colors.semantic.success }}>{t('chapterDetail.correctedVersion')}</p>
          <p style={{ margin: 0, whiteSpace: 'pre-wrap', color: colors.text.primary }}>{report.correctedText}</p>
        </div>
      )}

      {renderIssues(errors, t('chapterDetail.mistakes'), colors.semantic.error, 'rgba(255,122,138,0.06)')}
      {renderIssues(suggestions, t('chapterDetail.moreNatural'), colors.semantic.attention, 'rgba(255,178,62,0.06)')}
      {renderIssues(uncertain, t('chapterDetail.worthChecking'), colors.text.tertiary, 'rgba(153,153,163,0.06)')}

      {(report.vocabularyComment || report.strengths.length > 0 || report.drill) && (
        <div style={{ ...block, border: 'rgba(123,140,255,0.25) 1px solid', background: 'rgba(123,140,255,0.06)' }}>
          {report.vocabularyComment && <p style={{ margin: 0, color: colors.text.secondary }}>{report.vocabularyComment}</p>}
          {report.strengths.length > 0 && (
            <ul style={{ margin: '8px 0 0', paddingLeft: 18, color: colors.text.secondary }}>
              {report.strengths.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          )}
          {report.drill && (
            <p style={{ margin: '8px 0 0', color: colors.text.primary }}>
              <strong>{t('chapterDetail.drill')}:</strong> {report.drill}
            </p>
          )}
        </div>
      )}

      {/* Said plainly. The learner should not be left to assume their accent passed. */}
      <p style={{ margin: '10px 2px 0', fontSize: 12, color: colors.text.quaternary }}>
        {t('chapterDetail.pronunciationNotAssessed')}
        {report.cefrEstimate && ` · ${t('chapterDetail.cefrEstimate', { level: report.cefrEstimate })}`}
      </p>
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
