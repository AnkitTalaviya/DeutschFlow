import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();

  // Render via portal so `position: fixed` is relative to the viewport,
  // not to the framer-motion parent that has an active CSS transform.
  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center overscroll-contain bg-df-bg/70 backdrop-blur-md sm:items-center sm:p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative mx-auto w-full max-w-3xl overflow-y-auto rounded-t-[2.5rem] p-5 shadow-2xl bg-df-s1 sm:rounded-[2.5rem] sm:p-8"
        style={{ maxHeight: '92dvh' }}
      >
        <div className="space-y-6">
          {/* Header */}
          <header className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="rounded-full bg-df-coral/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-df-coral dark:text-df-coral">
                  {topic.level}
                </span>
                {progress?.completed && (
                  <span className="rounded-full bg-df-mint/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-df-mint dark:text-df-mint">
                    {t('grammarTopic.completed')}
                  </span>
                )}
                {progress?.completedQuiz && (
                  <span className="rounded-full bg-df-coral/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-df-coral dark:text-df-coral">
                    {t('grammarTopic.quizPassed')}
                  </span>
                )}
                {progress?.difficult && (
                  <span className="rounded-full bg-df-amber/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-df-amber dark:text-df-amber">
                    {t('grammarTopic.difficult')}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="shrink-0 rounded-2xl bg-df-s2 p-3 text-df-tx3 text-df-tx2"
                aria-label="Close grammar topic"
              >
                <X size={18} />
              </button>
            </div>

            <div>
              <h2 className="wrap-anywhere text-3xl font-black tracking-normal text-df-tx">
                {topic.title}
              </h2>
              <p className="wrap-anywhere mt-2 text-base font-medium leading-relaxed text-df-tx3">
                {topic.summary}
              </p>
            </div>

            <div className="rounded-[1.6rem] bg-df-s2 p-4 bg-df-bg">
              <p className="wrap-anywhere text-sm font-medium leading-relaxed text-df-tx2">
                {topic.explanation}
              </p>
              <p className="mt-3 text-xs font-black uppercase tracking-[0.22em] text-df-tx4">
                {t('grammarTopic.whyItMatters')}
              </p>
              <p className="wrap-anywhere mt-1 text-sm font-medium leading-relaxed text-df-tx3">
                {topic.whyItMatters}
              </p>
              <p className="mt-3 text-xs font-black uppercase tracking-[0.22em] text-df-coral">
                {t('grammarTopic.quickTip')}
              </p>
              <p className="wrap-anywhere mt-1 text-sm font-medium leading-relaxed text-df-tx3">
                {topic.quickTip}
              </p>
            </div>
          </header>

          {/* Examples + Common mistakes */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-[1.6rem] border border-df-line p-4 bg-df-bg">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-df-tx4">
                {t('grammarTopic.examples')}
              </h3>
              {topic.examples.map((example) => (
                <div
                  key={example.german}
                  className="rounded-2xl bg-df-s2 px-4 py-3 bg-df-s1"
                >
                  <p className="wrap-anywhere font-bold text-df-tx">{example.german}</p>
                  <p className="wrap-anywhere mt-1 text-sm font-medium text-df-tx3">
                    {example.english}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 rounded-[1.6rem] border border-df-line p-4 bg-df-bg">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-df-tx4">
                {t('grammarTopic.commonMistakes')}
              </h3>
              <ul className="space-y-2">
                {topic.commonMistakes.map((mistake) => (
                  <li
                    key={mistake}
                    className="wrap-anywhere rounded-2xl bg-df-rose/10 px-4 py-3 text-sm font-medium text-df-rose dark:text-df-rose"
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
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-df-line px-4 py-2 text-center text-[10px] font-black uppercase leading-tight tracking-[0.16em] text-df-tx2 bg-df-bg"
                >
                  <Star size={12} fill={progress?.difficult ? 'currentColor' : 'none'} />
                  {progress?.difficult ? t('grammarTopic.markedDifficult') : t('grammarTopic.markDifficult')}
                </button>
                <button
                  onClick={onToggleCompleted}
                  className="rounded-full bg-df-bg px-4 py-2 text-center text-[10px] font-black uppercase leading-tight tracking-[0.16em] text-white bg-df-coral/10"
                >
                  {progress?.completed ? t('grammarTopic.completedCheck') : t('grammarTopic.markComplete')}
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
          <section className="space-y-4 rounded-[1.8rem] border border-df-line p-5 bg-df-bg">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-df-tx4">
                  {t('grammarTopic.aiDeepDive')}
                </p>
                <h3 className="mt-1 text-xl font-black tracking-tight text-df-tx">
                  {t('grammarTopic.deeperExplanation')}
                </h3>
              </div>
              <div className="rounded-2xl bg-df-coral/10 p-3 text-df-coral dark:text-df-coral">
                <Sparkles size={18} />
              </div>
            </div>

            {aiEnabled ? (
              <>
                <button
                  onClick={onRequestAI}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-df-coral px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white disabled:bg-df-s3"
                >
                  {aiLoading ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Sparkles size={14} />
                  )}
                  {aiLoading ? t('common.loading') : t('grammarTopic.askAI')}
                </button>

                {aiExplanation && (
                  <div className="space-y-3 rounded-[1.4rem] bg-df-s2 p-4 bg-df-s1">
                    <p className="wrap-anywhere text-sm font-medium leading-relaxed text-df-tx2">
                      {aiExplanation.explanation}
                    </p>
                    {aiExplanation.rules.length > 0 && (
                      <ul className="space-y-2">
                        {aiExplanation.rules.slice(0, 3).map((rule) => (
                          <li
                            key={rule}
                            className="wrap-anywhere text-sm font-medium text-df-tx3"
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
                reason={aiReason}
                ctaLabel={t('grammarTopic.addGeminiKey')}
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
