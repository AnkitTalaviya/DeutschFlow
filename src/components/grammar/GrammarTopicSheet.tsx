import { createPortal } from 'react-dom';
import { Loader2, Sparkles, Star, X } from 'lucide-react';

import { AIRestrictedNotice } from '../AIRestrictedNotice';
import { GrammarQuizCard } from './GrammarQuizCard';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { GrammarProgressRecord } from '../../hooks/useGrammarProgress';
import type { AIGrammarExplanation } from '../../lib/ai/types';

interface GrammarTopicSheetProps {
  topic: GrammarTopicDefinition;
  progress?: GrammarProgressRecord;
  onClose: () => void;
  onToggleCompleted: () => void;
  onToggleDifficult: () => void;
  onScoreQuiz: (questionId: string, score: number) => void;
  aiEnabled: boolean;
  aiReason: string;
  aiLoading: boolean;
  aiExplanation: AIGrammarExplanation | null;
  onRequestAI: () => void;
  onOpenAISetup: () => void;
}

export function GrammarTopicSheet(props: GrammarTopicSheetProps) {
  const {
    topic,
    progress,
    onClose,
    onToggleCompleted,
    onToggleDifficult,
    onScoreQuiz,
    aiEnabled,
    aiReason,
    aiLoading,
    aiExplanation,
    onRequestAI,
    onOpenAISetup,
  } = props;

  // Render via portal so `position: fixed` is relative to the viewport,
  // not to the framer-motion parent that has an active CSS transform.
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 backdrop-blur-md sm:items-center sm:p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative w-full max-w-3xl overflow-y-auto rounded-t-[2.5rem] bg-white p-6 shadow-2xl dark:bg-slate-900 sm:rounded-[2.5rem] sm:p-8"
        style={{ maxHeight: '92dvh' }}
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-2xl bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-300 z-10"
          aria-label="Close grammar topic"
        >
          <X size={18} />
        </button>

        <div className="space-y-6 pr-12">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                {topic.level}
              </span>
              {progress?.completed && (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
                  Completed
                </span>
              )}
              {progress?.difficult && (
                <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
                  Difficult
                </span>
              )}
            </div>
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                {topic.title}
              </h2>
              <p className="mt-2 text-base font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                {topic.summary}
              </p>
            </div>
            <div className="rounded-[1.6rem] bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                {topic.explanation}
              </p>
              <p className="mt-3 text-xs font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                Why it matters
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">
                {topic.whyItMatters}
              </p>
              <p className="mt-3 text-xs font-black uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">
                Quick tip
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">
                {topic.quickTip}
              </p>
            </div>
          </header>

          <section className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-[1.6rem] border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Examples
              </h3>
              {topic.examples.map((example) => (
                <div
                  key={example.german}
                  className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900"
                >
                  <p className="font-bold text-slate-950 dark:text-white">{example.german}</p>
                  <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                    {example.english}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 rounded-[1.6rem] border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Common mistakes
              </h3>
              <ul className="space-y-2">
                {topic.commonMistakes.map((mistake) => (
                  <li
                    key={mistake}
                    className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:bg-rose-950/20 dark:text-rose-300"
                  >
                    {mistake}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                  Mini quiz
                </p>
                <h3 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
                  Check your understanding
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={onToggleDifficult}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  <Star size={12} fill={progress?.difficult ? 'currentColor' : 'none'} />
                  {progress?.difficult ? 'Marked difficult' : 'Mark difficult'}
                </button>
                <button
                  onClick={onToggleCompleted}
                  className="rounded-full bg-slate-950 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white dark:bg-indigo-500"
                >
                  {progress?.completed ? 'Completed' : 'Mark complete'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {topic.quiz.map((question) => (
                <GrammarQuizCard
                  key={question.id}
                  question={question}
                  onScored={onScoreQuiz}
                />
              ))}
            </div>
          </section>

          <section className="space-y-4 rounded-[1.8rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                  AI deep dive
                </p>
                <h3 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
                  Need a simpler or deeper explanation?
                </h3>
              </div>
              <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                <Sparkles size={18} />
              </div>
            </div>

            {aiEnabled ? (
              <>
                <button
                  onClick={onRequestAI}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white disabled:bg-slate-300 dark:disabled:bg-slate-700"
                >
                  {aiLoading ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Sparkles size={14} />
                  )}
                  {aiLoading ? 'Loading explanation' : 'Ask AI to explain more'}
                </button>

                {aiExplanation && (
                  <div className="space-y-3 rounded-[1.4rem] bg-slate-50 p-4 dark:bg-slate-900">
                    <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                      {aiExplanation.explanation}
                    </p>
                    {aiExplanation.rules.length > 0 && (
                      <ul className="space-y-2">
                        {aiExplanation.rules.slice(0, 3).map((rule) => (
                          <li
                            key={rule}
                            className="text-sm font-medium text-slate-600 dark:text-slate-400"
                          >
                            - {rule}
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
                description="The static lesson and quiz work without AI. Connect a provider if you want deeper explanations on demand."
                reason={aiReason}
                ctaLabel="Connect provider"
                onCta={onOpenAISetup}
              />
            )}
          </section>
        </div>
      </div>
    </div>,
    document.body,
  );
}
