import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  Lock,
  CheckCircle2,
  ChevronRight,
  Play,
  BookOpen,
  Loader2,
  X,
  Sparkles,
  Languages,
} from 'lucide-react';

import { useAuth } from '../hooks/useAuth';
import { useAIProvider } from '../hooks/useAIProvider';
import { useAIClient } from '../hooks/useAIClient';
import { LEARNING_UNITS, GERMAN_LEVELS, GRAMMAR_TOPICS } from '../constants';
import { cn } from '../lib/utils';
import { AppView } from '../types';
import { AIProviderGate } from './AIProviderGate';
import type { AIGrammarExplanation } from '../lib/ai/types';

export function LearningPath({ setView }: { setView: (view: AppView) => void }) {
  const { profile } = useAuth();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { explainGrammar } = useAIClient();
  const [selectedGrammar, setSelectedGrammar] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<AIGrammarExplanation | null>(null);
  const [loadingExplanation, setLoadingExplanation] = useState(false);
  const [browsingLevel, setBrowsingLevel] = useState<string | null>(null);
  const grammarFeature = getFeatureAvailability('grammar_explanations');

  if (!profile) return null;

  const currentLevel = profile.level;
  const currentLevelIndex = GERMAN_LEVELS.indexOf(currentLevel as (typeof GERMAN_LEVELS)[number]);
  const activeLevel = browsingLevel || currentLevel;
  const activeLevelIndex = GERMAN_LEVELS.indexOf(activeLevel as (typeof GERMAN_LEVELS)[number]);

  const fetchGrammarExplanation = async (topic: string) => {
    if (!grammarFeature.enabled) {
      openSetup(grammarFeature.setupMode);
      return;
    }

    setSelectedGrammar(topic);
    setLoadingExplanation(true);
    setExplanation(null);

    try {
      const data = await explainGrammar({
        topic,
        level: activeLevel,
      });

      setExplanation(data);
    } catch (error) {
      console.error('Error fetching grammar explanation:', error);
      setExplanation({
        topic,
        explanation: formatProviderError(error),
        rules: [],
        examples: [],
        common_pitfalls: [],
      });
    } finally {
      setLoadingExplanation(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg space-y-12 p-4 pb-24 transition-colors duration-300 sm:p-6">
      <header className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <GraduationCap size={28} className="text-indigo-600 shadow-sm dark:text-indigo-400" />
            <h1 className="text-3xl font-black italic tracking-tighter text-slate-800 dark:text-white sm:text-4xl">
              Learning Path
            </h1>
          </div>
          <button
            onClick={() => setView('dashboard')}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 transition-colors hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-500"
          >
            <ChevronRight size={20} className="rotate-180" />
          </button>
        </div>
        <p className="font-medium leading-relaxed text-slate-500 dark:text-slate-400">
          Your step-by-step masterclass in German, curated around progression and practical grammar.
        </p>
      </header>

      <section className="space-y-4">
        <h3 className="px-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
          Proficiency Levels
        </h3>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-1 pb-4">
          {GERMAN_LEVELS.map((level, index) => {
            const isLocked = index > currentLevelIndex;
            const isCompleted = index < currentLevelIndex;
            const isActive = level === activeLevel;
            const isUserLevel = level === currentLevel;

            return (
              <button
                key={level}
                onClick={() => setBrowsingLevel(level)}
                className={cn(
                  'relative flex w-24 flex-shrink-0 flex-col items-center gap-3 rounded-[2rem] border-2 p-5 transition-all',
                  isActive
                    ? 'border-indigo-600 bg-indigo-600 shadow-xl shadow-indigo-100 dark:shadow-none'
                    : isCompleted
                      ? 'border-emerald-100 bg-emerald-50 text-emerald-600 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-400'
                      : 'border-slate-100 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-800',
                )}
              >
                {isUserLevel && (
                  <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white bg-amber-400 animate-pulse dark:border-slate-800" />
                )}
                <span
                  className={cn(
                    'text-xl font-black italic',
                    isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500',
                  )}
                >
                  {level}
                </span>
                <div
                  className={cn(
                    'rounded-full p-1.5',
                    isActive
                      ? 'text-white'
                      : isCompleted
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-300 dark:text-slate-700',
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={16} />
                  ) : isLocked ? (
                    <Lock size={16} />
                  ) : (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-dashed border-white" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
              Grammar Explorer
            </h3>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-black text-indigo-500 dark:bg-indigo-900/40">
              {activeLevel}
            </span>
          </div>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
            AI Optional
          </span>
        </div>

        {!grammarFeature.enabled && <AIProviderGate feature="grammar_explanations" />}

        <div className="grid grid-cols-1 gap-3">
          {(GRAMMAR_TOPICS[activeLevel] || []).map((topic, index) => (
            <motion.button
              key={topic}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                if (grammarFeature.enabled) {
                  void fetchGrammarExplanation(topic);
                } else {
                  openSetup(grammarFeature.setupMode);
                }
              }}
              className={cn(
                'flex items-center justify-between rounded-3xl border border-slate-100 bg-white p-5 text-left shadow-sm transition-all dark:border-slate-800 dark:bg-slate-900',
                grammarFeature.enabled ? 'hover:border-indigo-200 dark:hover:border-indigo-900' : 'opacity-80',
              )}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-400 dark:bg-slate-800">
                  <BookOpen size={18} />
                </div>
                <span className="font-bold tracking-tight text-slate-800 dark:text-slate-100">{topic}</span>
              </div>
              <ChevronRight size={16} className="text-slate-300" />
            </motion.button>
          ))}
        </div>
      </section>

      {activeLevelIndex <= currentLevelIndex && (
        <section className="space-y-6">
          <h3 className="px-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
            Practice Modules
          </h3>
          <div className="space-y-4">
            {(LEARNING_UNITS[activeLevel] || []).map((unit, index) => (
              <motion.div
                key={unit.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="group flex cursor-pointer items-center gap-4 rounded-[2.5rem] border border-indigo-50 bg-white p-5 shadow-sm transition-all hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50 sm:gap-6 sm:p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-slate-50 text-2xl shadow-inner transition-transform group-hover:scale-110 dark:bg-slate-800 sm:h-16 sm:w-16 sm:text-3xl">
                  {unit.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-lg font-black italic tracking-tight text-slate-800 dark:text-white sm:text-xl">
                    {unit.title}
                  </h4>
                  <p className="line-clamp-1 text-xs font-medium text-slate-400 dark:text-slate-500 sm:text-sm">
                    {unit.description}
                  </p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-50 dark:bg-slate-800">
                    <div className="h-full w-1/3 rounded-full bg-indigo-600 dark:bg-indigo-500" />
                  </div>
                </div>
                <button
                  onClick={() => setView('quiz')}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-100 transition-transform hover:rotate-12 dark:bg-indigo-500 dark:shadow-none sm:h-12 sm:w-12"
                >
                  <Play size={18} fill="currentColor" />
                </button>
              </motion.div>
            ))}

            {activeLevelIndex < currentLevelIndex && (LEARNING_UNITS[activeLevel]?.length || 0) === 0 && (
              <p className="py-10 text-center text-sm italic text-slate-400">
                No practice modules are available for this legacy level.
              </p>
            )}
          </div>
        </section>
      )}

      {activeLevelIndex > currentLevelIndex && (
        <section className="space-y-4">
          <h3 className="px-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
            Unreached Territory
          </h3>
          <div className="space-y-4 rounded-[2.5rem] border border-dashed border-slate-200 bg-slate-100 p-8 text-center dark:border-slate-800 dark:bg-slate-900/50">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-300 dark:bg-slate-800 dark:text-slate-700">
              <Lock size={28} />
            </div>
            <div>
              <h4 className="text-lg font-black uppercase tracking-widest italic text-slate-400 dark:text-slate-600">
                Advance to Unlock Units
              </h4>
              <p className="px-8 text-xs font-medium leading-relaxed text-slate-400 dark:text-slate-500">
                You can browse grammar for reference, but units stay locked until you master {currentLevel}.
              </p>
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {selectedGrammar && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/80 p-0 backdrop-blur-md sm:items-center sm:p-4">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="no-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[3rem] bg-white p-6 shadow-2xl dark:bg-slate-900 sm:max-h-[85vh] sm:rounded-[3rem] sm:p-12"
            >
              <button
                onClick={() => setSelectedGrammar(null)}
                className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-50 text-slate-400 transition-colors hover:text-rose-500 dark:bg-slate-800 sm:right-8 sm:top-8 sm:h-12 sm:w-12"
              >
                <X size={20} />
              </button>

              {loadingExplanation ? (
                <div className="flex flex-col items-center justify-center space-y-6 py-20 sm:py-24">
                  <div className="relative">
                    <Loader2 size={40} className="animate-spin text-indigo-600" />
                    <Sparkles size={16} className="absolute right-0 top-0 animate-bounce text-amber-400" />
                  </div>
                  <p className="text-center text-lg font-black text-slate-800 animate-pulse dark:text-white sm:text-xl">
                    Linguist AI is thinking...
                  </p>
                  <p className="text-center text-[10px] italic text-slate-400 sm:text-xs">
                    Analyzing lesson guidance for {selectedGrammar}
                  </p>
                </div>
              ) : explanation ? (
                <div className="space-y-8 sm:space-y-10">
                  <header className="space-y-3 pr-12 sm:space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                      <p className="text-[9px] font-black uppercase tracking-widest leading-none text-slate-400 sm:text-[10px]">
                        Level {activeLevel} Grammar
                      </p>
                    </div>
                    <h2 className="text-3xl font-black italic leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                      {explanation.topic}
                    </h2>
                    <p className="text-base font-medium leading-relaxed text-slate-500 dark:text-slate-400 sm:text-lg">
                      {explanation.explanation}
                    </p>
                  </header>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 sm:gap-8">
                    <section className="space-y-3 sm:space-y-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400 sm:text-[10px]">
                          Key Rules
                        </h4>
                      </div>
                      <ul className="space-y-2 sm:space-y-3">
                        {explanation.rules.map((rule, index) => (
                          <li
                            key={`${rule}-${index}`}
                            className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-xs leading-snug font-bold tracking-tight text-slate-700 dark:bg-slate-800/50 dark:text-slate-200 sm:rounded-2xl sm:p-4 sm:text-sm"
                          >
                            <span className="shrink-0 text-indigo-600">•</span>
                            {rule}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="space-y-3 sm:space-y-4">
                      <div className="flex items-center gap-2">
                        <XCircleIcon size={16} className="text-rose-500" />
                        <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400 sm:text-[10px]">
                          Common Pitfalls
                        </h4>
                      </div>
                      <ul className="space-y-2 sm:space-y-3">
                        {explanation.common_pitfalls.map((pitfall, index) => (
                          <li
                            key={`${pitfall}-${index}`}
                            className="flex items-start gap-3 rounded-xl bg-rose-50/50 p-3 text-xs leading-snug font-bold tracking-tight text-rose-700 dark:bg-rose-900/10 dark:text-rose-400 sm:rounded-2xl sm:p-4 sm:text-sm"
                          >
                            <span className="shrink-0 text-[10px] sm:text-xs">!</span>
                            {pitfall}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <section className="space-y-4 pt-2 sm:space-y-6 sm:pt-4">
                    <div className="flex items-center gap-2">
                      <Languages size={16} className="text-indigo-600" />
                      <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400 sm:text-[10px]">
                        Examples & Context
                      </h4>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      {explanation.examples.map((example, index) => (
                        <div
                          key={`${example.german}-${index}`}
                          className="space-y-1.5 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 dark:border-indigo-800 dark:bg-indigo-900/20 sm:rounded-[2rem] sm:p-6 sm:space-y-2"
                        >
                          <p className="text-lg font-bold italic leading-tight text-indigo-900 dark:text-white sm:text-xl">
                            "{example.german}"
                          </p>
                          <p className="text-[10px] font-bold uppercase tracking-tight text-indigo-400 sm:text-sm">
                            {example.english}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="flex flex-col items-center gap-6 pt-8 text-center">
                    <div className="h-px w-24 bg-slate-100 dark:bg-slate-800" />
                    <button
                      onClick={() => setSelectedGrammar(null)}
                      className="w-full rounded-3xl bg-slate-900 py-5 font-black text-white shadow-2xl shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95 dark:bg-indigo-600"
                    >
                      Verstanden!
                    </button>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function XCircleIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  );
}
