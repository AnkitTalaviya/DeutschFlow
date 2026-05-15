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

async function upsertSubscription(db, data) {
  const res = await db.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: 'subscriptions',
    queries: [Query.equal('userId', data.userId), Query.limit(1)],
  });

  const now = new Date().toISOString();
  const doc = {
    userId:                 data.userId,
    planId:                 data.planId,
    status:                 data.status,
    stripeCustomerId:       data.stripeCustomerId ?? '',
    stripeSubscriptionId:   data.stripeSubscriptionId ?? '',
    currentPeriodStart:     data.currentPeriodStart ?? '',
    currentPeriodEnd:       data.currentPeriodEnd ?? '',
    cancelAtPeriodEnd:      data.cancelAtPeriodEnd ?? false,
    trialEnd:               data.trialEnd ?? '',
    updatedAt:              now,
  };

  if (res.documents.length > 0) {
    await db.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: 'subscriptions',
      documentId: res.documents[0].$id,
      data: doc,
    });
  } else {
    await db.createDocument({
      databaseId: DATABASE_ID,
      collectionId: 'subscriptions',
      documentId: ID.unique(),
      data: { ...doc, createdAt: now },
    });
  }
}

function planIdFromStripe(subscription) {
  // Map Stripe price IDs → our plan IDs via env vars
  const priceId = subscription.items?.data?.[0]?.price?.id ?? '';
  if (priceId === process.env.STRIPE_PRICE_ID_PRO_ANNUAL) return 'pro_annual';
  if (priceId === process.env.STRIPE_PRICE_ID_PRO_MONTHLY) return 'pro';
  return 'pro'; // fallback
}

function statusFromStripe(stripeStatus) {
  const map = {
    active:           'active',
    trialing:         'trialing',
    past_due:         'past_due',
    canceled:         'canceled',
    unpaid:           'past_due',
    incomplete:       'inactive',
    incomplete_expired: 'inactive',
    paused:           'inactive',
  };
  return map[stripeStatus] ?? 'inactive';
}

export default async ({ req, res, log, error }) => {
  // Stripe billing is temporarily disabled.
  return res.json({ received: true });

  const stripeKey    = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const builtinKey   = req.headers['x-appwrite-key'] ?? '';

  if (!stripeKey || !webhookSecret) {
    return res.json({ error: 'Stripe not configured.' }, 503);
  }

  // Verify Stripe signature
  const sig = req.headers['stripe-signature'] ?? '';
  let event;
  try {
    const stripe = new Stripe(stripeKey);
    event = stripe.webhooks.constructEvent(req.bodyRaw ?? req.body ?? '', sig, webhookSecret);
  } catch (err) {
    error(`Webhook signature failed: ${err.message}`);
    return res.json({ error: 'Invalid signature.' }, 400);
  }

  const db = adminDb(builtinKey);
  log(`Stripe event: ${event.type}`);

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const userId = session.metadata?.appwrite_user_id;
      if (!userId) return res.json({ received: true });

      // Fetch the full subscription from Stripe
      const stripe = new Stripe(stripeKey);
      const sub = await stripe.subscriptions.retrieve(session.subscription);
      await upsertSubscription(db, {
        userId,
        planId:               planIdFromStripe(sub),
        status:               statusFromStripe(sub.status),
        stripeCustomerId:     session.customer,
        stripeSubscriptionId: sub.id,
        currentPeriodStart:   new Date(sub.current_period_start * 1000).toISOString(),
        currentPeriodEnd:     new Date(sub.current_period_end * 1000).toISOString(),
        cancelAtPeriodEnd:    sub.cancel_at_period_end,
        trialEnd:             sub.trial_end ? new Date(sub.trial_end * 1000).toISOString() : null,
      });
      log(`Subscription created for user ${userId}`);
    }

    if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.deleted') {
      const sub = event.data.object;
      // Look up Appwrite user by stripeCustomerId
      const subRes = await db.listDocuments({
        databaseId: DATABASE_ID,
        collectionId: 'subscriptions',
        queries: [Query.equal('stripeCustomerId', sub.customer), Query.limit(1)],
      });
      if (subRes.documents.length === 0) return res.json({ received: true });
      const userId = subRes.documents[0].userId;

      await upsertSubscription(db, {
        userId,
        planId:               event.type === 'customer.subscription.deleted' ? 'free' : planIdFromStripe(sub),
        status:               event.type === 'customer.subscription.deleted' ? 'canceled' : statusFromStripe(sub.status),
        stripeCustomerId:     sub.customer,
        stripeSubscriptionId: sub.id,
        currentPeriodStart:   new Date(sub.current_period_start * 1000).toISOString(),
        currentPeriodEnd:     new Date(sub.current_period_end * 1000).toISOString(),
        cancelAtPeriodEnd:    sub.cancel_at_period_end,
        trialEnd:             sub.trial_end ? new Date(sub.trial_end * 1000).toISOString() : null,
      });
      log(`Subscription ${event.type} for user ${userId}`);
    }

    if (event.type === 'invoice.payment_failed') {
      const invoice = event.data.object;
      const subRes = await db.listDocuments({
        databaseId: DATABASE_ID,
        collectionId: 'subscriptions',
        queries: [Query.equal('stripeCustomerId', invoice.customer), Query.limit(1)],
      });
      if (subRes.documents.length > 0) {
        await db.updateDocument({
          databaseId: DATABASE_ID,
          collectionId: 'subscriptions',
          documentId: subRes.documents[0].$id,
          data: { status: 'past_due', updatedAt: new Date().toISOString() },
        });
        log(`Marked past_due for customer ${invoice.customer}`);
      }
    }

    return res.json({ received: true });
  } catch (err) {
    error(`Webhook handler failed: ${err.message}`);
    return res.json({ error: 'Handler failed.' }, 500);
  }
};
