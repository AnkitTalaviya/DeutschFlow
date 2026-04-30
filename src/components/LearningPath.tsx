import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookCheck, CheckCircle2, GraduationCap, Loader2, Search, Sparkles, Star, Trophy, X } from 'lucide-react';

import { CEFR_LEVELS, CEFR_LEVEL_DETAILS } from '../data/cefrLevels';
import {
  areGrammarTopicsLoaded,
  GRAMMAR_TOPIC_FLAT,
  GRAMMAR_TOPICS_BY_LEVEL,
  loadGrammarTopicsForLevel,
  type GrammarTopicDefinition
} from '../data/grammarTopics';
import { useAuth } from '../hooks/useAuth';
import { useGrammarProgress } from '../hooks/useGrammarProgress';
import { cn } from '../lib/utils';
import type { AppView } from '../types';
import { GRAMMAR_TOPIC_ID_KEY } from './grammar/GrammarTopicPage';

function searchTopics(query: string): GrammarTopicDefinition[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  return GRAMMAR_TOPIC_FLAT.filter((topic) => {
    const haystack = [
      topic.title,
      topic.level,
      topic.summary,
      topic.quickTip,
      topic.whyItMatters,
      topic.explanation.split('\n\n')[0],
      ...topic.commonMistakes,
      ...topic.examples.map((e) => e.german),
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

export function LearningPath({ setView }: { setView: (view: AppView) => void }) {
  const { profile } = useAuth();
  const { recordMap } = useGrammarProgress();
  const [browsingLevel, setBrowsingLevel] = useState(profile?.level ?? 'A1');
  const [searchQuery, setSearchQuery] = useState('');
  const [grammarDataVersion, setGrammarDataVersion] = useState(0);
  const [loadingLevel, setLoadingLevel] = useState<(typeof CEFR_LEVELS)[number] | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const levelButtonRefs = useRef<
    Partial<Record<(typeof CEFR_LEVELS)[number], HTMLButtonElement | null>>
  >({});

  const topics = useMemo(
    () => GRAMMAR_TOPICS_BY_LEVEL[browsingLevel],
    [browsingLevel, grammarDataVersion],
  );
  const completedCount = topics.filter((t) => recordMap.get(t.id)?.completed).length;
  const difficultCount = topics.filter((t) => recordMap.get(t.id)?.difficult).length;
  const searchResults = useMemo(
    () => searchTopics(searchQuery),
    [grammarDataVersion, searchQuery],
  );
  const isSearching = searchQuery.trim().length > 0;
  const loadingCurrentLevel = loadingLevel === browsingLevel && topics.length === 0;

  useEffect(() => {
    levelButtonRefs.current[browsingLevel]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [browsingLevel]);

  useEffect(() => {
    let cancelled = false;

    if (areGrammarTopicsLoaded(browsingLevel)) {
      setLoadingLevel(null);
      return;
    }

    setLoadingLevel(browsingLevel);
    void loadGrammarTopicsForLevel(browsingLevel)
      .then(() => {
        if (!cancelled) {
          setGrammarDataVersion((version) => version + 1);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingLevel(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [browsingLevel]);

  useEffect(() => {
    let cancelled = false;
    const unloadedSearchLevels = CEFR_LEVELS.filter((level) => !areGrammarTopicsLoaded(level));

    if (!searchQuery.trim() || unloadedSearchLevels.length === 0) {
      return;
    }

    void Promise.all(unloadedSearchLevels.map((level) => loadGrammarTopicsForLevel(level))).then(() => {
      if (!cancelled) {
        setGrammarDataVersion((version) => version + 1);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [searchQuery]);

  if (!profile) return null;

  const handleLevelSelect = (level: (typeof CEFR_LEVELS)[number]) => {
    setBrowsingLevel(level);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleTopicOpen = (topic: GrammarTopicDefinition) => {
    sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, topic.id);
    setView('grammar-topic');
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
          Follow a CEFR-based grammar map with static lessons, examples, common mistakes, and
          dedicated quizzes. AI is optional for deeper explanation.
        </p>
      </header>

      {/* Search bar */}
      <div className="relative">
        <Search
          size={16}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
        />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search all grammar topics…"
          className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500"
        />
        {isSearching && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Search results */}
      {isSearching && (
        <section className="space-y-4">
          <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
            {searchResults.length === 0
              ? 'No results'
              : `${searchResults.length} result${searchResults.length !== 1 ? 's' : ''} for "${searchQuery.trim()}"`}
          </p>
          <div className="grid gap-3">
            {searchResults.map((topic) => {
              const progress = recordMap.get(topic.id);
              const hasQuizScore = typeof progress?.quizBestScore === 'number';
              return (
                <button
                  key={topic.id}
                  onClick={() => handleTopicOpen(topic)}
                  className="rounded-[1.8rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black tracking-tight text-slate-950 dark:text-white">
                          {topic.title}
                        </h3>
                        {progress?.completed && (
                          <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
                        )}
                        {progress?.difficult && (
                          <Star size={16} className="shrink-0 text-amber-500" fill="currentColor" />
                        )}
                      </div>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        {topic.summary}
                      </p>
                    </div>
                    <div className="shrink-0 rounded-2xl bg-slate-100 p-3 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {progress?.completedQuiz ? (
                        <Trophy size={18} className="text-indigo-500" />
                      ) : progress?.completed ? (
                        <BookCheck size={18} />
                      ) : (
                        <Sparkles size={18} />
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                      {topic.level}
                    </span>
                    {hasQuizScore && (
                      <span
                        className={cn(
                          'rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em]',
                          (progress.quizBestScore ?? 0) >= 85
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300'
                            : (progress.quizBestScore ?? 0) >= 65
                            ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300'
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300',
                        )}
                      >
                        Quiz {progress.quizBestScore}%
                      </span>
                    )}
                    {topic.quiz.length > 0 && (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {topic.quiz.length} questions
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Level selector + detail (hidden while searching) */}
      {!isSearching && (<>
      <section
        className="-mx-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scroll-px-4 px-4 pb-2 sm:-mx-6 sm:px-6"
        style={{ isolation: 'isolate' }}
      >
        <div className="flex w-max gap-3 sm:w-auto sm:flex-wrap">
          {CEFR_LEVELS.map((level) => {
            const isActive = browsingLevel === level;
            const isCurrent = profile.level === level;
            const levelTopics = GRAMMAR_TOPICS_BY_LEVEL[level];
            const levelCompleted = levelTopics.filter((t) => recordMap.get(t.id)?.completed).length;
            const pct = levelTopics.length > 0 ? Math.round((levelCompleted / levelTopics.length) * 100) : 0;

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
                    ? 'border-indigo-400 bg-indigo-50 shadow-md ring-2 ring-indigo-300/50 dark:border-indigo-500 dark:bg-indigo-950/40 dark:ring-indigo-700/50'
                    : 'border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className={cn(
                        'text-2xl font-black tracking-tight',
                        isActive
                          ? 'text-indigo-700 dark:text-indigo-300'
                          : 'text-slate-950 dark:text-white',
                      )}
                    >
                      {level}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                      {CEFR_LEVEL_DETAILS[level].label}
                    </p>
                  </div>
                  {isCurrent && (
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em]',
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-950 text-white dark:bg-indigo-500',
                      )}
                    >
                      Current
                    </span>
                  )}
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-300',
                      isActive ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-600',
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p
                  className={cn(
                    'mt-2 text-[10px] font-black uppercase tracking-[0.2em]',
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-300'
                      : 'text-slate-400 dark:text-slate-500',
                  )}
                >
                  {levelTopics.length > 0
                    ? `${levelCompleted}/${levelTopics.length} complete`
                    : !areGrammarTopicsLoaded(level)
                      ? 'Tap to load'
                      : '0/0 complete'}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Level detail + stats */}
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

          <div className="flex gap-3 sm:flex-col">
            <div className="min-w-[96px] flex-1 rounded-[1.8rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-none">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                Done
              </p>
              <p className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                {completedCount}
              </p>
            </div>
            <div className="min-w-[96px] flex-1 rounded-[1.8rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-none">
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
          </div>

          <div className="grid gap-3">
            {loadingCurrentLevel ? (
              <div className="flex items-center justify-center gap-3 rounded-[1.8rem] border border-slate-200 bg-white p-6 text-sm font-bold text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                <Loader2 size={18} className="animate-spin" />
                Loading {browsingLevel} grammar pack...
              </div>
            ) : topics.map((topic) => {
              const progress = recordMap.get(topic.id);
              const hasQuizScore = typeof progress?.quizBestScore === 'number';

              return (
                <button
                  key={topic.id}
                  onClick={() => handleTopicOpen(topic)}
                  className="rounded-[1.8rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black tracking-tight text-slate-950 dark:text-white">
                          {topic.title}
                        </h3>
                        {progress?.completed && (
                          <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
                        )}
                        {progress?.difficult && (
                          <Star
                            size={16}
                            className="shrink-0 text-amber-500"
                            fill="currentColor"
                          />
                        )}
                      </div>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        {topic.summary}
                      </p>
                    </div>
                    <div className="shrink-0 rounded-2xl bg-slate-100 p-3 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {progress?.completedQuiz ? (
                        <Trophy size={18} className="text-indigo-500" />
                      ) : progress?.completed ? (
                        <BookCheck size={18} />
                      ) : (
                        <Sparkles size={18} />
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {topic.level}
                    </span>
                    {hasQuizScore && (
                      <span
                        className={cn(
                          'rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em]',
                          (progress.quizBestScore ?? 0) >= 85
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300'
                            : (progress.quizBestScore ?? 0) >= 65
                            ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300'
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300',
                        )}
                      >
                        Quiz {progress.quizBestScore}%
                      </span>
                    )}
                    {topic.quiz.length > 0 && (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {topic.quiz.length} questions
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
      </>)}
    </div>
  );
}
