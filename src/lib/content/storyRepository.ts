import { Query } from '../appwrite';
import { COLLECTIONS } from '../appwrite/ids';
import { getPublishedById, listPublished } from './appwriteContent';
import { staleWhileRevalidate } from './contentCache';

export interface StaticReading {
  id: string;
  level: string;
  chapterId?: string;
  title: string;
  content: string;
  translation: string;
}

export interface IStoryRepository {
  getReadingById(id: string): Promise<StaticReading | null>;
  getReadingForChapter(chapterId: string): Promise<StaticReading | null>;
  getAllReadings(): Promise<StaticReading[]>;
}

function normalizeReading(raw: Record<string, unknown>): StaticReading {
  return {
    id: typeof raw.storyId === 'string' ? raw.storyId : typeof raw.$id === 'string' ? raw.$id : '',
    level: typeof raw.level === 'string' ? raw.level : 'A1',
    chapterId: typeof raw.chapterId === 'string' ? raw.chapterId : undefined,
    title: typeof raw.title === 'string' ? raw.title : '',
    content: typeof raw.contentDe === 'string' ? raw.contentDe : '',
    translation: typeof raw.contentEn === 'string' ? raw.contentEn : '',
  };
}

class StoryRepository implements IStoryRepository {
  async getReadingById(id: string): Promise<StaticReading | null> {
    return staleWhileRevalidate(`story:${id}`, async () => {
      const doc = await getPublishedById(COLLECTIONS.storyReadings, id);
      return doc ? normalizeReading(doc) : null;
    });
  }

  async getReadingForChapter(chapterId: string): Promise<StaticReading | null> {
    return staleWhileRevalidate(`story-chapter:${chapterId}`, async () => {
      const docs = await listPublished(COLLECTIONS.storyReadings, [
        Query.equal('chapterId', chapterId),
        Query.limit(1),
      ]);
      return docs[0] ? normalizeReading(docs[0]) : null;
    });
  }

  async getAllReadings(): Promise<StaticReading[]> {
    return staleWhileRevalidate('stories:all', async () => {
      const docs = await listPublished(COLLECTIONS.storyReadings);
      return docs.map(normalizeReading);
    });
  }
}

export const storyRepository: IStoryRepository = new StoryRepository();
