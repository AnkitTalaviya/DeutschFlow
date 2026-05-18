/**
 * stripeWebhook — handles Stripe one-time payment completion and credits the user.
 *
 * Handles:
 *   checkout.session.completed → add credits to user's balance, mark transaction completed
 *
 * Required env vars:
 *   STRIPE_SECRET_KEY
 *   STRIPE_WEBHOOK_SECRET
 */

import Stripe from 'stripe';
import { Client, Databases, ID, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';

function adminDb(builtinKey) {
  return new Databases(
    new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(builtinKey),
  );
}

async function creditUser(db, userId, credits) {
  const res = await db.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: 'credits',
    queries: [Query.equal('userId', userId), Query.limit(1)],
  });

  const now = new Date().toISOString();

  if (res.documents.length > 0) {
    const doc = res.documents[0];
    const newBalance = (doc.balance ?? 0) + credits;
    const newTotal   = (doc.totalPurchased ?? 0) + credits;
    await db.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: 'credits',
      documentId: doc.$id,
      data: { balance: newBalance, totalPurchased: newTotal, updatedAt: now },
    });
    return newBalance;
  } else {
    await db.createDocument({
      databaseId: DATABASE_ID,
      collectionId: 'credits',
      documentId: ID.unique(),
      data: {
        userId,
        balance: credits,
        totalPurchased: credits,
        updatedAt: now,
      },
    });
    return credits;
  }
}

async function markTransactionCompleted(db, stripeSessionId) {
  const res = await db.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: 'transactions',
    queries: [Query.equal('stripeSessionId', stripeSessionId), Query.limit(1)],
  });
  if (res.documents.length > 0) {
    await db.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: 'transactions',
      documentId: res.documents[0].$id,
      data: { status: 'completed' },
    });
  }
}

export default async ({ req, res, log, error }) => {
  const stripeKey     = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const builtinKey    = req.headers['x-appwrite-key'] ?? '';

  if (!stripeKey || !webhookSecret) {
    return res.json({ error: 'Stripe not configured.' }, 503);
  }

  // Verify Stripe signature
  const sig = req.headers['stripe-signature'] ?? '';
  let event;
  try {
    const stripe = new Stripe(stripeKey);
    event = stripe.webhooks.constructEvent(
      req.bodyRaw ?? req.body ?? '',
      sig,
      webhookSecret,
    );
  } catch (err) {
    error(`Webhook signature failed: ${err.message}`);
    return res.json({ error: 'Invalid signature.' }, 400);
  }

  const db = adminDb(builtinKey);
  log(`Stripe event: ${event.type}`);

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;

      // Only handle one-time payments (not subscriptions)
      if (session.mode !== 'payment') return res.json({ received: true });

      const userId  = session.metadata?.appwrite_user_id;
      const credits = parseInt(session.metadata?.credits ?? '0', 10);

      if (!userId || !credits) {
        error(`Missing metadata on session ${session.id}`);
        return res.json({ received: true });
      }

      const newBalance = await creditUser(db, userId, credits);
      await markTransactionCompleted(db, session.id);
      log(`Credited ${credits} to user ${userId}. New balance: ${newBalance}`);
    }

    return res.json({ received: true });
  } catch (err) {
    error(`Webhook handler failed: ${err.message}`);
    return res.json({ error: 'Handler failed.' }, 500);
  }
};
