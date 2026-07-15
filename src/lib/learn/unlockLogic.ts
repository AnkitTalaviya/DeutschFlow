import type {
  ChapterProgressStatus,
  LearningChapter,
  LearningChapterProgress,
} from '../../data/learn';

export interface LevelSummary {
  completed: number;
  total: number;
  pct: number;
}

export interface UnitProgress {
  status: 'locked' | 'available' | 'ready' | 'in_progress' | 'completed';
  grammarCompleted: number;
  grammarTotal: number;
  vocabReviewed: number;
  overallPct: number;
}

/**
 * Open navigation (product decision): every chapter/unit is always accessible.
 * Learners may start any topic in any order; progress is still tracked normally
 * (completion %, quiz best score, activity completion, streaks). The suggested
 * order is surfaced softly via `getNextRecommendedChapter`, not enforced.
 *
 * `chapter.unlockRequirement` data is intentionally kept so a sequential gate can
 * be reinstated later via {@link meetsUnlockRequirement}; nothing hard-locks today.
 */
export function isChapterUnlocked(
  _chapter: LearningChapter,
  _progressMap: Map<string, LearningChapterProgress>,
): boolean {
  return true;
}

/**
 * Whether a chapter's original sequential unlock requirement is met. No longer
 * gates access (see {@link isChapterUnlocked}) — retained so a future "suggested
 * path" or optional strict mode can read it without re-deriving the rule.
 */
export function meetsUnlockRequirement(
  chapter: LearningChapter,
  progressMap: Map<string, LearningChapterProgress>,
): boolean {
  const requirement = chapter.unlockRequirement;
  if (!requirement?.previousChapterId) {
    return true;
  }

  const previous = progressMap.get(requirement.previousChapterId);
  if (!previous || previous.status !== 'completed') {
    return false;
  }

  if (
    typeof requirement.minCompletionPercent === 'number' &&
    previous.completionPercent < requirement.minCompletionPercent
  ) {
    return false;
  }

  if (
    typeof requirement.minQuizScore === 'number' &&
    previous.quizBestScore < requirement.minQuizScore
  ) {
    return false;
  }

  return true;
}

export function resolveChapterStatus(
  chapter: LearningChapter,
  progress: LearningChapterProgress,
  progressMap: Map<string, LearningChapterProgress>,
): ChapterProgressStatus {
  if (!isChapterUnlocked(chapter, progressMap)) {
    return 'locked';
  }

  if (progress.status === 'locked') {
    return progress.completedActivityIds.length > 0 ? 'in_progress' : 'ready';
  }

  return progress.status;
}

export function getLevelSummary(
  chapters: LearningChapter[],
  progressMap: Map<string, LearningChapterProgress>,
): LevelSummary {
  const total = chapters.length;
  const completed = chapters.filter((chapter) => progressMap.get(chapter.id)?.status === 'completed').length;
  return {
    completed,
    total,
    pct: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}
