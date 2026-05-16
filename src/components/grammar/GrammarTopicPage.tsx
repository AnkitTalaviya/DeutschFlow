import { useState } from 'react';
import { ArrowLeft, Loader2, Sparkles, Star, Type } from 'lucide-react';

import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useAuth } from '../../hooks/useAuth';
import { useGrammarProgress } from '../../hooks/useGrammarProgress';
import { useGrammarTopic } from '../../hooks/useGrammarTopics';
import {
  LINE_SPACING_CLASSES,
  TEXT_SIZE_CLASSES,
  useReadingPreferences,
} from '../../hooks/useReadingPreferences';
import type { AIGrammarExplanation } from '../../lib/ai/types';
import { learningPathRepository } from '../../lib/content/learningPathRepository';
import { LEARN_RETURN_CHAPTER_KEY } from '../../lib/learn/activityIntents';
import { recordLearningActivityProgress } from '../../lib/learn/progressService';
import { ACTIVITY_XP, claimDailyReward, recordActivity } from '../../lib/progress/activityRewards';
import { cn } from '../../lib/utils';
import type { AppView } from '../../types';
import { AIRestrictedNotice } from '../AIRestrictedNotice';
import { QuizHistorySummary } from './QuizHistorySummary';
import { ReadingControls } from './ReadingControls';

export const GRAMMAR_TOPIC_ID_KEY = 'deutschflow:grammar:topicId';

interface GrammarTopicPageProps {
  setView: (view: AppView) => void;
  onBack: () => void;
}

function estimateReadingTime(words: string): number {
  const count = words.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(count / 200));
}

export function GrammarTopicPage({ setView, onBack }: GrammarTopicPageProps) {
  const topicId = sessionStorage.getItem(GRAMMAR_TOPIC_ID_KEY) ?? '';
  const { topic, loading: topicLoading } = useGrammarTopic(topicId);
  const { user } = useAuth();
  const { recordMap, saveProgress } = useGrammarProgress();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { explainGrammar } = useAIClient();
  const { prefs, setPrefs } = useReadingPreferences();

  const [showControls, setShowControls] = useState(false);
  const [aiExplanation, setAIExplanation] = useState<AIGrammarExplanation | null>(null);
  const [aiLoading, setAILoading] = useState(false);
  const [aiError, setAIError] = useState<string | null>(null);

  const grammarFeature = getFeatureAvailability('grammar_explanations');

  if (topicLoading) {
    return (
      <div className="flex min-h-[50dvh] items-center justify-center p-6 text-center">
        <div className="inline-flex items-center gap-3 rounded-2xl bg-[#FAF6EC] px-5 py-4 font-bold text-[#0E2547] dark:bg-[#16315A] dark:text-[#FAF6EC]">
          <Loader2 size={18} className="animate-spin" />
          Loading grammar topic...
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="flex min-h-[50dvh] items-center justify-center p-6 text-center">
        <div>
          <p className="font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">This activity is coming soon.</p>
          <button onClick={onBack} className="mt-4 font-bold text-[#C9A24E]">
            Go back
          </button>
        </div>
      </div>
    );
  }

  const progress = recordMap.get(topic.id);
  const textClass = cn(TEXT_SIZE_CLASSES[prefs.textSize], LINE_SPACING_CLASSES[prefs.lineSpacing]);

  const allText = [
    topic.explanation,
    topic.whyItMatters,
    topic.quickTip,
    ...topic.examples.map((e) => `${e.german} ${e.english}`),
    ...topic.commonMistakes,
  ].join(' ');
  const readingMinutes = estimateReadingTime(allText);

  const handleStartQuiz = () => {
    setView('grammar-quiz');
  };

  const handleMarkComplete = async () => {
    const nextCompleted = !progress?.completed;
    await saveProgress(topic.id, { completed: nextCompleted });

    if (nextCompleted && user) {
      // Award XP for completing a grammar reading — once per topic per day
      if (claimDailyReward(`grammar_read:${topic.id}`)) {
        void recordActivity({
          uid: user.uid,
          activityType: 'grammar_read',
          theme: `grammar:${topic.id}`,
          xpEarned: ACTIVITY_XP.grammar_read,
        });
      }

      const chapterId = window.sessionStorage.getItem(LEARN_RETURN_CHAPTER_KEY);
      if (chapterId) {
        const chapter = await learningPathRepository.getChapterById(chapterId);
        if (chapter) {
          void recordLearningActivityProgress({
            userId: user.uid,
            chapter,
            completedActivityId: `${chapterId}-grammar`,
          });
        }
      }
    }
  };

  const requestAI = async () => {
    if (!grammarFeature.enabled) {
      openSetup(grammarFeature.setupMode);
      return;
    }
    setAILoading(true);
    setAIError(null);
    try {
      const res = await explainGrammar({ topic: topic.title, level: topic.level });
      setAIExplanation(res);
    } catch (err) {
      setAIError(formatProviderError(err));
    } finally {
      setAILoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="shrink-0 rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
          aria-label="Back"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#FAF6EC] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#C9A24E] dark:bg-[#0E2547] dark:text-[#C9A24E]">
            {topic.level}
          </span>
          {progress?.completed && (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
              Done
            </span>
          )}
          {progress?.completedQuiz && (
            <span className="rounded-full bg-[#FAF6EC] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#0E2547] dark:bg-[#0E2547] dark:text-[#C9A24E]">
              Quiz passed
            </span>
          )}
          {progress?.difficult && (
            <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#C9A24E] dark:bg-amber-950/40 dark:text-[#C9A24E]">
              Difficult
            </span>
          )}
        </div>

        <button
          onClick={() => setShowControls((v) => !v)}
          className={cn(
            'shrink-0 rounded-full border w-9 h-9 flex items-center justify-center transition-colors',
            showControls
              ? 'border-[#C9A24E] text-[#C9A24E] bg-amber-50 dark:bg-amber-950/20'
              : 'border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]',
          )}
          aria-label="Reading settings"
        >
          <Type size={18} />
        </button>
      </header>

      {/* ── Reading controls panel ─────────────────────────────────────────── */}
      {showControls && (
        <ReadingControls
          prefs={prefs}
          onChange={setPrefs}
          onClose={() => setShowControls(false)}
        />
      )}

      {/* ── Title + meta ───────────────────────────────────────────────────── */}
      <div className="space-y-2">
        <h1 className="wrap-anywhere text-3xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
          {topic.title}
        </h1>
        <p className={cn('wrap-anywhere font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]', textClass)}>
          {topic.summary}
        </p>
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
          ~{readingMinutes} min read · {topic.quiz.length} quiz questions
        </p>
      </div>

      {/* ── Explanation card ───────────────────────────────────────────────── */}
      <section className="space-y-4 rounded-2xl bg-[#FAF6EC] p-5 dark:bg-[#0E2547]">
        {topic.explanation.split('\n\n').filter(Boolean).map((para, i) => (
          <p
            key={i}
            className={cn('wrap-anywhere font-medium text-[#0E2547] dark:text-[#FAF6EC]', textClass)}
          >
            {para}
          </p>
        ))}

        <div className="space-y-3 border-t border-[rgba(14,37,71,0.10)] pt-4 dark:border-[rgba(250,246,236,0.10)]">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Why it matters
            </p>
            <p className={cn('mt-1 wrap-anywhere font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]', textClass)}>
              {topic.whyItMatters}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#C9A24E]">
              Quick tip
            </p>
            <p className={cn('mt-1 wrap-anywhere font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]', textClass)}>
              {topic.quickTip}
            </p>
          </div>
        </div>
      </section>

      {/* ── Examples ───────────────────────────────────────────────────────── */}
      {prefs.showExamples && topic.examples.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-[10px] font-black uppercase tracking-[0.22em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            Examples
          </h2>
          {topic.examples.map((ex) => (
            <div
              key={ex.german}
              className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]"
            >
              <p className={cn('wrap-anywhere font-bold text-[#0E2547] dark:text-[#FAF6EC]', textClass)}>
                {ex.german}
              </p>
              {prefs.showTranslations && (
                <p className={cn('mt-1 wrap-anywhere font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]', textClass)}>
                  {ex.english}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ── Common mistakes ────────────────────────────────────────────────── */}
      {topic.commonMistakes.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-[10px] font-black uppercase tracking-[0.22em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            Common mistakes
          </h2>
          <ul className="space-y-2">
            {topic.commonMistakes.map((mistake) => (
              <li
                key={mistake}
                className={cn(
                  'wrap-anywhere rounded-2xl bg-rose-50 px-4 py-3 font-medium text-rose-700 dark:bg-rose-950/20 dark:text-rose-300',
                  textClass,
                )}
              >
                {mistake}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Mark complete / difficult ──────────────────────────────────────── */}
      <section className="flex flex-wrap gap-2">
        <button
          onClick={() => void saveProgress(topic.id, { difficult: !progress?.difficult })}
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
        >
          <Star
            size={12}
            fill={progress?.difficult ? 'currentColor' : 'none'}
            className="text-[#C9A24E]"
          />
          {progress?.difficult ? 'Marked difficult' : 'Mark difficult'}
        </button>
        <button
          onClick={() => void handleMarkComplete()}
          className={cn(
            'rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em]',
            progress?.completed
              ? 'bg-[#3B7A4D] text-white'
              : 'bg-[#0E2547] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]',
          )}
        >
          {progress?.completed ? 'Completed ✓' : 'Mark complete'}
        </button>
      </section>

      {/* ── Quiz card ──────────────────────────────────────────────────────── */}
      {topic.quiz.length > 0 && (
        <QuizHistorySummary
          progress={progress}
          questionCount={topic.quiz.length}
          onStartQuiz={handleStartQuiz}
        />
      )}

      {/* ── AI deep dive ───────────────────────────────────────────────────── */}
      <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              AI deep dive
            </p>
            <h3 className="mt-1 text-xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
              Need a deeper explanation?
            </h3>
          </div>
          <div className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)]">
            <Sparkles size={18} />
          </div>
        </div>

        {grammarFeature.enabled ? (
          <>
            <button
              onClick={() => void requestAI()}
              disabled={aiLoading}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#C9A24E] px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-[#0E2547] disabled:bg-[rgba(14,37,71,0.10)] disabled:text-[rgba(14,37,71,0.38)] dark:disabled:bg-[rgba(250,246,236,0.10)] dark:disabled:text-[rgba(250,246,236,0.38)]"
            >
              {aiLoading ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Sparkles size={14} />
              )}
              {aiLoading ? 'Loading…' : 'Ask AI to explain more'}
            </button>

            {aiError && (
              <p className="mt-3 text-sm font-medium text-[#B3232A] dark:text-rose-400">
                {aiError}
              </p>
            )}

            {aiExplanation && (
              <div className="mt-4 space-y-3 rounded-2xl bg-[#FAF6EC] p-4 dark:bg-[#0E2547]">
                <p className={cn('wrap-anywhere font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]', textClass)}>
                  {aiExplanation.explanation}
                </p>
                {aiExplanation.rules.length > 0 && (
                  <ul className="space-y-2">
                    {aiExplanation.rules.slice(0, 3).map((rule) => (
                      <li
                        key={rule}
                        className={cn('wrap-anywhere font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]', textClass)}
                      >
                        – {rule}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </>
        ) : (
          <AIRestrictedNotice
            title="Connect AI for personalized grammar help"
            description="The static lesson and quiz work without AI. Add a Gemini API key for deeper explanations."
            reason={grammarFeature.reason}
            ctaLabel="Add Gemini key"
            onCta={() => openSetup(grammarFeature.setupMode)}
          />
        )}
      </section>
    </div>
  );
}
