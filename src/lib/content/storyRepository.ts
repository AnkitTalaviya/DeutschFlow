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

// The bundled A1–C2 readings are the offline-safe base; the backend is an
// enhancement layered on top. Loaded lazily so the story chunk stays small.
type BundledReadings = typeof import('./bundledReadings');
let bundledPromise: Promise<BundledReadings> | null = null;
function loadBundled(): Promise<BundledReadings> {
  bundledPromise ??= import('./bundledReadings');
  return bundledPromise;
}

class StoryRepository implements IStoryRepository {
  async getReadingById(id: string): Promise<StaticReading | null> {
    return staleWhileRevalidate(`story:${id}`, async () => {
      try {
        const doc = await getPublishedById(COLLECTIONS.storyReadings, id);
        if (doc) return normalizeReading(doc);
      } catch {
        // fall through to the bundled reading
      }
      return (await loadBundled()).getBundledReading(id);
    });
  }

  async getReadingForChapter(chapterId: string): Promise<StaticReading | null> {
    return staleWhileRevalidate(`story-chapter:${chapterId}`, async () => {
      try {
        const docs = await listPublished(COLLECTIONS.storyReadings, [
          Query.equal('chapterId', chapterId),
          Query.limit(1),
        ]);
        if (docs[0]) return normalizeReading(docs[0]);
      } catch {
        // fall through to the bundled reading
      }
      return (await loadBundled()).getBundledReadingForChapter(chapterId);
    });
  }

  async getAllReadings(): Promise<StaticReading[]> {
    return staleWhileRevalidate('stories:all', async () => {
      const bundled = (await loadBundled()).getAllBundledReadings();
      let backend: StaticReading[] = [];
      try {
        backend = (await listPublished(COLLECTIONS.storyReadings)).map(normalizeReading);
      } catch {
        // offline: bundled readings are enough
      }
      // Backend entries win on id collision; bundled fills every gap.
      const byId = new Map<string, StaticReading>(bundled.map((r) => [r.id, r]));
      for (const r of backend) byId.set(r.id, r);
      return [...byId.values()];
    });
  }
}

export const storyRepository: IStoryRepository = new StoryRepository();
