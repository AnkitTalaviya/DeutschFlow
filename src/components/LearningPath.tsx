import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookCheck, CheckCircle2, GraduationCap, Sparkles, Star } from 'lucide-react';

import { CEFR_LEVELS, CEFR_LEVEL_DETAILS } from '../data/cefrLevels';
import { GRAMMAR_TOPICS_BY_LEVEL, type GrammarTopicDefinition } from '../data/grammarTopics';
import { useAIClient } from '../hooks/useAIClient';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAuth } from '../hooks/useAuth';
import { useGrammarProgress } from '../hooks/useGrammarProgress';
import type { AIGrammarExplanation } from '../lib/ai/types';
import { modalRegistry } from '../lib/navigation/modalRegistry';
import { cn } from '../lib/utils';
import type { AppView } from '../types';
import { GrammarTopicSheet } from './grammar/GrammarTopicSheet';

export function LearningPath({ setView }: { setView: (view: AppView) => void }) {
  const { profile } = useAuth();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { explainGrammar } = useAIClient();
  const { recordMap, saveProgress } = useGrammarProgress();
  const [browsingLevel, setBrowsingLevel] = useState(profile?.level ?? 'A1');
  const [activeTopic, setActiveTopic] = useState<GrammarTopicDefinition | null>(null);
  const [aiExplanation, setAIExplanation] = useState<AIGrammarExplanation | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [quizScores, setQuizScores] = useState<Record<string, Record<string, number>>>({});
  const grammarFeature = getFeatureAvailability('grammar_explanations');

  // Ref to the detail section so we can scroll it into view when a level is selected
  const detailRef = useRef<HTMLDivElement>(null);
  const levelButtonRefs = useRef<
    Partial<Record<(typeof CEFR_LEVELS)[number], HTMLButtonElement | null>>
  >({});

  const topics = useMemo(() => GRAMMAR_TOPICS_BY_LEVEL[browsingLevel], [browsingLevel]);
  const completedCount = topics.filter((t) => recordMap.get(t.id)?.completed).length;
  const difficultCount = topics.filter((t) => recordMap.get(t.id)?.difficult).length;

  // Register the topic sheet with the back-button modal registry so Android back closes it
  useEffect(() => {
    if (!activeTopic) return;
    return modalRegistry.push(() => {
      setActiveTopic(null);
      return true;
    });
  }, [activeTopic]);

  useEffect(() => {
    levelButtonRefs.current[browsingLevel]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [browsingLevel]);

  if (!profile) return null;

  const handleLevelSelect = (level: (typeof CEFR_LEVELS)[number]) => {
    setBrowsingLevel(level);
    // Scroll the stats/topics section into view after state update
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const requestAIDeepDive = async () => {
    if (!activeTopic) return;
    if (!grammarFeature.enabled) {
      openSetup(grammarFeature.setupMode);
      return;
    }
    setLoadingAI(true);
    try {
      const response = await explainGrammar({
        topic: activeTopic.title,
        level: activeTopic.level,
      });
      setAIExplanation(response);
    } catch (error) {
      setAIExplanation({
        topic: activeTopic.title,
        explanation: formatProviderError(error),
        rules: [],
        examples: [],
        common_pitfalls: [],
      });
    } finally {
      setLoadingAI(false);
    }
  };

  const handleScoreQuiz = async (questionId: string, score: number) => {
    if (!activeTopic) return;
    const nextTopicScores = {
      ...(quizScores[activeTopic.id] ?? {}),
      [questionId]: score,
    };
    setQuizScores((current) => ({ ...current, [activeTopic.id]: nextTopicScores }));
    const answers = Object.values(nextTopicScores);
    const average =
      answers.length > 0
        ? Math.round(answers.reduce((sum, v) => sum + v, 0) / answers.length)
        : 0;
    await saveProgress(activeTopic.id, { lastScore: average });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
              Grammar path
            </p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
              Learn German with structure
            </h1>
          </div>
          <button
            onClick={() => setView('dashboard')}
            className="rounded-2xl bg-slate-100 p-3 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
            aria-label="Back to dashboard"
          >
            <ArrowLeft size={18} />
          </button>
        </div>
        <p className="max-w-2xl text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
          Follow a CEFR-based grammar map with static lessons, examples, common mistakes, and mini
          quizzes. AI is optional for deeper explanation, not required for the path itself.
        </p>
      </header>

      {/* Level selector — horizontal scroll, isolated stacking context */}
      <section
        className="-mx-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scroll-px-4 px-4 pb-2 sm:-mx-6 sm:px-6"
        style={{ isolation: 'isolate' }}
      >
        <div className="flex gap-3 w-max sm:w-auto sm:flex-wrap">
          {CEFR_LEVELS.map((level) => {
            const isActive = browsingLevel === level;
            const isCurrent = profile.level === level;
            const levelTopics = GRAMMAR_TOPICS_BY_LEVEL[level];
            const levelCompleted = levelTopics.filter((t) => recordMap.get(t.id)?.completed).length;
            const pct = Math.round((levelCompleted / levelTopics.length) * 100);

            return (
              <button
                key={level}
                ref={(node) => {
                  levelButtonRefs.current[level] = node;
                }}
                onClick={() => handleLevelSelect(level)}
                className={cn(
                  'relative min-w-[148px] snap-center rounded-[1.8rem] border p-4 text-left transition-all duration-200',
                  isActive
                    ? 'border-indigo-400 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/40 ring-2 ring-indigo-300/50 dark:ring-indigo-700/50 shadow-md'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 hover:border-indigo-200 hover:shadow-sm',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className={cn(
                      'text-2xl font-black tracking-tight',
                      isActive ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-950 dark:text-white',
                    )}>
                      {level}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                      {CEFR_LEVEL_DETAILS[level].label}
                    </p>
                  </div>
                  {isCurrent && (
                    <span className={cn(
                      'rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] shrink-0',
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-950 text-white dark:bg-indigo-500',
                    )}>
                      Current
                    </span>
                  )}
                </div>
                {/* Progress bar */}
                <div className="mt-3 h-1 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-300',
                      isActive ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-600',
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className={cn(
                  'mt-2 text-[10px] font-black uppercase tracking-[0.2em]',
                  isActive ? 'text-indigo-600 dark:text-indigo-300' : 'text-slate-400 dark:text-slate-500',
                )}>
                  {levelCompleted}/{levelTopics.length} complete
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Level detail + stats — anchor for scroll-into-view */}
      <div ref={detailRef} className="space-y-6">
        <section className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                <GraduationCap size={18} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                  {browsingLevel} focus
                </p>
                <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
                  {CEFR_LEVEL_DETAILS[browsingLevel].learnerFocus}
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              {CEFR_LEVEL_DETAILS[browsingLevel].summary}
            </p>
          </div>

          <div className="flex sm:flex-col gap-3">
            <div className="flex-1 sm:flex-none rounded-[1.8rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 min-w-[96px]">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                Done
              </p>
              <p className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                {completedCount}
              </p>
            </div>
            <div className="flex-1 sm:flex-none rounded-[1.8rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 min-w-[96px]">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                Hard
              </p>
              <p className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                {difficultCount}
              </p>
            </div>
          </div>
        </section>

        {/* Topics list */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                Topics
              </p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
                Learn one thing properly
              </h2>
            </div>
            <span className="rounded-full bg-slate-950 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white dark:bg-indigo-500">
              Static first
            </span>
          </div>

          <div className="grid gap-3">
            {topics.map((topic) => {
              const progress = recordMap.get(topic.id);
              return (
                <button
                  key={topic.id}
                  onClick={() => {
                    setActiveTopic(topic);
                    setAIExplanation(null);
                  }}
                  className="rounded-[1.8rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black tracking-tight text-slate-950 dark:text-white">
                          {topic.title}
                        </h3>
                        {progress?.completed && (
                          <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                        )}
                        {progress?.difficult && (
                          <Star
                            size={16}
                            className="text-amber-500 shrink-0"
                            fill="currentColor"
                          />
                        )}
                      </div>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        {topic.summary}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-slate-100 p-3 text-slate-600 dark:bg-slate-800 dark:text-slate-300 shrink-0">
                      {progress?.completed ? <BookCheck size={18} /> : <Sparkles size={18} />}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {topic.level}
                    </span>
                    {typeof progress?.lastScore === 'number' && (
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                        Quiz {progress.lastScore}%
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Grammar topic sheet — portal-rendered, separate from motion.div transform context */}
      {activeTopic && (
        <GrammarTopicSheet
          topic={activeTopic}
          progress={recordMap.get(activeTopic.id)}
          onClose={() => setActiveTopic(null)}
          onToggleCompleted={() =>
            void saveProgress(activeTopic.id, {
              completed: !(recordMap.get(activeTopic.id)?.completed ?? false),
            })
          }
          onToggleDifficult={() =>
            void saveProgress(activeTopic.id, {
              difficult: !(recordMap.get(activeTopic.id)?.difficult ?? false),
            })
          }
          onScoreQuiz={(questionId, score) => void handleScoreQuiz(questionId, score)}
          aiEnabled={grammarFeature.enabled}
          aiReason={grammarFeature.reason}
          aiLoading={loadingAI}
          aiExplanation={aiExplanation}
          onRequestAI={() => void requestAIDeepDive()}
          onOpenAISetup={() => openSetup(grammarFeature.setupMode)}
        />
      )}
    </div>
  );
}
