import { useEffect, useMemo, useState } from 'react';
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
import { useAuth } from '../../hooks/useAuth';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useGrammarProgress } from '../../hooks/useGrammarProgress';
import { useGrammarTopic } from '../../hooks/useGrammarTopics';
import { useGrammarQuiz } from '../../hooks/useGrammarQuiz';
import { COLLECTIONS, DATABASE_ID, databases } from '../../lib/appwrite';
import { stringifyJson, parseJsonArray } from '../../lib/appwrite/json';
import { learningPathRepository } from '../../lib/content/learningPathRepository';
import { saveQuizAttempt, updateTopicQuizProgress } from '../../lib/grammar/quizProgressService';
import { claimDailyReward, quizXp, recordActivity } from '../../lib/progress/activityRewards';
import {
  RATING_COLORS,
  RATING_LABELS,
  normalizeAnswer,
} from '../../lib/grammar/quizScoring';
import {
  LEARN_QUIZ_INTENT_KEY,
  LEARN_RETURN_CHAPTER_KEY,
  type LearnQuizIntent,
} from '../../lib/learn/activityIntents';
import { recordLearningActivityProgress } from '../../lib/learn/progressService';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import { cn } from '../../lib/utils';
import type { AppView } from '../../types';
import { GRAMMAR_TOPIC_ID_KEY } from './GrammarTopicPage';

const TYPE_LABELS: Record<string, string> = {
  multiple_choice: 'Multiple Choice',
  fill_blank: 'Fill in the Blank',
  sentence_order: 'Sentence Builder',
};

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

interface GrammarQuizPageProps {
  setView: (view: AppView) => void;
  onBack: () => void;
}

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export function GrammarQuizPage({ setView, onBack }: GrammarQuizPageProps) {
  const topicId = sessionStorage.getItem(GRAMMAR_TOPIC_ID_KEY) ?? '';
  const { topic, loading: topicLoading } = useGrammarTopic(topicId);
  const { user, profile } = useAuth();
  const { recordMap } = useGrammarProgress();
  const { getFeatureAvailability, formatProviderError } = useAIProvider();
  const { generateQuizQuestion } = useAIClient();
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
  } = useGrammarQuiz({
    questions: allQuestions,
    topicId: topic?.id ?? '',
    level: topic?.level ?? 'A1',
  });

  const staticCount = shuffledStatic.length;
  const isLastStaticQuestion = staticCount > 0 && currentIndex === staticCount - 1;
  const isAIQuestion = currentIndex >= staticCount;

  const [showQuitConfirm, setShowQuitConfirm] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [learningQuizIntent] = useState(() => readLearningQuizIntent(topicId));

  useBodyScrollLock(showQuitConfirm);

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
        // Denormalize passed topics onto the public user profile for social display
        if (result.score >= 80) {
          const existing = profile?.completedGrammarTopics ?? parseJsonArray<string>(null);
          const next = [topic.title, ...existing.filter((t) => t !== topic.title)].slice(0, 20);
          void databases.updateDocument({
            databaseId: DATABASE_ID,
            collectionId: COLLECTIONS.users,
            documentId: user.uid,
            data: { completedGrammarTopics: stringifyJson(next) },
          });
        }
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
    setAILoading(true);
    setAIError(null);
    try {
      const aiQ = await generateQuizQuestion({
        topic: topic.title,
        level: topic.level,
        existingPrompts: topic.quiz.map((q) => q.prompt),
      });
      // Clamp correctIndex defensively
      const idx = Math.max(0, Math.min(aiQ.correctIndex, aiQ.options.length - 1));
      const newQuestion: GrammarQuizQuestionDefinition = {
        id: `${topic.id}-ai-bonus`,
        type: 'multiple_choice',
        prompt: aiQ.question,
        options: aiQ.options,
        correctAnswer: aiQ.options[idx] ?? aiQ.options[0],
        explanation: aiQ.explanation,
      };
      setExtraQuestions([shuffleQuestionOptions(newQuestion)]);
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

  if (topicLoading) {
    return (
      <div className="flex min-h-[50dvh] items-center justify-center p-6 text-center">
        <div className="inline-flex items-center gap-3 rounded-2xl bg-[#FAF6EC] px-5 py-4 font-bold text-[#0E2547] dark:bg-[#16315A] dark:text-[#FAF6EC]">
          <Loader2 size={18} className="animate-spin" />
          Loading quiz...
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="flex min-h-[50dvh] items-center justify-center p-6 text-center">
        <div>
          <p className="font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">This quiz is coming soon.</p>
          <button onClick={onBack} className="mt-4 font-bold text-[#C9A24E]">
            Go back
          </button>
        </div>
      </div>
    );
  }

  // ── RESULT SCREEN ──────────────────────────────────────────────────────────
  if (!currentQuestion && totalQuestions === 0) {
    return (
      <div className="mx-auto flex min-h-[50dvh] max-w-xl items-center justify-center p-6 text-center">
        <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-6 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)]">
            <Sparkles size={20} />
          </div>
          <h2 className="mt-4 text-xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
            Quiz is being prepared
          </h2>
          <p className="mt-2 text-sm font-semibold leading-6 text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            {topic.title} does not have saved quiz questions yet. You can generate a practice question with AI.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            {grammarFeature.enabled && (
              <button
                type="button"
                onClick={() => void handleLoadMoreWithAI()}
                disabled={aiLoading}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C9A24E] px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#0E2547] transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                {aiLoading ? 'Generating...' : 'Generate Quiz'}
              </button>
            )}
            <button
              type="button"
              onClick={onBack}
              className="flex-1 rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
            >
              Go Back
            </button>
          </div>
          {!grammarFeature.enabled && (
            <p className="mt-4 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              AI is not configured, so this quiz will appear after content is seeded.
            </p>
          )}
          {aiError && (
            <p className="mt-4 text-xs font-medium text-rose-600 dark:text-rose-400">
              {aiError}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'result' && result) {
    return (
      <div className="mx-auto max-w-xl space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={handleBackFromResult}
            disabled={isSavingProgress}
            className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] disabled:opacity-50 dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
          >
            <ArrowLeft size={18} />
          </button>
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            Results
          </p>
          <div className="w-11" />
        </div>

        {/* Score circle */}
        <div className="flex flex-col items-center gap-4 py-4">
          <div className="relative flex items-center justify-center">
            <svg className="h-36 w-36 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                className="text-[rgba(14,37,71,0.10)] dark:text-[rgba(250,246,236,0.10)]" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                className={result.score >= 85 ? 'text-emerald-500' : result.score >= 65 ? 'text-amber-500' : 'text-rose-500'}
                strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 42}`}
                strokeDashoffset={`${2 * Math.PI * 42 * (1 - result.score / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <p className="text-4xl font-black tracking-tight text-[#0E2547] dark:text-[#FAF6EC]">
                {result.score}%
              </p>
            </div>
          </div>
          <span className={cn('rounded-full px-4 py-1.5 text-sm font-black uppercase tracking-[0.18em]', RATING_COLORS[result.rating])}>
            {RATING_LABELS[result.rating]}
          </span>
          {isSavingProgress && (
            <p className="inline-flex items-center gap-2 rounded-full bg-[#FAF6EC] px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#C9A24E] dark:bg-[#0E2547]">
              <Loader2 size={13} className="animate-spin" />
              Saving progress
            </p>
          )}
          {saveStatus === 'saved' && (
            <p className="rounded-full bg-emerald-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
              Progress saved
            </p>
          )}
          {saveStatus === 'error' && (
            <p className="rounded-full bg-rose-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#B3232A] dark:bg-rose-950/40 dark:text-rose-300">
              Progress save failed
            </p>
          )}
          <p className="text-center text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            {topic.title}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-[1.6rem] border border-emerald-100 bg-emerald-50 p-4 text-center dark:border-emerald-900/40 dark:bg-emerald-950/20">
            <p className="text-2xl font-black text-emerald-700 dark:text-emerald-300">{result.correctCount}</p>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">Correct</p>
          </div>
          <div className="rounded-[1.6rem] border border-rose-100 bg-rose-50 p-4 text-center dark:border-rose-900/40 dark:bg-rose-950/20">
            <p className="text-2xl font-black text-rose-700 dark:text-rose-300">{result.wrongCount}</p>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">Wrong</p>
          </div>
          <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]">
            <p className="text-2xl font-black text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{result.skippedCount}</p>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Skipped</p>
          </div>
        </div>

        {/* Wrong answers review */}
        {wrongAnswers.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-[10px] font-black uppercase tracking-[0.22em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Review wrong answers
            </h3>
            {wrongAnswers.map((answer) => (
              <div key={answer.questionId} className="rounded-2xl border border-rose-100 bg-rose-50 p-4 dark:border-rose-900/30 dark:bg-rose-950/15">
                <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">{answer.prompt}</p>
                {answer.userAnswer && (
                  <p className="mt-2 text-sm font-medium text-rose-700 dark:text-rose-300">
                    Your answer: {answer.userAnswer}
                  </p>
                )}
                <p className="mt-1 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  Correct: {answer.correctAnswer}
                </p>
                <p className="mt-2 text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  {answer.explanation}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleBackFromResult}
            disabled={isSavingProgress}
            className="flex-1 rounded-full border border-[rgba(14,37,71,0.10)] bg-white py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[rgba(14,37,71,0.55)] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
          >
            {isSavingProgress ? 'Saving...' : 'Back to Lesson'}
          </button>
          <button
            onClick={handleRetry}
            disabled={isSavingProgress}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0E2547] py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw size={14} />
            Retry Quiz
          </button>
        </div>
      </div>
    );
  }

  // ── QUESTION SCREEN ────────────────────────────────────────────────────────
  return (
    <div className="mx-auto max-w-xl">
      {/* Quit confirm overlay */}
      {showQuitConfirm && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center overscroll-none bg-[#0E2547]/80 p-6 backdrop-blur-sm"
          onTouchMove={(e) => { if (e.target === e.currentTarget) e.preventDefault(); }}
        >
          <div className="w-full max-w-sm rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-6 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
            <div className="flex items-center gap-3">
              <div className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)]">
                <AlertTriangle size={20} />
              </div>
              <h3 className="text-xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
                Leave quiz?
              </h3>
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Your current attempt will not be saved. Progress is only saved when you finish all
              questions.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowQuitConfirm(false)}
                className="rounded-full border border-[rgba(14,37,71,0.10)] bg-white py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
              >
                Keep going
              </button>
              <button
                onClick={onBack}
                className="rounded-full bg-[#B3232A] py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white"
              >
                Leave
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div className="mb-5 flex items-center gap-3">
        <button
          onClick={() => setShowQuitConfirm(true)}
          className="shrink-0 rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
          aria-label="Quit quiz"
        >
          <X size={16} />
        </button>
        <div className="flex-1">
          <div className="h-2 overflow-hidden rounded-full bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)]">
            <div
              className="h-full rounded-full bg-[#C9A24E] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <p className="shrink-0 text-sm font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          {currentIndex + 1}/{totalQuestions}
        </p>
      </div>

      {currentQuestion && (
        <div className="space-y-5">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#FAF6EC] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#C9A24E] dark:bg-[#0E2547] dark:text-[#C9A24E]">
              {topic.level}
            </span>
            <span className="rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]">
              {TYPE_LABELS[currentQuestion.type] ?? currentQuestion.type}
            </span>
            {isAIQuestion && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6EC] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#C9A24E] dark:bg-[#0E2547]">
                <Sparkles size={10} />
                AI Bonus
              </span>
            )}
          </div>

          {/* Question card */}
          <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-6 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
            <p className="text-lg font-serif font-semibold leading-snug text-[#0E2547] dark:text-[#FAF6EC]">
              {currentQuestion.prompt}
            </p>
          </div>

          {/* ── Multiple choice ── */}
          {currentQuestion.type === 'multiple_choice' && (
            <div className="space-y-3">
              {currentQuestion.options?.map((option) => {
                const isSelected = currentUserAnswer === option;
                const isAnswer = phase === 'feedback' && option === currentQuestion.correctAnswer;
                const isWrong = phase === 'feedback' && isSelected && !currentAnswerRecord?.isCorrect;
                return (
                  <button
                    key={option}
                    disabled={phase === 'feedback'}
                    onClick={() => setCurrentUserAnswer(option)}
                    className={cn(
                      'w-full rounded-2xl border px-5 py-4 text-left text-sm font-bold transition-all',
                      phase === 'feedback' && isAnswer
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:border-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300'
                        : phase === 'feedback' && isWrong
                        ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-600 dark:bg-rose-950/30 dark:text-rose-300'
                        : isSelected
                        ? 'border-[#C9A24E] bg-amber-50 text-[#0E2547] dark:bg-amber-950/20 dark:text-[#FAF6EC]'
                        : 'border-[rgba(14,37,71,0.10)] bg-white text-[rgba(14,37,71,0.55)] hover:border-[rgba(14,37,71,0.20)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]',
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}

          {/* ── Fill in the blank ── */}
          {currentQuestion.type === 'fill_blank' && (
            <input
              value={currentUserAnswer}
              onChange={(e) => setCurrentUserAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && currentUserAnswer && phase === 'question') submitAnswer();
              }}
              disabled={phase === 'feedback'}
              placeholder="Type your answer…"
              autoFocus
              className={cn(
                'w-full rounded-2xl border px-5 py-4 text-sm font-semibold outline-none transition-colors',
                phase === 'feedback'
                  ? currentAnswerRecord?.isCorrect
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:border-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300'
                    : 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-600 dark:bg-rose-950/30 dark:text-rose-300'
                  : 'border-[rgba(14,37,71,0.10)] bg-white text-[#0E2547] focus:border-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[#FAF6EC]',
              )}
            />
          )}

          {/* ── Sentence order ── */}
          {currentQuestion.type === 'sentence_order' && (
            <div className="space-y-4">
              <div className={cn(
                'min-h-16 rounded-2xl border-2 border-dashed px-4 py-3',
                phase === 'feedback'
                  ? currentAnswerRecord?.isCorrect
                    ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/20'
                    : 'border-rose-400 bg-rose-50 dark:border-rose-600 dark:bg-rose-950/20'
                  : 'border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]',
              )}>
                {orderedTokens.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {orderedTokens.map((token, index) => (
                      <button
                        key={`placed-${token}-${index}`}
                        disabled={phase === 'feedback'}
                        onClick={() => setOrderedTokens((prev) => prev.filter((_, i) => i !== index))}
                        className="rounded-full bg-[#C9A24E] px-3 py-1.5 text-xs font-black text-[#0E2547] disabled:opacity-70"
                      >
                        {token}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
                    Tap the words below to build the sentence.
                  </p>
                )}
              </div>
              {phase === 'question' && (
                <div className="flex flex-wrap gap-2">
                  {availableTokens.map((token, index) => (
                    <button
                      key={`avail-${token}-${index}`}
                      onClick={() => setOrderedTokens((prev) => [...prev, token])}
                      className="rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-3 py-1.5 text-xs font-black text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
                    >
                      {token}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Feedback panel ── */}
          {phase === 'feedback' && currentAnswerRecord && (
            <div className={cn(
              'space-y-3 rounded-[1.6rem] border p-5',
              currentAnswerRecord.isCorrect
                ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900/40 dark:bg-emerald-950/20'
                : 'border-rose-200 bg-rose-50 dark:border-rose-900/40 dark:bg-rose-950/20',
            )}>
              <div className="flex items-center gap-2">
                {currentAnswerRecord.isCorrect
                  ? <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                  : <XCircle size={18} className="shrink-0 text-rose-600 dark:text-rose-400" />}
                <p className={cn(
                  'text-sm font-black uppercase tracking-[0.18em]',
                  currentAnswerRecord.isCorrect
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300',
                )}>
                  {currentAnswerRecord.skipped ? 'Skipped' : currentAnswerRecord.isCorrect ? 'Correct!' : 'Incorrect'}
                </p>
              </div>
              {!currentAnswerRecord.isCorrect && !currentAnswerRecord.skipped && (
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">Your answer</p>
                  <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                    {normalizeAnswer(currentAnswerRecord.userAnswer) || '(empty)'}
                  </p>
                </div>
              )}
              {!currentAnswerRecord.isCorrect && (
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">Correct answer</p>
                  <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    {currentAnswerRecord.correctAnswer}
                  </p>
                </div>
              )}
              <div className="border-t border-current/10 pt-3">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Explanation</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  {currentAnswerRecord.explanation}
                </p>
              </div>
            </div>
          )}

          {/* ── Action bar ── */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              {phase === 'question' ? (
                <>
                  <button
                    onClick={skipQuestion}
                    className="flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
                  >
                    <SkipForward size={14} />
                    Skip
                  </button>
                  <button
                    onClick={submitAnswer}
                    disabled={!currentUserAnswer}
                    className="flex-1 rounded-full bg-[#0E2547] py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#FAF6EC] transition-colors dark:bg-[#C9A24E] dark:text-[#0E2547] disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                </>
              ) : (
                /* feedback phase */
                <button
                  onClick={nextQuestion}
                  className="flex-1 rounded-full bg-[#0E2547] py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]"
                >
                  {currentIndex === totalQuestions - 1 ? 'See Results →' : 'Next Question →'}
                </button>
              )}
            </div>

            {/* Load more with AI — shown on last static question after checking the answer */}
            {isLastStaticQuestion && phase === 'feedback' && extraQuestions.length === 0 && (
              <div className="space-y-2">
                {grammarFeature.enabled ? (
                  <button
                    onClick={() => void handleLoadMoreWithAI()}
                    disabled={aiLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C9A24E] bg-amber-50 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#C9A24E] transition-colors hover:bg-amber-100 disabled:opacity-60 dark:bg-amber-950/20"
                  >
                    {aiLoading ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Sparkles size={14} />
                    )}
                    {aiLoading ? 'Generating question…' : 'Load one more with AI'}
                  </button>
                ) : null}
                {aiError && (
                  <p className="text-center text-xs font-medium text-rose-600 dark:text-rose-400">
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
