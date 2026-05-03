import { Query } from '../appwrite';
import { COLLECTIONS } from '../appwrite/ids';
import type { CEFRLevel } from '../../types';
import type { LearningChapter } from '../../data/learn/learningPathTypes';
import type { ILearningPathRepository, LearningPathQuery } from './contentTypes';
import { staleWhileRevalidate } from './contentCache';
import { listLearningActivities, listPublished, normalizeLearningChapter } from './appwriteContent';

class LearningPathRepository implements ILearningPathRepository {
  async getChaptersForLevel(level: CEFRLevel): Promise<LearningChapter[]> {
    return staleWhileRevalidate(`learning-chapters:${level}`, async () => {
      const docs = await listPublished(COLLECTIONS.learningChapters, [
        Query.equal('level', level),
        Query.orderAsc('order'),
      ]);

      return docs.map(normalizeLearningChapter);
    });
  }

  async getChapterById(id: string): Promise<LearningChapter | null> {
    const chapters = await this.getChapters({ chapterId: id });
    return chapters[0] ?? null;
  }

  async getChapters(query: LearningPathQuery = {}): Promise<LearningChapter[]> {
    if (query.chapterId) {
      return staleWhileRevalidate(`learning-chapter:${query.chapterId}`, async () => {
        const docs = await listPublished(COLLECTIONS.learningChapters, [
          Query.equal('chapterId', query.chapterId!),
          Query.limit(1),
        ]);

        const chapter = docs[0] ? normalizeLearningChapter(docs[0]) : null;
        if (!chapter) {
          return [];
        }

        const activities = await listLearningActivities(chapter.id);
        return [{ ...chapter, activities }];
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
