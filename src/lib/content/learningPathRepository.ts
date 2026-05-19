import type { CEFRLevel } from '../../types';
import type { LearningChapter } from '../../data/learn/learningPathTypes';
import type { ILearningPathRepository, LearningPathQuery } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import { learningContentApi } from '../api/index';
import { LEARNING_CHAPTERS_BY_LEVEL } from '../../data/learn/index';

const STATIC_CHAPTERS = LEARNING_CHAPTERS_BY_LEVEL as Record<string, LearningChapter[]>;

function mergeChapters(
  staticChapters: LearningChapter[],
  backendChapters: LearningChapter[],
): LearningChapter[] {
  const byId = new Map<string, LearningChapter>(staticChapters.map((c) => [c.id, c]));
  for (const chapter of backendChapters) {
    byId.set(chapter.id, chapter);
  }
  return [...byId.values()].sort((a, b) => a.order - b.order);
}

class LearningPathRepository implements ILearningPathRepository {
  async getChaptersForLevel(level: CEFRLevel): Promise<LearningChapter[]> {
    return staleWhileRevalidate(`learning-chapters:${level}`, async () => {
      const staticChapters = STATIC_CHAPTERS[level] ?? [];
      try {
        const backendChapters = await learningContentApi.learn(level);
        return mergeChapters(staticChapters, backendChapters as unknown as LearningChapter[]);
      } catch {
        return staticChapters;
      }
    });
  }

  async getChapterById(id: string): Promise<LearningChapter | null> {
    const chapters = await this.getChapters({ chapterId: id });
    return chapters[0] ?? null;
  }

  async getChapters(query: LearningPathQuery = {}): Promise<LearningChapter[]> {
    if (query.chapterId) {
      return staleWhileRevalidate(`learning-chapter:${query.chapterId}`, async () => {
        // Try backend first
        try {
          const chapter = await learningContentApi.learnChapter(query.chapterId!);
          return [chapter as unknown as LearningChapter];
        } catch { /* fall through */ }
        // Search static data
        for (const chapters of Object.values(STATIC_CHAPTERS)) {
          const found = chapters.find((c) => c.id === query.chapterId);
          if (found) return [found];
        }
        return [];
      });
    }

    if (query.level) {
      return this.getChaptersForLevel(query.level);
    }

    const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const byLevel = await Promise.all(levels.map((level) => this.getChaptersForLevel(level)));
    return byLevel.flat();
  }
}

export const learningPathRepository: ILearningPathRepository = new LearningPathRepository();
