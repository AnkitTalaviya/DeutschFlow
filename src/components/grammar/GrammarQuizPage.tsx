import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  RotateCcw,
  SkipForward,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';

import type { GrammarQuizQuestionDefinition } from '../../data/grammarTopics';
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useFeatureToggle } from '../../hooks/useAIFeatureToggles';
import { FeatureOffBanner } from '../billing/FeatureOffBanner';
import { useAuth } from '../../hooks/useAuth';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useGrammarProgress } from '../../hooks/useGrammarProgress';
import { useGrammarTopic } from '../../hooks/useGrammarTopics';
import { useGrammarQuiz } from '../../hooks/useGrammarQuiz';
import { parseJsonArray } from '../../lib/appwrite/json';
import { learningPathRepository } from '../../lib/content/learningPathRepository';
import { saveQuizAttempt, updateTopicQuizProgress } from '../../lib/grammar/quizProgressService';
import { claimDailyReward, quizXp, recordActivity } from '../../lib/progress/activityRewards';
import {
  type QuizRating,
  normalizeAnswer,
} from '../../lib/grammar/quizScoring';
import {
  LEARN_QUIZ_INTENT_KEY,
  LEARN_RETURN_CHAPTER_KEY,
  type LearnQuizIntent,
} from '../../lib/learn/activityIntents';
import { recordLearningActivityProgress } from '../../lib/learn/progressService';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import type { AppView } from '../../types';
import { GenderChip, CEFRBadge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { GRAMMAR_TOPIC_ID_KEY } from './GrammarTopicPage';

// Suppress unused-import warning — parseJsonArray used by quizProgressService indirectly
void parseJsonArray;

function getTypeLabels(t: (key: string) => string): Record<string, string> {
  return {
    multiple_choice: t('grammarQuiz.multipleChoice'),
    fill_blank: t('grammarQuiz.fillBlank'),
    sentence_order: t('grammarQuiz.sentenceBuilder'),
  };
}

function shuffleArray<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

function shuffleQuestionOptions(q: GrammarQuizQuestionDefinition): GrammarQuizQuestionDefinition {
  if (q.type === 'multiple_choice' && q.options) {
    return { ...q, options: shuffleArray(q.options) };
  }
  if (q.type === 'sentence_order' && q.tokens) {
    return { ...q, tokens: shuffleArray(q.tokens) };
  }
  return q;
}

function readLearningQuizIntent(topicId: string): LearnQuizIntent | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const rawIntent = window.sessionStorage.getItem(LEARN_QUIZ_INTENT_KEY);
  if (!rawIntent) {
    return null;
  }

  try {
    const intent = JSON.parse(rawIntent) as LearnQuizIntent;
    return intent.topicId === topicId ? intent : null;
  } catch {
    window.sessionStorage.removeItem(LEARN_QUIZ_INTENT_KEY);
    return null;
  }
}

/** Extract the first definite article from German text for GenderChip. */
function extractArticle(text: string): 'der' | 'die' | 'das' | null {
  const match = /\b(der|die|das)\b/i.exec(text);
  if (!match) return null;
  return match[1].toLowerCase() as 'der' | 'die' | 'das';
}

/** True if the option word IS a definite article (for article-picker questions). */
function isArticleOption(option: string): 'der' | 'die' | 'das' | null {
  const lower = option.trim().toLowerCase();
  if (lower === 'der' || lower === 'die' || lower === 'das') return lower as 'der' | 'die' | 'das';
  return null;
}

const RATING_STYLE: Record<QuizRating, { bg: string; text: string }> = {
  excellent:      { bg: 'rgba(107,226,181,0.15)', text: colors.semantic.success },
  good:           { bg: 'rgba(255,178,62,0.15)',  text: colors.semantic.attention },
  needs_practice: { bg: 'rgba(255,122,138,0.15)', text: colors.semantic.error },
};

const scoreColor = (score: number) =>
  score >= 85 ? colors.semantic.success : score >= 65 ? colors.semantic.attention : colors.semantic.error;

interface GrammarQuizPageProps {
  setView: (view: AppView) => void;
  onBack: () => void;
}

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export function GrammarQuizPage({ setView, onBack }: GrammarQuizPageProps) {
  const { t } = useTranslation();
  const TYPE_LABELS = getTypeLabels(t);
  const topicId = sessionStorage.getItem(GRAMMAR_TOPIC_ID_KEY) ?? '';
  const { topic, loading: topicLoading } = useGrammarTopic(topicId);
  const { user, profile } = useAuth();
  const { recordMap } = useGrammarProgress();
  const { getFeatureAvailability, formatProviderError } = useAIProvider();
  const { generateQuizQuestion } = useAIClient();
  const grammarToggled = useFeatureToggle('grammarExplanation');
  const progress = topic ? recordMap.get(topic.id) : undefined;
  const grammarFeature = getFeatureAvailability('grammar_explanations');

  // Static questions shuffled once at mount so order is stable per session
  const shuffledStatic = useMemo<GrammarQuizQuestionDefinition[]>(
    () => (topic?.quiz ?? []).map(shuffleQuestionOptions),
    [topic?.quiz],
  );

  // Extra AI-generated question appended at the end
  const [extraQuestions, setExtraQuestions] = useState<GrammarQuizQuestionDefinition[]>([]);
  const [aiLoading, setAILoading] = useState(false);
  const [aiError, setAIError] = useState<string | null>(null);
  const [grammarBlocked, setGrammarBlocked] = useState(false);
  const [pendingAdvance, setPendingAdvance] = useState(false);

  const allQuestions = useMemo(
    () => [...shuffledStatic, ...extraQuestions],
    [shuffledStatic, extraQuestions],
  );

  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    phase,
    currentUserAnswer,
    setCurrentUserAnswer,
    currentAnswerRecord,
    answers,
    result,
    submitAnswer,
    skipQuestion,
    nextQuestion,
    restart,
    savedIndex,
    resumeFromSaved,
    discardSaved,
  } = useGrammarQuiz({
    questions: allQuestions,
    topicId: topic?.id ?? '',
    level: topic?.level ?? 'A1',
  });

  const staticCount = shuffledStatic.length;
  const isAIQuestion = currentIndex >= staticCount;

  const [showQuitConfirm, setShowQuitConfirm] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [learningQuizIntent] = useState(() => readLearningQuizIntent(topicId));

  useBodyScrollLock(showQuitConfirm);

  // Auto-advance to the newly generated AI question once state has settled.
  // Guard: if the user already navigated to result while AI was loading, discard the advance.
  useEffect(() => {
    if (!pendingAdvance) return;
    setPendingAdvance(false);
    if (phase !== 'feedback') return;
    nextQuestion();
  }, [pendingAdvance, nextQuestion, phase]);

  useEffect(() => { setOrderedTokens([]); }, [currentIndex]);

  useEffect(() => {
    if (currentQuestion?.type === 'sentence_order') {
      setCurrentUserAnswer(orderedTokens.join(' '));
    }
  }, [orderedTokens, currentQuestion?.type, setCurrentUserAnswer]);

  // Intercept Android back during active quiz to show quit confirm
  useEffect(() => {
    if (phase === 'result') return;
    return modalRegistry.push(() => {
      setShowQuitConfirm(true);
      return true;
    });
  }, [phase]);

  const availableTokens = useMemo(() => {
    if (!currentQuestion?.tokens) return [];
    return currentQuestion.tokens.filter((token, index) => {
      const usedCount = orderedTokens.filter((t) => t === token).length;
      return usedCount < currentQuestion.tokens!.slice(0, index + 1).filter((t) => t === token).length;
    });
  }, [orderedTokens, currentQuestion]);

  // Save result to Firestore once
  useEffect(() => {
    if (!result || saved || !user || !topic) return;
    setSaved(true);
    setSaveStatus('saving');
    void (async () => {
      let grammarSaveFailed = false;
      let learningSaveFailed = false;

      try {
        await saveQuizAttempt(user.uid, result);
        await updateTopicQuizProgress(
          user.uid,
          topic.id,
          result,
          progress?.quizBestScore ?? null,
          progress?.quizAttemptsCount ?? 0,
        );
        // Award XP for quiz attempt — once per quiz per day, tiered by score
        if (claimDailyReward(`grammar_quiz:${topic.id}`)) {
          void recordActivity({
            uid: user.uid,
            activityType: 'grammar_quiz',
            theme: `quiz:${topic.id}:${result.score}`,
            xpEarned: quizXp(result.score),
          });
        }
      } catch (error) {
        grammarSaveFailed = true;
        console.error('Saving grammar quiz progress failed:', error);
      }

      if (!learningQuizIntent) {
        setSaveStatus(grammarSaveFailed ? 'error' : 'saved');
        return;
      }

      try {
        const chapter = await learningPathRepository.getChapterById(learningQuizIntent.chapterId);
        if (chapter) {
          await recordLearningActivityProgress({
            userId: user.uid,
            chapter,
            completedActivityId:
              result.score >= learningQuizIntent.minQuizScore ? learningQuizIntent.activityId : undefined,
            quizScore: result.score,
          });
        }
        window.sessionStorage.removeItem(LEARN_QUIZ_INTENT_KEY);
      } catch (error) {
        learningSaveFailed = true;
        console.error('Saving learning path quiz progress failed:', error);
      }

      setSaveStatus(learningSaveFailed || (!learningQuizIntent && grammarSaveFailed) ? 'error' : 'saved');
    })();
  }, [result, saved, user, topic, progress, learningQuizIntent]);

  const handleLoadMoreWithAI = async () => {
    if (!topic) return;
    if (!grammarToggled) {
      setGrammarBlocked(true);
      return;
    }
    setGrammarBlocked(false);
    setAILoading(true);
    setAIError(null);
    try {
      const aiQ = await generateQuizQuestion({
        topic: topic.title,
        level: topic.level,
        existingPrompts: [
          ...topic.quiz.map((q) => q.prompt),
          ...extraQuestions.map((q) => q.prompt),
        ],
      });
      // Clamp correctIndex defensively
      const idx = Math.max(0, Math.min(aiQ.correctIndex, aiQ.options.length - 1));
      const newQuestion: GrammarQuizQuestionDefinition = {
        id: `${topic.id}-ai-${extraQuestions.length + 1}`,
        type: 'multiple_choice',
        prompt: aiQ.question,
        options: aiQ.options,
        correctAnswer: aiQ.options[idx] ?? aiQ.options[0],
        explanation: aiQ.explanation,
      };
      setExtraQuestions((prev) => [...prev, shuffleQuestionOptions(newQuestion)]);
      setPendingAdvance(true);
    } catch (err) {
      setAIError(formatProviderError(err));
    } finally {
      setAILoading(false);
    }
  };

  const progressPercent =
    totalQuestions > 0
      ? Math.round(((currentIndex + (phase !== 'question' ? 1 : 0)) / totalQuestions) * 100)
      : 0;

  const wrongAnswers = answers.filter((a) => !a.isCorrect && !a.skipped);
  const isSavingProgress = phase === 'result' && Boolean(result) && (saveStatus === 'idle' || saveStatus === 'saving');

  const handleRetry = () => {
    if (isSavingProgress) {
      return;
    }

    setSaved(false);
    setSaveStatus('idle');
    setExtraQuestions([]);
    setAIError(null);
    restart();
  };

  const handleBackFromResult = () => {
    if (isSavingProgress) {
      return;
    }

    if (learningQuizIntent) {
      window.sessionStorage.setItem(LEARN_RETURN_CHAPTER_KEY, learningQuizIntent.chapterId);
      setView('learn');
      return;
    }

    onBack();
  };

  // ── LOADING ──────────────────────────────────────────────────────────────────
  if (topicLoading) {
    return (
      <div style={{ minHeight: '50dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 12,
          borderRadius: radius['2xl'], background: colors.surface.s2,
          padding: '14px 20px',
          fontFamily: fonts.body, fontSize: 14, fontWeight: 600,
          color: colors.text.secondary,
        }}>
          <Loader2 size={18} className="animate-spin" color={colors.brand.coral} />
          {t('grammarQuiz.loading')}
        </div>
      </div>
    );
  }

  // ── NO TOPIC ─────────────────────────────────────────────────────────────────
  if (!topic) {
    return (
      <div style={{ minHeight: '50dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
        <div>
          <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 600, color: colors.text.tertiary }}>
            {t('common.comingSoon')}
          </p>
          <button
            onClick={onBack}
            style={{ marginTop: 16, background: 'none', border: 'none', cursor: 'pointer', fontFamily: fonts.body, fontSize: 14, fontWeight: 700, color: colors.brand.coral }}
          >
            {t('common.back')}
          </button>
        </div>
      </div>
    );
  }

  // ── NO QUESTIONS YET ──────────────────────────────────────────────────────────
  if (!currentQuestion && totalQuestions === 0) {
    return (
      <div style={{ maxWidth: 480, margin: '0 auto', minHeight: '50dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{
          width: '100%', borderRadius: radius.sheet,
          border: `1px solid ${colors.line.default}`,
          background: colors.surface.s1, padding: 24, textAlign: 'center',
        }}>
          <div style={{
            width: 48, height: 48, margin: '0 auto',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: radius.lg, background: 'rgba(123,140,255,0.12)', color: colors.semantic.ai,
          }}>
            <Sparkles size={20} />
          </div>
          <h2 style={{ fontFamily: fonts.display, fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', color: colors.text.primary, margin: '16px 0 8px' }}>
            {t('grammarQuiz.beingPrepared')}
          </h2>
          <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 400, lineHeight: 1.6, color: colors.text.secondary, margin: '0 0 20px' }}>
            {t('grammarQuiz.noSavedQuestions', { title: topic.title })}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {grammarFeature.enabled && (
              <button
                type="button"
                onClick={() => void handleLoadMoreWithAI()}
                disabled={aiLoading}
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  borderRadius: radius['2xl'], padding: '12px 16px',
                  fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                  letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none',
                  background: aiLoading ? colors.surface.s3 : colors.semantic.ai,
                  color: aiLoading ? colors.text.quaternary : 'white',
                  cursor: aiLoading ? 'not-allowed' : 'pointer',
                }}
              >
                {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                {aiLoading ? t('grammarQuiz.generatingQuiz') : t('grammarQuiz.generateQuiz')}
              </button>
            )}
            <button
              type="button"
              onClick={onBack}
              style={{
                borderRadius: radius['2xl'], padding: '12px 16px',
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                background: 'none', cursor: 'pointer',
                border: `1px solid ${colors.line.default}`,
                color: colors.text.secondary,
              }}
            >
              {t('common.back')}
            </button>
          </div>
          {!grammarFeature.enabled && (
            <p style={{ marginTop: 16, fontFamily: fonts.body, fontSize: 12, fontWeight: 400, color: colors.text.tertiary }}>
              {t('grammarQuiz.noAIContent')}
            </p>
          )}
          {grammarBlocked && (
            <div style={{ marginTop: 16 }}>
              <FeatureOffBanner feature="grammarExplanation" onEnabled={() => setGrammarBlocked(false)} />
            </div>
          )}
          {aiError && (
            <p style={{ marginTop: 16, fontFamily: fonts.body, fontSize: 12, fontWeight: 500, color: colors.semantic.error }}>
              {aiError}
            </p>
          )}
        </div>
      </div>
    );
  }

  // ── RESULT SCREEN ─────────────────────────────────────────────────────────────
  if (phase === 'result' && result) {
    const ratingStyle = RATING_STYLE[result.rating];
    const ringColor = scoreColor(result.score);
    const circumference = 2 * Math.PI * 42;

    return (
      <div style={{ maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={handleBackFromResult}
            disabled={isSavingProgress}
            style={{
              width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: radius.lg, background: colors.surface.s2,
              border: `1px solid ${colors.line.default}`,
              color: colors.text.secondary, cursor: isSavingProgress ? 'not-allowed' : 'pointer',
              opacity: isSavingProgress ? 0.5 : 1,
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <p style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: colors.text.quaternary }}>
            {t('grammarQuiz.results')}
          </p>
          <div style={{ width: 40 }} />
        </div>

        {/* Score circle */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '12px 0' }}>
          <div style={{ position: 'relative', width: 144, height: 144, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="144" height="144" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)', position: 'absolute', inset: 0 }}>
              <circle cx="50" cy="50" r="42" fill="none" stroke={colors.surface.s3} strokeWidth="8" />
              <circle
                cx="50" cy="50" r="42" fill="none"
                stroke={ringColor}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - result.score / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div style={{ position: 'relative', textAlign: 'center' }}>
              <p style={{ fontFamily: fonts.display, fontSize: 36, fontWeight: 800, letterSpacing: '-0.04em', color: colors.text.primary, lineHeight: 1, margin: 0 }}>
                {result.score}%
              </p>
            </div>
          </div>

          <span style={{
            fontFamily: fonts.mono, fontSize: 12, fontWeight: 700,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            padding: '6px 16px', borderRadius: radius.full,
            background: ratingStyle.bg, color: ratingStyle.text,
          }}>
            {result.rating === 'excellent' ? 'Excellent' : result.rating === 'good' ? 'Good' : 'Needs Practice'}
          </span>

          {isSavingProgress && (
            <p style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              borderRadius: radius.full, padding: '6px 14px',
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              background: 'rgba(123,140,255,0.12)', color: colors.semantic.ai,
            }}>
              <Loader2 size={13} className="animate-spin" />
              {t('grammarQuiz.savingProgress')}
            </p>
          )}
          {saveStatus === 'saved' && (
            <p style={{
              borderRadius: radius.full, padding: '6px 14px',
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              background: 'rgba(107,226,181,0.15)', color: colors.semantic.success,
            }}>
              {t('grammarQuiz.progressSaved')}
            </p>
          )}
          {saveStatus === 'error' && (
            <p style={{
              borderRadius: radius.full, padding: '6px 14px',
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              background: 'rgba(255,122,138,0.12)', color: colors.semantic.error,
            }}>
              {t('grammarQuiz.progressSaveFailed')}
            </p>
          )}
          <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 400, color: colors.text.tertiary, textAlign: 'center', margin: 0 }}>
            {topic.title}
          </p>
        </div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <div style={{
            borderRadius: radius['2xl'], border: 'rgba(107,226,181,0.25) 1px solid',
            background: 'rgba(107,226,181,0.08)', padding: 16, textAlign: 'center',
          }}>
            <p style={{ fontFamily: fonts.display, fontSize: 28, fontWeight: 800, color: colors.semantic.success, margin: 0, lineHeight: 1 }}>
              {result.correctCount}
            </p>
            <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.semantic.successDim, margin: '6px 0 0' }}>
              {t('grammarQuiz.correctCount')}
            </p>
          </div>
          <div style={{
            borderRadius: radius['2xl'], border: 'rgba(255,122,138,0.25) 1px solid',
            background: 'rgba(255,122,138,0.08)', padding: 16, textAlign: 'center',
          }}>
            <p style={{ fontFamily: fonts.display, fontSize: 28, fontWeight: 800, color: colors.semantic.error, margin: 0, lineHeight: 1 }}>
              {result.wrongCount}
            </p>
            <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.semantic.error, margin: '6px 0 0', opacity: 0.7 }}>
              {t('grammarQuiz.wrongCount')}
            </p>
          </div>
          <div style={{
            borderRadius: radius['2xl'], border: `1px solid ${colors.line.default}`,
            background: colors.surface.s2, padding: 16, textAlign: 'center',
          }}>
            <p style={{ fontFamily: fonts.display, fontSize: 28, fontWeight: 800, color: colors.text.secondary, margin: 0, lineHeight: 1 }}>
              {result.skippedCount}
            </p>
            <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.text.quaternary, margin: '6px 0 0' }}>
              {t('grammarQuiz.skippedCount')}
            </p>
          </div>
        </div>

        {/* Wrong answers review */}
        {wrongAnswers.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.text.quaternary, margin: 0 }}>
              {t('grammarQuiz.reviewWrongAnswers')}
            </h3>
            {wrongAnswers.map((answer) => (
              <div key={answer.questionId} style={{
                borderRadius: radius['2xl'],
                border: 'rgba(255,122,138,0.2) 1px solid',
                background: 'rgba(255,122,138,0.06)', padding: 16,
              }}>
                <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 700, color: colors.text.primary, margin: 0 }}>
                  {answer.prompt}
                </p>
                {answer.userAnswer && (
                  <p style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 500, color: colors.semantic.error, margin: '8px 0 0' }}>
                    {t('grammarQuiz.yourAnswer')}: {answer.userAnswer}
                  </p>
                )}
                <p style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 700, color: colors.semantic.success, margin: '4px 0 0' }}>
                  {t('grammarQuiz.correctAnswer')}: {answer.correctAnswer}
                </p>
                <p style={{ fontFamily: fonts.body, fontSize: 12, fontWeight: 400, lineHeight: 1.6, color: colors.text.tertiary, margin: '8px 0 0' }}>
                  {answer.explanation}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Result actions */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            onClick={handleBackFromResult}
            disabled={isSavingProgress}
            style={{
              flex: 1, borderRadius: radius['2xl'], padding: '12px 16px',
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              background: 'none', cursor: isSavingProgress ? 'not-allowed' : 'pointer',
              border: `1px solid ${colors.line.default}`,
              color: colors.text.secondary,
              opacity: isSavingProgress ? 0.5 : 1,
            }}
          >
            {isSavingProgress ? t('grammarQuiz.saving') : t('grammarQuiz.backToLesson')}
          </button>
          <button
            onClick={handleRetry}
            disabled={isSavingProgress}
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              borderRadius: radius['2xl'], padding: '12px 16px',
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none',
              background: isSavingProgress ? colors.surface.s3 : colors.brand.coral,
              color: isSavingProgress ? colors.text.quaternary : 'white',
              cursor: isSavingProgress ? 'not-allowed' : 'pointer',
            }}
          >
            <RotateCcw size={14} />
            {t('grammarQuiz.retakeQuiz')}
          </button>
        </div>
      </div>
    );
  }

  // ── QUESTION SCREEN ───────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>

      {/* ── Resume an unfinished attempt ───────────────────────────────────── */}
      {savedIndex !== null && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 95,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(11,11,15,0.85)',
            backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
            padding: 20,
          }}
        >
          <div style={{
            width: '100%', maxWidth: 360, borderRadius: 18, padding: 22,
            background: colors.surface.s1, border: `1px solid ${colors.line.soft}`,
            textAlign: 'center',
          }}>
            <h3 style={{ color: colors.text.primary, fontSize: 17, fontWeight: 800, margin: 0 }}>
              {t('srs.resume.title')}
            </h3>
            <p style={{ color: colors.text.secondary, fontSize: 13.5, lineHeight: 1.55, marginTop: 8 }}>
              {t('srs.resume.body', {
                deck: topic?.title ?? '',
                index: savedIndex + 1,
                total: totalQuestions,
              })}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 18 }}>
              <button
                type="button"
                onClick={resumeFromSaved}
                style={{
                  borderRadius: 12, padding: '12px 16px', border: 'none', cursor: 'pointer',
                  background: colors.brand.coral, color: '#fff', fontSize: 12, fontWeight: 800,
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                }}
              >
                {t('srs.resume.continue', { index: savedIndex + 1 })}
              </button>
              <button
                type="button"
                onClick={discardSaved}
                style={{
                  borderRadius: 12, padding: '12px 16px', cursor: 'pointer',
                  background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
                  color: colors.text.secondary, fontSize: 12, fontWeight: 800,
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                }}
              >
                {t('srs.resume.restart')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Quit confirm overlay ───────────────────────────────────────────── */}
      {showQuitConfirm && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 90,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(11,11,15,0.85)',
            backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
            padding: 24,
          }}
          onTouchMove={(e) => { if (e.target === e.currentTarget) e.preventDefault(); }}
        >
          <div style={{
            width: '100%', maxWidth: 360,
            borderRadius: radius.sheet,
            background: colors.surface.s1,
            border: `1px solid ${colors.line.default}`,
            padding: 24,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 44, height: 44, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: radius.lg,
                background: 'rgba(255,178,62,0.15)', color: colors.semantic.attention,
              }}>
                <AlertTriangle size={20} />
              </div>
              <h3 style={{ fontFamily: fonts.display, fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', color: colors.text.primary, margin: 0 }}>
                {t('grammarQuiz.leaveQuiz')}
              </h3>
            </div>
            <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 400, lineHeight: 1.6, color: colors.text.secondary, margin: '16px 0 24px' }}>
              {t('grammarQuiz.leaveDesc')}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <button
                onClick={() => setShowQuitConfirm(false)}
                style={{
                  borderRadius: radius['2xl'], padding: '11px 16px',
                  fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  background: 'none', cursor: 'pointer',
                  border: `1px solid ${colors.line.default}`,
                  color: colors.text.secondary,
                }}
              >
                {t('grammarQuiz.keepGoing')}
              </button>
              <button
                onClick={onBack}
                style={{
                  borderRadius: radius['2xl'], padding: '11px 16px',
                  fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                  letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none',
                  background: colors.semantic.error, color: 'white', cursor: 'pointer',
                }}
              >
                {t('grammarQuiz.leave')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Progress bar ──────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button
          onClick={() => setShowQuitConfirm(true)}
          style={{
            flexShrink: 0, width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: radius.lg, background: colors.surface.s2,
            border: `1px solid ${colors.line.default}`,
            color: colors.text.tertiary, cursor: 'pointer',
          }}
          aria-label="Quit quiz"
        >
          <X size={16} />
        </button>
        <div style={{ flex: 1 }}>
          <ProgressBar value={progressPercent / 100} size="sm" />
        </div>
        <p style={{ flexShrink: 0, fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: colors.text.tertiary }}>
          {currentIndex + 1}/{totalQuestions}
        </p>
      </div>

      {currentQuestion && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* ── Question badges ──────────────────────────────────────────── */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <CEFRBadge level={topic.level} />
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '3px 10px', borderRadius: radius.full,
              background: colors.surface.s3, color: colors.text.tertiary,
            }}>
              {TYPE_LABELS[currentQuestion.type] ?? currentQuestion.type}
            </span>
            {isAIQuestion && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                padding: '3px 10px', borderRadius: radius.full,
                background: 'rgba(123,140,255,0.15)', color: colors.semantic.ai,
              }}>
                <Sparkles size={10} />
                {t('grammarQuiz.aiBonus')}
              </span>
            )}
          </div>

          {/* ── Question card ────────────────────────────────────────────── */}
          <div style={{
            borderRadius: radius['3xl'],
            border: `1px solid ${colors.line.default}`,
            background: colors.surface.s1, padding: 24,
          }}>
            {/* GenderChip on question prompt if it contains a definite article */}
            {(() => {
              const article = extractArticle(currentQuestion.prompt);
              return article ? (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                  <span style={{ flexShrink: 0, marginTop: 3 }}>
                    <GenderChip article={article} size="sm" />
                  </span>
                </div>
              ) : null;
            })()}
            <p style={{ fontFamily: fonts.body, fontSize: 17, fontWeight: 700, lineHeight: 1.4, color: colors.text.primary, margin: 0 }}>
              {currentQuestion.prompt}
            </p>
          </div>

          {/* ── Multiple choice ──────────────────────────────────────────── */}
          {currentQuestion.type === 'multiple_choice' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {currentQuestion.options?.map((option) => {
                const isSelected = currentUserAnswer === option;
                const isAnswer = phase === 'feedback' && option === currentQuestion.correctAnswer;
                const isWrong = phase === 'feedback' && isSelected && !currentAnswerRecord?.isCorrect;
                const articleChip = isArticleOption(option);

                let bg: string = colors.surface.s1;
                let border: string = colors.line.default;
                let textColor: string = colors.text.primary;

                if (phase === 'feedback' && isAnswer) {
                  bg = 'rgba(107,226,181,0.10)'; border = 'rgba(107,226,181,0.4)'; textColor = colors.semantic.success;
                } else if (phase === 'feedback' && isWrong) {
                  bg = 'rgba(255,122,138,0.10)'; border = 'rgba(255,122,138,0.4)'; textColor = colors.semantic.error;
                } else if (isSelected) {
                  bg = 'rgba(123,140,255,0.10)'; border = colors.semantic.ai; textColor = colors.semantic.ai;
                }

                return (
                  <button
                    key={option}
                    disabled={phase === 'feedback'}
                    onClick={() => setCurrentUserAnswer(option)}
                    style={{
                      width: '100%', borderRadius: radius['2xl'],
                      border: `1px solid ${border}`,
                      background: bg, padding: '14px 20px', textAlign: 'left',
                      cursor: phase === 'feedback' ? 'default' : 'pointer',
                      transition: 'border-color 150ms ease, background 150ms ease',
                      display: 'flex', alignItems: 'center', gap: 10,
                    }}
                  >
                    {articleChip && (
                      <GenderChip article={articleChip} size="sm" />
                    )}
                    <span style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 600, color: textColor }}>
                      {option}
                    </span>
                    {phase === 'feedback' && isAnswer && (
                      <CheckCircle2 size={16} color={colors.semantic.success} style={{ marginLeft: 'auto', flexShrink: 0 }} />
                    )}
                    {phase === 'feedback' && isWrong && (
                      <XCircle size={16} color={colors.semantic.error} style={{ marginLeft: 'auto', flexShrink: 0 }} />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* ── Fill in the blank ────────────────────────────────────────── */}
          {currentQuestion.type === 'fill_blank' && (() => {
            const isCorrect = phase === 'feedback' && currentAnswerRecord?.isCorrect;
            const isWrong = phase === 'feedback' && !currentAnswerRecord?.isCorrect;
            return (
              <input
                value={currentUserAnswer}
                onChange={(e) => setCurrentUserAnswer(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && currentUserAnswer && phase === 'question') submitAnswer();
                }}
                disabled={phase === 'feedback'}
                placeholder={t('grammarQuiz.typeAnswer')}
                autoFocus
                style={{
                  width: '100%', boxSizing: 'border-box',
                  borderRadius: radius['2xl'], padding: '14px 20px',
                  fontFamily: fonts.body, fontSize: 14, fontWeight: 600,
                  outline: 'none',
                  border: `1px solid ${isCorrect ? 'rgba(107,226,181,0.5)' : isWrong ? 'rgba(255,122,138,0.5)' : colors.line.default}`,
                  background: isCorrect ? 'rgba(107,226,181,0.08)' : isWrong ? 'rgba(255,122,138,0.08)' : colors.surface.s1,
                  color: isCorrect ? colors.semantic.success : isWrong ? colors.semantic.error : colors.text.primary,
                }}
              />
            );
          })()}

          {/* ── Sentence order ───────────────────────────────────────────── */}
          {currentQuestion.type === 'sentence_order' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Drop zone */}
              {(() => {
                const isCorrect = phase === 'feedback' && currentAnswerRecord?.isCorrect;
                const isWrong = phase === 'feedback' && !currentAnswerRecord?.isCorrect;
                return (
                  <div style={{
                    minHeight: 64, borderRadius: radius['2xl'],
                    border: `2px dashed ${isCorrect ? 'rgba(107,226,181,0.5)' : isWrong ? 'rgba(255,122,138,0.5)' : colors.line.default}`,
                    background: isCorrect ? 'rgba(107,226,181,0.06)' : isWrong ? 'rgba(255,122,138,0.06)' : colors.surface.s2,
                    padding: '12px 16px',
                    display: 'flex', flexWrap: 'wrap', gap: 8, alignContent: 'flex-start',
                  }}>
                    {orderedTokens.length > 0 ? orderedTokens.map((token, index) => (
                      <button
                        key={`placed-${token}-${index}`}
                        disabled={phase === 'feedback'}
                        onClick={() => setOrderedTokens((prev) => prev.filter((_, i) => i !== index))}
                        style={{
                          borderRadius: radius.full, padding: '4px 12px',
                          fontFamily: fonts.mono, fontSize: 12, fontWeight: 700,
                          border: 'none', cursor: phase === 'feedback' ? 'default' : 'pointer',
                          background: colors.semantic.ai, color: 'white',
                          opacity: phase === 'feedback' ? 0.7 : 1,
                        }}
                      >
                        {token}
                      </button>
                    )) : (
                      <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 400, color: colors.text.quaternary, margin: 0, alignSelf: 'center' }}>
                        {t('grammarQuiz.tapWords')}
                      </p>
                    )}
                  </div>
                );
              })()}
              {/* Available tokens */}
              {phase === 'question' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {availableTokens.map((token, index) => (
                    <button
                      key={`avail-${token}-${index}`}
                      onClick={() => setOrderedTokens((prev) => [...prev, token])}
                      style={{
                        borderRadius: radius.full, padding: '5px 12px',
                        fontFamily: fonts.mono, fontSize: 12, fontWeight: 700,
                        border: `1px solid ${colors.line.default}`,
                        background: colors.surface.s2, color: colors.text.secondary,
                        cursor: 'pointer',
                      }}
                    >
                      {token}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Feedback panel ───────────────────────────────────────────── */}
          {phase === 'feedback' && currentAnswerRecord && (
            <div style={{
              borderRadius: radius['2xl'], padding: 20,
              border: `1px solid ${currentAnswerRecord.isCorrect ? 'rgba(107,226,181,0.3)' : 'rgba(255,122,138,0.3)'}`,
              background: currentAnswerRecord.isCorrect ? 'rgba(107,226,181,0.07)' : 'rgba(255,122,138,0.07)',
              display: 'flex', flexDirection: 'column', gap: 12,
            }}>
              {/* Correct / Incorrect header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {currentAnswerRecord.isCorrect
                  ? <CheckCircle2 size={18} color={colors.semantic.success} style={{ flexShrink: 0 }} />
                  : <XCircle size={18} color={colors.semantic.error} style={{ flexShrink: 0 }} />}
                <p style={{
                  fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: currentAnswerRecord.isCorrect ? colors.semantic.success : colors.semantic.error,
                  margin: 0,
                }}>
                  {currentAnswerRecord.skipped
                    ? t('grammarQuiz.skippedLabel')
                    : currentAnswerRecord.isCorrect
                    ? t('grammarQuiz.correct')
                    : t('grammarQuiz.incorrect')}
                </p>
              </div>
              {/* Your answer */}
              {!currentAnswerRecord.isCorrect && !currentAnswerRecord.skipped && (
                <div>
                  <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.semantic.error, margin: '0 0 4px', opacity: 0.8 }}>
                    {t('grammarQuiz.yourAnswer')}
                  </p>
                  <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 500, color: colors.semantic.error, margin: 0 }}>
                    {normalizeAnswer(currentAnswerRecord.userAnswer) || '(empty)'}
                  </p>
                </div>
              )}
              {/* Correct answer */}
              {!currentAnswerRecord.isCorrect && (
                <div>
                  <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.semantic.success, margin: '0 0 4px', opacity: 0.8 }}>
                    {t('grammarQuiz.correctAnswer')}
                  </p>
                  <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 700, color: colors.semantic.success, margin: 0 }}>
                    {currentAnswerRecord.correctAnswer}
                  </p>
                </div>
              )}
              {/* Explanation */}
              <div style={{ borderTop: `1px solid rgba(255,255,255,0.08)`, paddingTop: 12 }}>
                <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.text.quaternary, margin: '0 0 4px' }}>
                  {t('grammarQuiz.explanation')}
                </p>
                <p style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 400, lineHeight: 1.6, color: colors.text.secondary, margin: 0 }}>
                  {currentAnswerRecord.explanation}
                </p>
              </div>
            </div>
          )}

          {/* ── Action bar ───────────────────────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 4 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {phase === 'question' ? (
                <>
                  <button
                    onClick={skipQuestion}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      borderRadius: radius['2xl'], padding: '12px 16px',
                      fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      background: 'none', cursor: 'pointer',
                      border: `1px solid ${colors.line.default}`,
                      color: colors.text.secondary,
                    }}
                  >
                    <SkipForward size={14} />
                    {t('common.skip')}
                  </button>
                  <button
                    onClick={submitAnswer}
                    disabled={!currentUserAnswer}
                    style={{
                      flex: 1, borderRadius: radius['2xl'], padding: '12px 16px',
                      fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                      letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none',
                      background: currentUserAnswer ? colors.brand.coral : colors.surface.s3,
                      color: currentUserAnswer ? 'white' : colors.text.quaternary,
                      cursor: currentUserAnswer ? 'pointer' : 'not-allowed',
                      transition: 'background 150ms ease',
                    }}
                  >
                    {t('grammarQuiz.checkAnswer')}
                  </button>
                </>
              ) : (
                <button
                  onClick={nextQuestion}
                  style={{
                    flex: 1, borderRadius: radius['2xl'], padding: '12px 16px',
                    fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                    letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none',
                    background: colors.surface.s4, color: colors.text.primary,
                    cursor: 'pointer',
                  }}
                >
                  {currentIndex === totalQuestions - 1 ? t('grammarQuiz.seeResults') : t('grammarQuiz.nextQuestion')}
                </button>
              )}
            </div>

            {/* Load more with AI — last question, after checking */}
            {currentIndex === totalQuestions - 1 && phase === 'feedback' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {grammarFeature.enabled ? (
                  <button
                    onClick={() => void handleLoadMoreWithAI()}
                    disabled={aiLoading}
                    style={{
                      display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'center', gap: 8,
                      borderRadius: radius['2xl'], padding: '12px 16px',
                      fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      border: `1px solid rgba(123,140,255,0.3)`,
                      background: 'rgba(123,140,255,0.08)',
                      color: aiLoading ? colors.text.quaternary : colors.semantic.ai,
                      cursor: aiLoading ? 'not-allowed' : 'pointer',
                      opacity: aiLoading ? 0.6 : 1,
                    }}
                  >
                    {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    {aiLoading ? t('grammarQuiz.generating') : t('grammarQuiz.loadMoreAI')}
                  </button>
                ) : null}
                {grammarBlocked && (
                  <FeatureOffBanner feature="grammarExplanation" onEnabled={() => setGrammarBlocked(false)} />
                )}
                {aiError && (
                  <p style={{ textAlign: 'center', fontFamily: fonts.body, fontSize: 12, fontWeight: 500, color: colors.semantic.error }}>
                    {aiError}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
