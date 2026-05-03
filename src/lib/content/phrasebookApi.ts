import { Query } from '../appwrite';
import { COLLECTIONS } from '../appwrite/ids';
import { listPublished } from './appwriteContent';
import { staleWhileRevalidate } from './contentCache';

export async function getPhrasebookItems(category?: string) {
  return staleWhileRevalidate(`phrasebook:${category ?? 'all'}`, async () => {
    const queries = category ? [Query.equal('category', category)] : [];
    return listPublished(COLLECTIONS.phrasebookItems, queries);
  });
}
