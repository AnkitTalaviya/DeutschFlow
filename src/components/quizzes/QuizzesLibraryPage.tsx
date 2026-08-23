import { useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight, Loader2, Shuffle, Trophy } from 'lucide-react';

import {
  QUIZZES,
  buildQuizRun,
  difficultyCounts,
  type QuizDefinition,
  type QuizDifficulty,
} from '../../data/quizzes';
import { DIFFICULTY_LABELS, DIFFICULTY_ORDER } from '../../data/quizzes/types';
import { useTranslation } from 'react-i18next';
import { useGrammarTopics } from '../../hooks/useGrammarTopics';
import { getBestScore, recordBestScore, type QuizRunBucket } from '../../lib/quizzes/quizStorage';
import { cn } from '../../lib/utils';
import type { AppView, CEFRLevel } from '../../types';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
import { QuizRunner } from './QuizRunner';

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const GRAMMAR_TAB_LEVEL_KEY = 'sprako:quizzes:grammarLevel';

/**
 * Every grammar topic carries its own quiz, but until now the only way to reach
 * one was to open the topic and scroll past the lesson. This tab lists them all
 * — filtered by level, grouped by the topic's own category — so the quizzes can
 * be used as a practice library in their own right.
 *
 * It does NOT re-implement the quiz. Tapping a row stores the topic id and hands
 * off to the existing grammar-quiz screen, which is the same one the lesson
 * uses, so scores and behaviour stay identical wherever you start from.
 */
function GrammarQuizList({ setView }: { setView: (view: AppView) => void }) {
  const { t } = useTranslation();
  const [level, setLevel] = useState<CEFRLevel>(() => {
    try {
      const saved = localStorage.getItem(GRAMMAR_TAB_LEVEL_KEY);
      return LEVELS.includes(saved as CEFRLevel) ? (saved as CEFRLevel) : 'B1';
    } catch {
      return 'B1';
    }
  });
  const [query, setQuery] = useState('');
  const { topics, loading } = useGrammarTopics(level);

  const pickLevel = (next: CEFRLevel) => {
    setLevel(next);
    try { localStorage.setItem(GRAMMAR_TAB_LEVEL_KEY, next); } catch { /* private mode */ }
  };

  const openQuiz = (topicId: string) => {
    try { window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, topicId); } catch { /* ignore */ }
    setView('grammar-quiz');
  };

  // Only topics that actually have questions, grouped by their own category so
  // the list reads as sections rather than 90 undifferentiated rows.
  const sections = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const withQuiz = topics.filter((t) => (t.quiz?.length ?? 0) > 0);
    const matching = needle
      ? withQuiz.filter((t) =>
          t.title.toLowerCase().includes(needle) || (t.category ?? '').toLowerCase().includes(needle))
      : withQuiz;

    const byCategory = new Map<string, typeof matching>();
    for (const topic of matching) {
      const key = topic.category || t('quizzes.otherTopics');
      if (!byCategory.has(key)) byCategory.set(key, []);
      byCategory.get(key)!.push(topic);
    }
    return [...byCategory.entries()].sort((a, b) => a[0].localeCompare(b[0], 'de'));
  }, [topics, query]);

  const totalQuizzes = sections.reduce((n, [, list]) => n + list.length, 0);
  const totalQuestions = sections.reduce(
    (n, [, list]) => n + list.reduce((m, t) => m + (t.quiz?.length ?? 0), 0), 0);

  return (
    <div className="space-y-4">
      {/* Level picker */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            onClick={() => pickLevel(lvl)}
            className={cn(
              'shrink-0 rounded-xl px-3.5 py-2 text-xs font-black tracking-wide transition-colors',
              level === lvl
                ? 'bg-df-coral text-white'
                : 'border border-df-line bg-df-s2 text-df-tx3 hover:bg-df-s3',
            )}
          >
            {lvl}
          </button>
        ))}
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('quizzes.filterPlaceholder')}
        className="w-full rounded-2xl border border-df-line bg-df-s1 px-4 py-2.5 text-sm text-df-tx placeholder:text-df-tx4 focus:border-df-coral focus:outline-none"
      />

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-10 text-sm font-medium text-df-tx4">
          <Loader2 size={15} className="animate-spin" /> {t('quizzes.loadingLevel', { level })}
        </div>
      ) : totalQuizzes === 0 ? (
        <p className="py-10 text-center text-sm font-medium text-df-tx4">
          {query ? t('quizzes.noTopicFound') : t('quizzes.noneAtLevel', { level })}
        </p>
      ) : (
        <>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-df-tx4">
            {t('quizzes.countSummary', { quizzes: totalQuizzes, questions: totalQuestions, level })}
          </p>

          {sections.map(([category, list]) => (
            <div key={category} className="space-y-2">
              <h3 className="pt-1 text-[11px] font-black uppercase tracking-[0.16em] text-df-coral">
                {category}
              </h3>
              <div className="space-y-1.5">
                {list.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => openQuiz(topic.id)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-df-line bg-df-s1 p-3.5 text-left transition-colors hover:border-df-coral active:scale-[0.99]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-df-tx">{topic.title}</p>
                      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-df-tx4">
                        {topic.quiz.length} Fragen
                      </p>
                    </div>
                    <ChevronRight size={16} className="shrink-0 text-df-tx4" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

const DIFF_CHIP: Record<QuizDifficulty, string> = {
  easy: 'text-df-mint',
  medium: 'text-df-amber',
  hard: 'text-df-rose',
};

interface ActiveRun {
  quiz: QuizDefinition;
  difficulty: QuizDifficulty | null;
  bucket: QuizRunBucket;
  label: string;
}

type QuizTab = 'sammlung' | 'grammatik';

export function QuizzesLibraryPage({ onBack, setView }: {
  onBack: () => void;
  setView: (view: AppView) => void;
}) {
  const { t } = useTranslation();
  const [activeRun, setActiveRun] = useState<ActiveRun | null>(null);
  const [runNonce, setRunNonce] = useState(0);
  const [bestsVersion, setBestsVersion] = useState(0);
  const [tab, setTab] = useState<QuizTab>('sammlung');

  const runQuestions = useMemo(
    // Include the full question set (of the chosen difficulty, or all for Mixed);
    // buildQuizRun only shuffles order/options for freshness, it no longer caps.
    () => (activeRun ? buildQuizRun(activeRun.quiz, activeRun.difficulty) : []),
    // runNonce forces a fresh re-shuffle on retry
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeRun, runNonce],
  );

  const startRun = (quiz: QuizDefinition, difficulty: QuizDifficulty | null) => {
    const bucket: QuizRunBucket = difficulty ?? 'mixed';
    setActiveRun({ quiz, difficulty, bucket, label: difficulty ? DIFFICULTY_LABELS[difficulty] : t('quizzes.mixed') });
    setRunNonce((n) => n + 1);
  };

  if (activeRun && runQuestions.length > 0) {
    return (
      <QuizRunner
        key={`${activeRun.quiz.id}:${activeRun.bucket}:${runNonce}`}
        quizTitle={activeRun.quiz.title}
        difficultyLabel={activeRun.label}
        quizId={activeRun.quiz.id}
        bucket={activeRun.bucket}
        questions={runQuestions}
        onExit={() => { setActiveRun(null); setBestsVersion((v) => v + 1); }}
        onRestart={() => setRunNonce((n) => n + 1)}
        onComplete={(score) => {
          recordBestScore(activeRun.quiz.id, activeRun.bucket, score);
          setBestsVersion((v) => v + 1);
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-df-s2 text-df-tx3 transition-colors hover:bg-df-s3"
          aria-label={t('common.back')}
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-df-tx">{t('quizzes.title')}</h1>
          <p className="text-sm font-medium text-df-tx3">
            {tab === 'sammlung' ? t('quizzes.subtitleSet') : t('quizzes.subtitleByTopic')}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 rounded-2xl border border-df-line bg-df-s1 p-1">
        {([['sammlung', t('quizzes.tabSet')], ['grammatik', t('quizzes.tabByTopic')]] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              'flex-1 rounded-xl px-3 py-2 text-xs font-black tracking-wide transition-colors',
              tab === id ? 'bg-df-coral text-white' : 'text-df-tx3 hover:bg-df-s2',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'grammatik' && <GrammarQuizList setView={setView} />}

      {/* Quiz cards */}
      <div className={cn('space-y-4', tab !== 'sammlung' && 'hidden')} key={bestsVersion}>
        {QUIZZES.map((quiz) => {
          const counts = difficultyCounts(quiz);
          const mixedBest = getBestScore(quiz.id, 'mixed');
          return (
            <div
              key={quiz.id}
              className="rounded-[1.8rem] border border-df-line p-5 shadow-sm bg-df-s1"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-df-coral/10 text-2xl">
                  {quiz.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-black tracking-tight text-df-tx">{quiz.title}</h2>
                    {quiz.levels.map((lvl) => (
                      <span key={lvl} className="rounded-full bg-df-s2 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-df-tx3">
                        {lvl}
                      </span>
                    ))}
                  </div>
                  {quiz.subtitle && (
                    <p className="mt-0.5 text-xs font-bold text-df-coral">{quiz.subtitle}</p>
                  )}
                  <p className="mt-2 text-sm font-medium leading-relaxed text-df-tx3">{quiz.description}</p>
                </div>
              </div>

              {/* Difficulty options */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {DIFFICULTY_ORDER.map((difficulty) => {
                  const best = getBestScore(quiz.id, difficulty);
                  return (
                    <button
                      key={difficulty}
                      onClick={() => startRun(quiz, difficulty)}
                      className="group flex flex-col gap-1 rounded-2xl border border-df-line bg-df-s2 p-3 text-left transition-all hover:border-df-coral hover:bg-white active:scale-[0.98] bg-df-bg/40 dark:hover:border-df-coral"
                    >
                      <span className={cn('text-sm font-black', DIFF_CHIP[difficulty])}>{DIFFICULTY_LABELS[difficulty]}</span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-df-tx4">
                        {counts[difficulty]} Fragen
                      </span>
                      {best !== null && (
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-black text-df-amber">
                          <Trophy size={11} /> {best}%
                        </span>
                      )}
                    </button>
                  );
                })}
                <button
                  onClick={() => startRun(quiz, null)}
                  className="group col-span-2 flex flex-col gap-1 rounded-2xl border border-df-coral/25 bg-df-coral/10 p-3 text-left transition-all hover:border-df-coral active:scale-[0.98] sm:col-span-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-2 text-sm font-black text-df-coral dark:text-df-coral">
                    <Shuffle size={14} /> Gemischt
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-df-coral dark:text-df-coral">
                    {quiz.questions.length} Fragen insgesamt{mixedBest !== null ? ` · Bestwert ${mixedBest}%` : ''}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {tab === 'sammlung' && (
        <p className="pb-2 text-center text-xs font-medium text-df-tx4">
          Weitere Quiz folgen bald — Verben, Fälle, Präpositionen und mehr.
        </p>
      )}
    </div>
  );
}
