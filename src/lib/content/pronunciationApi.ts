import { Query } from '../appwrite';
import { COLLECTIONS } from '../appwrite/ids';
import { listPublished } from './appwriteContent';
import { staleWhileRevalidate } from './contentCache';

export interface PronunciationPhrase {
  phraseId: string;
  level: string;
  chapterId?: string;
  theme?: string;
  textDe: string;
  textEn: string;
  phonetic?: string;
  focusSounds: string[];
}

function parseStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string');
  }

  if (typeof value !== 'string' || !value.trim()) {
    return [];
  }

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function normalize(raw: Record<string, unknown>): PronunciationPhrase {
  return {
    phraseId: typeof raw.phraseId === 'string' ? raw.phraseId : typeof raw.$id === 'string' ? raw.$id : '',
    level: typeof raw.level === 'string' ? raw.level : 'A1',
    chapterId: typeof raw.chapterId === 'string' ? raw.chapterId : undefined,
    theme: typeof raw.theme === 'string' ? raw.theme : undefined,
    textDe: typeof raw.textDe === 'string' ? raw.textDe : '',
    textEn: typeof raw.textEn === 'string' ? raw.textEn : '',
    phonetic: typeof raw.phonetic === 'string' ? raw.phonetic : undefined,
    focusSounds: parseStringArray(raw.focusSounds),
  };
}

export async function getPronunciationPack(chapterId: string) {
  return staleWhileRevalidate(`pronunciation:${chapterId}`, async () => {
    const docs = await listPublished(COLLECTIONS.pronunciationPhrases, [
      Query.equal('chapterId', chapterId),
      Query.limit(50),
    ]);
    return docs.map(normalize);
  });
}
