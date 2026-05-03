import { Query } from '../appwrite';
import { COLLECTIONS } from '../appwrite/ids';
import { listPublished } from './appwriteContent';

export async function searchLearningContent(query: string, level?: string) {
  const q = query.trim();
  if (!q) {
    return [];
  }

  const filters = level ? [Query.equal('level', level)] : [];
  const [grammar, phrases] = await Promise.all([
    listPublished(COLLECTIONS.grammarTopics, [...filters, Query.search('title', q), Query.limit(20)]),
    listPublished(COLLECTIONS.phrasebookItems, [...filters, Query.search('german', q), Query.limit(20)]),
  ]);

  return [
    ...grammar.map((item) => ({ type: 'grammar' as const, item })),
    ...phrases.map((item) => ({ type: 'phrasebook' as const, item })),
  ];
}
