import { createPortal } from 'react-dom';
import { Loader2, Sparkles, Star, X } from 'lucide-react';

import { AIRestrictedNotice } from '../AIRestrictedNotice';
import { QuizHistorySummary } from './QuizHistorySummary';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { GrammarProgressRecord } from '../../hooks/useGrammarProgress';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import type { AIGrammarExplanation } from '../../lib/ai/types';

interface GrammarTopicSheetProps {
  topic: GrammarTopicDefinition;
  progress?: GrammarProgressRecord;
  onClose: () => void;
  onToggleCompleted: () => void;
  onToggleDifficult: () => void;
  onStartQuiz: () => void;
  aiEnabled: boolean;
  aiReason: string;
  aiLoading: boolean;
  aiExplanation: AIGrammarExplanation | null;
  onRequestAI: () => void;
  onAISetup: () => void;
}

export function GrammarTopicSheet(props: GrammarTopicSheetProps) {
  const {
    topic,
    progress,
    onClose,
    onToggleCompleted,
    onToggleDifficult,
    onStartQuiz,
    aiEnabled,
    aiReason,
    aiLoading,
    aiExplanation,
    onRequestAI,
    onAISetup,
  } = props;

  useBodyScrollLock(true);

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center overscroll-contain bg-[#0E2547]/70 backdrop-blur-md sm:items-center sm:p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative mx-auto w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl dark:bg-[#16315A] sm:rounded-2xl sm:p-8"
        style={{ maxHeight: '92dvh' }}
      >
        <div className="space-y-6">
          {/* Header */}
          <header className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="rounded-full bg-[rgba(14,37,71,0.08)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0E2547] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#C9A24E]">
                  {topic.level}
                </span>
                {progress?.completed && (
                  <span className="rounded-full bg-[rgba(59,122,77,0.12)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#3B7A4D] dark:bg-[rgba(59,122,77,0.20)] dark:text-[#5BAF75]">
                    Completed
                  </span>
                )}
                {progress?.completedQuiz && (
                  <span className="rounded-full bg-[rgba(14,37,71,0.08)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0E2547] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#C9A24E]">
                    Quiz passed
                  </span>
                )}
                {progress?.difficult && (
                  <span className="rounded-full bg-[rgba(201,162,78,0.15)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A8842F] dark:bg-[rgba(201,162,78,0.20)] dark:text-[#C9A24E]">
                    Difficult
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="shrink-0 rounded-full border border-[rgba(14,37,71,0.10)] w-10 h-10 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
                aria-label="Close grammar topic"
              >
                <X size={18} />
              </button>
            </div>

            <div>
              <h2 className="wrap-anywhere font-serif text-3xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
                {topic.title}
              </h2>
              <p className="wrap-anywhere mt-2 text-base font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                {topic.summary}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6EC] p-4 dark:bg-[rgba(250,246,236,0.04)]">
              <p className="wrap-anywhere text-sm font-medium leading-relaxed text-[#0E2547] dark:text-[rgba(250,246,236,0.80)]">
                {topic.explanation}
              </p>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                Why it matters
              </p>
              <p className="wrap-anywhere mt-1 text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
                {topic.whyItMatters}
              </p>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9A24E]">
                Quick tip
              </p>
              <p className="wrap-anywhere mt-1 text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
                {topic.quickTip}
              </p>
            </div>
          </header>

          {/* Examples + Common mistakes */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.03)]">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                Examples
              </h3>
              {topic.examples.map((example) => (
                <div
                  key={example.german}
                  className="rounded-xl bg-[#FAF6EC] px-4 py-3 dark:bg-[rgba(250,246,236,0.05)]"
                >
                  <p className="wrap-anywhere font-serif font-semibold text-[#0E2547] dark:text-[#FAF6EC]">{example.german}</p>
                  <p className="wrap-anywhere mt-1 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    {example.english}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.03)]">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                Common mistakes
              </h3>
              <ul className="space-y-2">
                {topic.commonMistakes.map((mistake) => (
                  <li
                    key={mistake}
                    className="wrap-anywhere rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-[#B3232A] dark:bg-[rgba(179,35,42,0.12)] dark:text-[#E05A62]"
                  >
                    {mistake}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Quiz launcher */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={onToggleDifficult}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-2 text-[10px] font-bold uppercase leading-tight tracking-[0.16em] text-[rgba(14,37,71,0.70)] dark:border-[rgba(250,246,236,0.15)] dark:bg-transparent dark:text-[rgba(250,246,236,0.70)]"
                >
                  <Star size={12} fill={progress?.difficult ? 'currentColor' : 'none'} />
                  {progress?.difficult ? 'Marked difficult' : 'Mark difficult'}
                </button>
                <button
                  onClick={onToggleCompleted}
                  className="rounded-full bg-[#0E2547] px-4 py-2 text-[10px] font-bold uppercase leading-tight tracking-[0.16em] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]"
                >
                  {progress?.completed ? 'Completed ✓' : 'Mark complete'}
                </button>
              </div>
            </div>

            <QuizHistorySummary
              progress={progress}
              questionCount={topic.quiz.length}
              onStartQuiz={onStartQuiz}
            />
          </section>

          {/* AI deep dive */}
          <section className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.03)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                  AI deep dive
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
                  Need a deeper explanation?
                </h3>
              </div>
              <div className="rounded-full border border-[rgba(201,162,78,0.30)] w-10 h-10 flex items-center justify-center text-[#C9A24E]">
                <Sparkles size={18} />
              </div>
            </div>

            {aiEnabled ? (
              <>
                <button
                  onClick={onRequestAI}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E2547] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#FAF6EC] disabled:opacity-40 dark:bg-[#C9A24E] dark:text-[#0E2547]"
                >
                  {aiLoading ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Sparkles size={14} />
                  )}
                  {aiLoading ? 'Loading…' : 'Ask AI to explain more'}
                </button>

                {aiExplanation && (
                  <div className="space-y-3 rounded-xl bg-[#FAF6EC] p-4 dark:bg-[rgba(250,246,236,0.05)]">
                    <p className="wrap-anywhere text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.80)] dark:text-[rgba(250,246,236,0.80)]">
                      {aiExplanation.explanation}
                    </p>
                    {aiExplanation.rules.length > 0 && (
                      <ul className="space-y-2">
                        {aiExplanation.rules.slice(0, 3).map((rule) => (
                          <li
                            key={rule}
                            className="wrap-anywhere border-l-2 border-[#C9A24E] pl-3 text-sm font-medium text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]"
                          >
                            {rule}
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
                reason={aiReason}
                ctaLabel="Add Gemini key"
                onCta={onAISetup}
              />
            )}
          </section>
        </div>
      </div>
    </div>,
    document.body,
  );
}
