import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Loader2,
  Lock,
  Play,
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
    <div className="mx-auto max-w-3xl space-y-4 pb-8">

      {/* Greeting header */}
      <header className="flex items-start justify-between gap-3 pt-2">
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
            <div className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-black dark:border-slate-700 dark:bg-slate-900">
              <Flame size={13} className="text-orange-500" />
              <span className="text-slate-700 dark:text-slate-200">{streak}</span>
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

      {/* Big Continue / Level-complete card */}
      {recommendedChapter ? (
        <section className="rounded-3xl border border-indigo-100 bg-indigo-50 p-5 shadow-sm dark:border-indigo-900/40 dark:bg-indigo-950/20">
          <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {continuePct > 0
              ? t('learnPath.continueChapter', { n: recommendedChapter.order })
              : t('learnPath.startChapter', { n: recommendedChapter.order })}
          </p>
          <h2 className="mt-1 text-xl font-black tracking-tight text-slate-900 dark:text-white">
            {recommendedChapter.title}
          </h2>
          <p className="mt-1 line-clamp-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            {recommendedChapter.realLifeGoal}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <ProgressBar value={continuePct} className="h-2 flex-1" />
            <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">{continuePct}%</span>
          </div>
          <button
            type="button"
            onClick={() => openChapter(recommendedChapter)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 text-sm font-black text-white transition-colors hover:bg-indigo-700"
          >
            <Play size={14} />
            {continuePct > 0 ? t('learnPath.continueLearning') : t('learnPath.startLearning')}
          </button>
          <p className="mt-2 text-center text-[11px] font-medium text-slate-400 dark:text-slate-500">
            ~{recommendedChapter.estimatedMinutes} min
          </p>
        </section>
      ) : (
        <section className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/20">
          <p className="text-[10px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
            {t('learnPath.levelComplete')}
          </p>
          <h2 className="mt-1 text-xl font-black tracking-tight text-slate-900 dark:text-white">
            {CEFR_LEVEL_DETAILS[selectedLevel]?.label}
          </h2>
          <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            {t('learnPath.levelClear')}
          </p>
        </section>
      )}

      {/* Level selector */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-sm font-black text-slate-700 dark:text-slate-200">{t('learnPath.yourLevel')}</h4>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">{t('learnPath.tapToSwitch')}</span>
        </div>
        <LevelSelector selectedLevel={selectedLevel} onSelect={setSelectedLevel} />
      </div>

      {/* Compact chapter list */}
      <div>
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <h4 className="text-sm font-black text-slate-700 dark:text-slate-200">
            {t('learnPath.allChapters', { level: selectedLevel })}
          </h4>
          <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
            {t('learnPath.doneCount', { done: levelSummary.completed, total: levelSummary.total })}
          </span>
        </div>
        {loading ? (
          <div className="flex items-center justify-center rounded-3xl border border-slate-100 bg-white py-10 text-slate-400 dark:border-slate-800 dark:bg-slate-900">
            <Loader2 size={24} className="animate-spin" />
          </div>
        ) : chaptersForLevel.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{t('learnPath.noChaptersYet')}</p>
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
                    'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
                    i > 0 && 'border-t border-slate-50 dark:border-slate-800/70',
                    isLocked ? 'cursor-not-allowed opacity-50' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40',
                    isActive && 'bg-indigo-50/60 dark:bg-indigo-950/20',
                  )}
                >
                  {/* Status circle */}
                  <span
                    className={cn(
                      'flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-black',
                      isDone
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : isActive
                        ? 'border-indigo-500 bg-indigo-500 text-white'
                        : isLocked
                        ? 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500'
                        : 'border-slate-300 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300',
                    )}
                  >
                    {isDone ? (
                      <CheckCircle2 size={12} strokeWidth={3} />
                    ) : isLocked ? (
                      <Lock size={10} />
                    ) : (
                      chapter.order
                    )}
                  </span>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        'truncate text-sm font-black',
                        isLocked ? 'text-slate-400 dark:text-slate-600' : 'text-slate-900 dark:text-white',
                      )}
                    >
                      {chapter.title}
                    </p>
                    <p className="flex items-center gap-1 text-[10px] font-medium text-slate-400 dark:text-slate-500">
                      <Clock size={9} />
                      {chapter.estimatedMinutes} min
                      {isRecommended && !isLocked && (
                        <span className="ml-1 text-indigo-500 dark:text-indigo-400">
                          · {t('learnPath.next')}
                        </span>
                      )}
                    </p>
                  </div>

                  {/* Progress pill for in-progress chapters */}
                  {isActive && (
                    <ProgressBar value={progress.completionPercent} className="h-1.5 w-12 flex-shrink-0" />
                  )}
                  {!isLocked && (
                    <ArrowRight size={14} className="flex-shrink-0 text-slate-300 dark:text-slate-600" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Weak topics strip */}
      {weakTopics.length > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-dashed border-slate-200 p-3 dark:border-slate-700">
          <AlertCircle size={14} className="mt-0.5 flex-shrink-0 text-amber-500" />
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            <span className="font-black text-slate-700 dark:text-slate-200">
              {t('learnPath.needsReview')}:{' '}
            </span>
            {weakTopics.map((wt) => wt.title).join(' · ')}
          </p>
        </div>
      )}
    </div>
  );
}
