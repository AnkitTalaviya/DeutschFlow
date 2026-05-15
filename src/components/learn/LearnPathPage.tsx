import { useEffect, useMemo, useState } from 'react';
import { BookOpen, GraduationCap, Loader2 } from 'lucide-react';

import { CEFR_LEVEL_DETAILS } from '../../data/cefrLevels';
import type { LearningChapter } from '../../data/learn';
import { useLearningPath } from '../../hooks/useLearningPath';
import { learningPathRepository } from '../../lib/content/learningPathRepository';
import { LEARN_RETURN_CHAPTER_KEY } from '../../lib/learn/activityIntents';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import type { AppView } from '../../types';
import { ChapterDetailPage } from './ChapterDetailPage';
import { LevelSelector } from './LevelSelector';
import { ProgressBar } from './ProgressBar';
import { RecommendedNext } from './RecommendedNext';
import { UnitList } from './UnitList';
import { WeakTopicsPanel } from './WeakTopicsPanel';

interface LearnPathPageProps {
  setView: (view: AppView) => void;
  onShowGrammarBrowser: () => void;
}

export function LearnPathPage({ setView, onShowGrammarBrowser }: LearnPathPageProps) {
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
  const levelDetail = CEFR_LEVEL_DETAILS[selectedLevel];

  useEffect(() => {
    if (!selectedChapter) return;
    return modalRegistry.push(() => {
      setSelectedChapter(null);
      return true;
    });
  }, [selectedChapter]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const chapterId = window.sessionStorage.getItem(LEARN_RETURN_CHAPTER_KEY);
    if (!chapterId) {
      return;
    }

    window.sessionStorage.removeItem(LEARN_RETURN_CHAPTER_KEY);
    void learningPathRepository.getChapterById(chapterId).then((chapter) => {
      if (chapter) {
        setSelectedChapter(chapter);
      }
    });
  }, []);

  const courseTitle = useMemo(() => {
    if (selectedLevel === 'A1' || selectedLevel === 'A2' || selectedLevel === 'B1') {
      return `${selectedLevel} Course`;
    }
    return `${selectedLevel} Roadmap`;
  }, [selectedLevel]);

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
          Loading lesson progress...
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

  return (
    <div className="mx-auto max-w-3xl space-y-5 pb-8">
      <header className="flex items-center justify-between gap-3 pt-2">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-950">
            <GraduationCap size={20} />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Learning Path
            </h1>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500">
              Chapter-based German course, A1 to C2
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onShowGrammarBrowser}
          className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500 transition-colors hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <BookOpen size={13} />
          Library
        </button>
      </header>

      <LevelSelector selectedLevel={selectedLevel} onSelect={setSelectedLevel} />

      <section className="rounded-[1.75rem] border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
              {selectedLevel} · {levelDetail.label}
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              {courseTitle}
            </h2>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">
              {selectedLevel === 'A1'
                ? 'A complete beginner path with grammar, flashcards, pronunciation, reading, listening, writing, and quiz practice.'
                : selectedLevel === 'A2'
                ? 'Continue from A1 with daily routines, past tense, modal verbs, comparison, and real-life German communication.'
                : selectedLevel === 'B1'
                ? 'Move beyond basics — narrate stories, give opinions, handle formal situations, and master passive and Konjunktiv II.'
                : 'This level is staged without broken links while the full course content is being expanded.'}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-right dark:bg-slate-800">
            <p className="text-2xl font-black text-slate-900 dark:text-white">{levelSummary.pct}%</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {levelSummary.completed}/{levelSummary.total}
            </p>
          </div>
        </div>
        <ProgressBar value={levelSummary.pct} className="mt-4" />
      </section>

      <RecommendedNext chapter={recommendedChapter} onOpen={openChapter} />

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
              Chapters
            </p>
            <p className="mt-1 text-sm font-bold text-slate-600 dark:text-slate-300">
              Start a chapter, then load only the activity you want.
            </p>
          </div>
        </div>
        {loading ? (
          <div className="flex items-center justify-center rounded-3xl border border-slate-100 bg-white py-12 text-slate-400 dark:border-slate-800 dark:bg-slate-900">
            <Loader2 size={24} className="animate-spin" />
          </div>
        ) : (
          <UnitList
            chapters={chaptersForLevel}
            progressMap={progressMap}
            recommendedChapterId={recommendedChapter?.id}
            onSelect={openChapter}
          />
        )}
      </section>

      <WeakTopicsPanel topics={weakTopics} />
    </div>
  );
}
