import { databases, DATABASE_ID, COLLECTIONS, Query } from '../appwrite';
import type { CreditBalance } from './creditTypes';

export async function fetchCreditBalance(userId: string): Promise<CreditBalance | null> {
  try {
    const res = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.credits,
      queries: [Query.equal('userId', userId), Query.limit(1)],
    });

    if (res.documents.length === 0) return null;
    const doc = res.documents[0];

    return {
      id: doc.$id,
      userId: doc.userId as string,
      balance: (doc.balance as number) ?? 0,
      totalPurchased: (doc.totalPurchased as number) ?? 0,
      updatedAt: (doc.updatedAt ?? doc.$updatedAt) as string,
    };
  } catch {
    return null;
  }
}
