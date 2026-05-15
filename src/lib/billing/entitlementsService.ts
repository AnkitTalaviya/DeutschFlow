import { databases, DATABASE_ID, COLLECTIONS, Query } from '../appwrite';
import type { Subscription, AIUsage } from './billingTypes';

export async function fetchSubscription(userId: string): Promise<Subscription | null> {
  try {
    const res = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.subscriptions,
      queries: [Query.equal('userId', userId), Query.limit(1)],
    });

    if (res.documents.length === 0) return null;
    const doc = res.documents[0];

    return {
      id: doc.$id,
      userId: doc.userId as string,
      planId: doc.planId as Subscription['planId'],
      status: doc.status as Subscription['status'],
      stripeCustomerId: doc.stripeCustomerId as string | undefined,
      stripeSubscriptionId: doc.stripeSubscriptionId as string | undefined,
      currentPeriodStart: doc.currentPeriodStart as string | undefined,
      currentPeriodEnd: doc.currentPeriodEnd as string | undefined,
      cancelAtPeriodEnd: doc.cancelAtPeriodEnd as boolean | undefined,
      trialEnd: doc.trialEnd as string | undefined,
      createdAt: (doc.createdAt ?? doc.$createdAt) as string,
      updatedAt: (doc.updatedAt ?? doc.$updatedAt) as string,
    };
  } catch {
    return null;
  }
}

export async function fetchAIUsage(userId: string): Promise<AIUsage | null> {
  try {
    const now = new Date();
    const periodStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

    const res = await databases.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.aiUsage,
      queries: [
        Query.equal('userId', userId),
        Query.greaterThanEqual('periodStart', periodStart),
        Query.orderDesc('periodStart'),
        Query.limit(1),
      ],
    });

    if (res.documents.length === 0) return null;
    const doc = res.documents[0];

    return {
      id: doc.$id,
      userId: doc.userId as string,
      periodStart: doc.periodStart as string,
      periodEnd: doc.periodEnd as string,
      requestCount: doc.requestCount as number,
      updatedAt: (doc.updatedAt ?? doc.$updatedAt) as string,
    };
  } catch {
    return null;
  }
}
