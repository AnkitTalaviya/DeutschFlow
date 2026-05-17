import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Loader2,
  Lock,
  Play,
  Trophy,
} from 'lucide-react';

import { CEFR_LEVEL_DETAILS } from '../../data/cefrLevels';
import type { LearningChapter } from '../../data/learn';
import { useAuth } from '../../hooks/useAuth';
import { useLearningPath } from '../../hooks/useLearningPath';
import { learningPathRepository } from '../../lib/content/learningPathRepository';
import { LEARN_RETURN_CHAPTER_KEY } from '../../lib/learn/activityIntents';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import { cn } from '../../lib/utils';
import type { AppView } from '../../types';
import { ChapterDetailPage } from './ChapterDetailPage';
import { LevelSelector } from './LevelSelector';
import { ProgressBar } from './ProgressBar';

interface LearnPathPageProps {
  setView: (view: AppView) => void;
  onShowGrammarBrowser: () => void;
}

export function LearnPathPage({ setView, onShowGrammarBrowser }: LearnPathPageProps) {
  const { t } = useTranslation();
  const { profile } = useAuth();
  const {
    selectedLevel,
    setSelectedLevel,
    chaptersForLevel,
    progressMap,
    levelSummary,
    recommendedChapter,
    weakTopics,
    loading,
    completeActivity,
    touchChapter,
  } = useLearningPath();
  const [selectedChapter, setSelectedChapter] = useState<LearningChapter | null>(null);
  const selectedProgress = selectedChapter ? progressMap.get(selectedChapter.id) : null;

  useEffect(() => {
    if (!selectedChapter) return;
    return modalRegistry.push(() => {
      setSelectedChapter(null);
      return true;
    });
  }, [selectedChapter]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const chapterId = window.sessionStorage.getItem(LEARN_RETURN_CHAPTER_KEY);
    if (!chapterId) return;
    window.sessionStorage.removeItem(LEARN_RETURN_CHAPTER_KEY);
    void learningPathRepository.getChapterById(chapterId).then((chapter) => {
      if (chapter) setSelectedChapter(chapter);
    });
  }, []);

  const openChapter = (chapter: LearningChapter) => {
    void learningPathRepository
      .getChapterById(chapter.id)
      .then((detail) => setSelectedChapter(detail ?? chapter));
  };

  if (selectedChapter && loading) {
    return (
      <div className="mx-auto flex min-h-[50dvh] max-w-3xl items-center justify-center pb-8">
        <div className="inline-flex items-center gap-3 rounded-3xl border border-slate-100 bg-white px-5 py-4 text-sm font-black text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <Loader2 size={18} className="animate-spin" />
          {t('learnPath.loadingProgress')}
        </div>
      </div>
    );
  }

  if (selectedChapter && selectedProgress) {
    return (
      <ChapterDetailPage
        chapter={selectedChapter}
        progress={selectedProgress}
        setView={setView}
        onBack={() => setSelectedChapter(null)}
        onCompleteActivity={completeActivity}
        onTouchChapter={touchChapter}
      />
    );
  }

  const name = profile?.username ?? profile?.displayName;
  const streak = profile?.streak ?? 0;
  const recommendedProgress = recommendedChapter ? progressMap.get(recommendedChapter.id) : null;
  const continuePct = recommendedProgress?.completionPercent ?? 0;

  return (
    <div className="mx-auto max-w-3xl space-y-5 pb-8">

      {/* ── Greeting header ── */}
      <header className="flex items-center justify-between gap-3 pt-2">
        <div>
          <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
            {name ? t('learnPath.greetingName', { name }) : t('learnPath.greeting')}
          </p>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            {t('learnPath.pickUpWhereLeft')}
          </h1>
        </div>
        <div className="flex flex-shrink-0 items-center gap-2">
          {streak > 0 && (
            <div className="inline-flex items-center gap-1.5 rounded-2xl border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-black dark:border-orange-900/40 dark:bg-orange-950/20">
              <Flame size={13} className="text-orange-500" />
              <span className="text-orange-700 dark:text-orange-300">{streak}</span>
            </div>
          )}
          <button
            type="button"
            onClick={onShowGrammarBrowser}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500 transition-colors hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <BookOpen size={13} />
            {t('learnPath.library')}
          </button>
        </div>
      </header>

      {/* ── Hero continue card ── */}
      {recommendedChapter ? (
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 p-6 shadow-lg shadow-indigo-200/50 dark:shadow-indigo-900/30">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-10 -left-6 h-32 w-32 rounded-full bg-violet-400/20" />
          <div className="pointer-events-none absolute bottom-6 right-16 h-14 w-14 rounded-full bg-white/5" />

          <div className="relative">
            {/* Chapter label + time */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white/90 backdrop-blur-sm">
                {continuePct > 0
                  ? t('learnPath.continueChapter', { n: recommendedChapter.order })
                  : t('learnPath.startChapter', { n: recommendedChapter.order })}
              </span>
              <span className="flex-shrink-0 text-[11px] font-medium text-white/60">
                ~{recommendedChapter.estimatedMinutes} min
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-black leading-tight tracking-tight text-white">
              {recommendedChapter.title}
            </h2>
            {recommendedChapter.subtitle && (
              <p className="mt-0.5 text-sm font-semibold text-white/70">
                {recommendedChapter.subtitle}
              </p>
            )}

            {/* Goal */}
            <p className="mt-2.5 line-clamp-2 text-sm font-medium leading-5 text-white/65">
              {recommendedChapter.realLifeGoal}
            </p>

            {/* Progress bar */}
            {continuePct > 0 && (
              <div className="mt-4 flex items-center gap-3">
                <ProgressBar
                  value={continuePct}
                  className="h-1.5 flex-1 bg-white/20"
                  barClassName="bg-white"
                />
                <span className="flex-shrink-0 text-xs font-black text-white/90">{continuePct}%</span>
              </div>
            )}

            {/* CTA button */}
            <button
              type="button"
              onClick={() => openChapter(recommendedChapter)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-sm font-black text-indigo-700 shadow-md transition-all hover:bg-white/90 active:scale-[0.98]"
            >
              <Play size={14} fill="currentColor" />
              {continuePct > 0 ? t('learnPath.continueLearning') : t('learnPath.startLearning')}
            </button>
          </div>
        </section>
      ) : (
        /* Level-complete card */
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 shadow-lg shadow-emerald-200/50 dark:shadow-emerald-900/30">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-teal-400/20" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white/90">
              <Trophy size={11} />
              {t('learnPath.levelComplete')}
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-white">
              {CEFR_LEVEL_DETAILS[selectedLevel]?.label}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-white/75">{t('learnPath.levelClear')}</p>
            <div className="mt-3 flex items-center gap-2 text-white/80">
              <CheckCircle2 size={15} />
              <span className="text-sm font-black">
                {levelSummary.completed} {t('learnPath.chaptersCompleted')}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* ── Level selector + progress stats ── */}
      <section className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 pb-3">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h4 className="text-sm font-black text-slate-700 dark:text-slate-200">
              {t('learnPath.yourLevel')}
            </h4>
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
              {t('learnPath.tapToSwitch')}
            </span>
          </div>
          <LevelSelector selectedLevel={selectedLevel} onSelect={setSelectedLevel} />
        </div>

        {/* Level progress strip */}
        <div className="flex items-center gap-4 border-t border-slate-50 px-5 py-3.5 dark:border-slate-800">
          <div className="text-center">
            <p className="text-xl font-black text-slate-900 dark:text-white">{levelSummary.pct}%</p>
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {t('learnPath.done')}
            </p>
          </div>
          <ProgressBar
            value={levelSummary.pct}
            className="h-2 flex-1"
            barClassName="bg-indigo-500"
          />
          <div className="text-center">
            <p className="text-xl font-black text-slate-900 dark:text-white">{levelSummary.completed}</p>
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {t('learnPath.ofChapters', { total: levelSummary.total })}
            </p>
          </div>
        </div>
      </section>

      {/* ── Chapter list ── */}
      <div>
        <h4 className="mb-3 text-sm font-black text-slate-700 dark:text-slate-200">
          {t('learnPath.allChapters', { level: selectedLevel })}
        </h4>

        {loading ? (
          <div className="flex items-center justify-center rounded-3xl border border-slate-100 bg-white py-12 text-slate-400 dark:border-slate-800 dark:bg-slate-900">
            <Loader2 size={24} className="animate-spin" />
          </div>
        ) : chaptersForLevel.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
              {t('learnPath.noChaptersYet')}
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            {chaptersForLevel.map((chapter, i) => {
              const progress = progressMap.get(chapter.id);
              if (!progress) return null;
              const isLocked = progress.status === 'locked';
              const isDone = progress.status === 'completed';
              const isActive = progress.status === 'in_progress';
              const isRecommended = recommendedChapter?.id === chapter.id;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => openChapter(chapter)}
                  className={cn(
                    'group flex w-full items-center gap-3.5 px-4 text-left transition-colors',
                    i > 0 && 'border-t border-slate-50 dark:border-slate-800/60',
                    isLocked
                      ? 'cursor-not-allowed py-3.5 opacity-45'
                      : 'py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/40',
                    isDone && 'bg-emerald-50/40 hover:bg-emerald-50/60 dark:bg-emerald-950/10 dark:hover:bg-emerald-950/20',
                    isActive && 'bg-indigo-50/60 hover:bg-indigo-50/80 dark:bg-indigo-950/20 dark:hover:bg-indigo-950/30',
                  )}
                >
                  {/* Status circle */}
                  <span
                    className={cn(
                      'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-black transition-transform',
                      !isLocked && 'group-hover:scale-105',
                      isDone
                        ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-200 dark:shadow-emerald-900/30'
                        : isActive
                        ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-200 dark:shadow-indigo-900/30'
                        : isLocked
                        ? 'border-2 border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500'
                        : 'border-2 border-slate-200 bg-white text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400',
                    )}
                  >
                    {isDone ? (
                      <CheckCircle2 size={14} strokeWidth={2.5} />
                    ) : isLocked ? (
                      <Lock size={11} />
                    ) : (
                      chapter.order
                    )}
                  </span>

                  {/* Title + goal */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p
                        className={cn(
                          'truncate text-sm font-black',
                          isLocked
                            ? 'text-slate-400 dark:text-slate-600'
                            : isDone
                            ? 'text-slate-600 dark:text-slate-300'
                            : 'text-slate-900 dark:text-white',
                        )}
                      >
                        {chapter.title}
                      </p>
                      {isRecommended && !isLocked && (
                        <span className="flex-shrink-0 rounded-full bg-indigo-100 px-2 py-0.5 text-[9px] font-black text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                          {t('learnPath.next')}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      {chapter.realLifeGoal}
                    </p>
                    {/* Inline progress bar for in-progress chapters */}
                    {isActive && (
                      <ProgressBar
                        value={progress.completionPercent}
                        className="mt-1.5 h-1 bg-indigo-100 dark:bg-indigo-950/50"
                        barClassName="bg-indigo-500"
                      />
                    )}
                  </div>

                  {/* Right indicator */}
                  <div className="flex flex-shrink-0 items-center gap-2">
                    {isDone && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                        {t('chapterDetail.done')}
                      </span>
                    )}
                    {isActive && (
                      <span className="text-[11px] font-black text-indigo-600 dark:text-indigo-400">
                        {progress.completionPercent}%
                      </span>
                    )}
                    {!isLocked && (
                      <ArrowRight
                        size={14}
                        className="text-slate-300 transition-transform group-hover:translate-x-0.5 dark:text-slate-600"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Weak topics card ── */}
      {weakTopics.length > 0 && (
        <section className="rounded-3xl border border-amber-100 bg-amber-50/60 p-4 dark:border-amber-900/30 dark:bg-amber-950/10">
          <div className="mb-3 flex items-center gap-2">
            <AlertCircle size={15} className="flex-shrink-0 text-amber-500" />
            <p className="text-xs font-black uppercase tracking-widest text-amber-700 dark:text-amber-400">
              {t('learnPath.needsReview')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {weakTopics.map((wt) => (
              <span
                key={wt.id}
                className="rounded-xl border border-amber-200 bg-white px-3 py-1.5 text-xs font-bold text-amber-700 dark:border-amber-900/40 dark:bg-slate-900 dark:text-amber-400"
              >
                {wt.title}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
