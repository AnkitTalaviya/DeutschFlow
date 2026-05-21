import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Loader2, RefreshCw, Sparkles, Star, Type } from 'lucide-react';

import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useFeatureToggle } from '../../hooks/useAIFeatureToggles';
import { FeatureOffBanner } from '../billing/FeatureOffBanner';
import { useAuth } from '../../hooks/useAuth';
import { useGrammarProgress } from '../../hooks/useGrammarProgress';
import { useGrammarTopic } from '../../hooks/useGrammarTopics';
import { useLearningSession } from '../../hooks/useLearningSession';
import {
  LINE_SPACING_CLASSES,
  TEXT_SIZE_CLASSES,
  useReadingPreferences,
} from '../../hooks/useReadingPreferences';
import type { AIGrammarExplanation } from '../../lib/ai/types';
import { readContentCache, writeContentCache } from '../../lib/content/contentCache';
import { learningPathRepository } from '../../lib/content/learningPathRepository';
import { LEARN_RETURN_CHAPTER_KEY } from '../../lib/learn/activityIntents';
import { recordLearningActivityProgress } from '../../lib/learn/progressService';
import { claimDailyReward, recordActivity } from '../../lib/progress/activityRewards';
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

// Minimum seconds on page before grammar reading XP is awarded
const MIN_READ_SECONDS = 30;

export function GrammarTopicPage({ setView, onBack }: GrammarTopicPageProps) {
  const { t } = useTranslation();
  const topicId = sessionStorage.getItem(GRAMMAR_TOPIC_ID_KEY) ?? '';
  const { topic, loading: topicLoading } = useGrammarTopic(topicId);
  const { user } = useAuth();
  const { recordMap, saveProgress } = useGrammarProgress();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { explainGrammar } = useAIClient();
  const { prefs, setPrefs } = useReadingPreferences();
  const ls = useLearningSession();
  // Track when the user arrived on this page for reading-time validation
  const pageOpenedAtRef = useRef(Date.now());

  const [showControls, setShowControls] = useState(false);
  const [aiExplanation, setAIExplanation] = useState<AIGrammarExplanation | null>(null);
  const [aiFromCache, setAIFromCache] = useState(false);
  const [aiLoading, setAILoading] = useState(false);
  const [aiError, setAIError] = useState<string | null>(null);
  const [grammarBlocked, setGrammarBlocked] = useState(false);

  // Auto-load cached explanation when topic becomes available — no API call needed.
  useEffect(() => {
    if (!topic) return;
    const key = `grammar-explain:${topic.id}:${topic.level}`;
    const cached = readContentCache<AIGrammarExplanation>(key, 30 * 24 * 60 * 60 * 1000);
    if (cached) {
      setAIExplanation(cached);
      setAIFromCache(true);
    }
  // Only run when the topic changes, not on every render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic?.id]);

  // Signal interactions when user opens the AI explanation or controls
  useEffect(() => {
    ls.signalInteraction();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showControls, aiExplanation]);

  const grammarFeature = getFeatureAvailability('grammar_explanations');
  const grammarToggled = useFeatureToggle('grammarExplanation');

  if (topicLoading) {
    return (
      <div className="flex min-h-[50dvh] items-center justify-center p-6 text-center">
        <div className="inline-flex items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 font-bold text-slate-600 dark:bg-slate-900 dark:text-slate-300">
          <Loader2 size={18} className="animate-spin" />
          {t('grammarTopic.loading')}
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="flex min-h-[50dvh] items-center justify-center p-6 text-center">
        <div>
          <p className="font-bold text-slate-500 dark:text-slate-400">{t('common.comingSoon')}</p>
          <button onClick={onBack} className="mt-4 font-bold text-indigo-600 dark:text-indigo-400">
            {t('common.back')}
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
      // Only award grammar XP when the user actually spent time reading
      const readSeconds = (Date.now() - pageOpenedAtRef.current) / 1_000;
      if (readSeconds >= MIN_READ_SECONDS && claimDailyReward(`grammar_read:${topic.id}`)) {
        const award = ls.trackEvent('grammar_section_read');
        void recordActivity({
          uid: user.uid,
          activityType: 'grammar_read',
          theme: `grammar:${topic.id}`,
          xpEarned: award?.finalXp ?? 8,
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

  const requestAI = async (forceRefresh = false) => {
    if (!grammarToggled) {
      setGrammarBlocked(true);
      return;
    }
    setGrammarBlocked(false);
    if (!grammarFeature.enabled) {
      openSetup(grammarFeature.setupMode);
      return;
    }

    const cacheKey = `grammar-explain:${topic.id}:${topic.level}`;

    // Serve from cache unless the user explicitly requested a refresh.
    if (!forceRefresh) {
      const cached = readContentCache<AIGrammarExplanation>(cacheKey, 30 * 24 * 60 * 60 * 1000);
      if (cached) {
        setAIExplanation(cached);
        setAIFromCache(true);
        return;
      }
    }

    setAILoading(true);
    setAIError(null);
    setAIFromCache(false);
    try {
      const res = await explainGrammar({ topic: topic.title, level: topic.level });
      setAIExplanation(res);
      writeContentCache(cacheKey, res);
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
          className="shrink-0 rounded-2xl bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
          aria-label="Back"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
            {topic.level}
          </span>
          {progress?.completed && (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
              {t('grammarTopic.done')}
            </span>
          )}
          {progress?.completedQuiz && (
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
              {t('grammarTopic.quizPassed')}
            </span>
          )}
          {progress?.difficult && (
            <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
              {t('grammarTopic.difficult')}
            </span>
          )}
        </div>

        <button
          onClick={() => setShowControls((v) => !v)}
          className={cn(
            'shrink-0 rounded-2xl p-3 transition-colors',
            showControls
              ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300'
              : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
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
        <h1 className="wrap-anywhere text-3xl font-black tracking-tight text-slate-950 dark:text-white">
          {topic.title}
        </h1>
        <p className={cn('wrap-anywhere font-medium text-slate-500 dark:text-slate-400', textClass)}>
          {topic.summary}
        </p>
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
          {t('grammarTopic.readingQuiz', { min: readingMinutes, count: topic.quiz.length })}
        </p>
      </div>

      {/* ── Explanation card ───────────────────────────────────────────────── */}
      <section className="space-y-4 rounded-[1.6rem] bg-slate-50 p-5 dark:bg-slate-900">
        {topic.explanation.split('\n\n').filter(Boolean).map((para, i) => (
          <p
            key={i}
            className={cn('wrap-anywhere font-medium text-slate-700 dark:text-slate-300', textClass)}
          >
            {para}
          </p>
        ))}

        <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
              {t('grammarTopic.whyItMatters')}
            </p>
            <p className={cn('mt-1 wrap-anywhere font-medium text-slate-600 dark:text-slate-400', textClass)}>
              {topic.whyItMatters}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">
              {t('grammarTopic.quickTip')}
            </p>
            <p className={cn('mt-1 wrap-anywhere font-medium text-slate-600 dark:text-slate-400', textClass)}>
              {topic.quickTip}
            </p>
          </div>
        </div>
      </section>

      {/* ── Examples ───────────────────────────────────────────────────────── */}
      {prefs.showExamples && topic.examples.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
            {t('grammarTopic.examples')}
          </h2>
          {topic.examples.map((ex) => (
            <div
              key={ex.german}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className={cn('wrap-anywhere font-bold text-slate-950 dark:text-white', textClass)}>
                {ex.german}
              </p>
              {prefs.showTranslations && (
                <p className={cn('mt-1 wrap-anywhere font-medium text-slate-500 dark:text-slate-400', textClass)}>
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
          <h2 className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
            {t('grammarTopic.commonMistakes')}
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
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
        >
          <Star
            size={12}
            fill={progress?.difficult ? 'currentColor' : 'none'}
            className="text-amber-500"
          />
          {progress?.difficult ? t('grammarTopic.markedDifficult') : t('grammarTopic.markDifficult')}
        </button>
        <button
          onClick={() => void handleMarkComplete()}
          className={cn(
            'rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em]',
            progress?.completed
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-950 text-white dark:bg-indigo-500',
          )}
        >
          {progress?.completed ? t('grammarTopic.completedCheck') : t('grammarTopic.markComplete')}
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
      <section className="rounded-[1.8rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
              {t('grammarTopic.aiDeepDive')}
            </p>
            <h3 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
              {t('grammarTopic.deeperExplanation')}
            </h3>
          </div>
          <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
            <Sparkles size={18} />
          </div>
        </div>

        {grammarFeature.enabled ? (
          <>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                onClick={() => void requestAI()}
                disabled={aiLoading}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white disabled:bg-slate-300 dark:disabled:bg-slate-700"
              >
                {aiLoading ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Sparkles size={14} />
                )}
                {aiLoading ? t('common.loading') : t('grammarTopic.askAI')}
              </button>

              {aiFromCache && !aiLoading && (
                <button
                  onClick={() => void requestAI(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RefreshCw size={12} />
                  Refresh
                </button>
              )}
            </div>

            {grammarBlocked && (
              <div className="mt-3">
                <FeatureOffBanner feature="grammarExplanation" onEnabled={() => setGrammarBlocked(false)} />
              </div>
            )}

            {aiError && (
              <p className="mt-3 text-sm font-medium text-rose-600 dark:text-rose-400">
                {aiError}
              </p>
            )}

            {aiExplanation && (
              <div className="mt-4 space-y-3 rounded-[1.4rem] bg-slate-50 p-4 dark:bg-slate-900">
                {aiFromCache && (
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Cached · no credits used
                  </p>
                )}
                <p className={cn('wrap-anywhere font-medium text-slate-700 dark:text-slate-300', textClass)}>
                  {aiExplanation.explanation}
                </p>
                {aiExplanation.rules.length > 0 && (
                  <ul className="space-y-2">
                    {aiExplanation.rules.slice(0, 3).map((rule) => (
                      <li
                        key={rule}
                        className={cn('wrap-anywhere font-medium text-slate-600 dark:text-slate-400', textClass)}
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
            title={t('grammarTopic.connectAITitle')}
            description={t('grammarTopic.connectAIDesc')}
            reason={grammarFeature.reason}
            ctaLabel={t('grammarTopic.addGeminiKey')}
            onCta={() => openSetup(grammarFeature.setupMode)}
          />
        )}
      </section>
    </div>
  );
}
