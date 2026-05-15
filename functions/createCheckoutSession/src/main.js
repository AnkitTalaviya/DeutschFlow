import Stripe from 'stripe';
import { Client, Databases, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';

// Set these in the Appwrite console → function → Settings → Variables
const PRICE_IDS = {
  pro:        process.env.STRIPE_PRICE_ID_PRO_MONTHLY,
  pro_annual: process.env.STRIPE_PRICE_ID_PRO_ANNUAL,
};

function adminDb(req) {
  return new Databases(
    new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(req.headers['x-appwrite-key'] ?? ''),
  );
}

export default async ({ req, res, error }) => {
  // Stripe billing is temporarily disabled.
  return res.json({ error: 'Billing is not available at this time.' }, 503);

  try {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) return res.json({ error: 'Billing not configured on this server.' }, 503);

    const userId    = req.headers['x-appwrite-user-id']    ?? '';
    const userEmail = req.headers['x-appwrite-user-email'] ?? '';
    if (!userId) return res.json({ error: 'Authentication required.' }, 401);

    const { planId, returnUrl } = req.bodyJson ?? {};
    const priceId = PRICE_IDS[planId];
    if (!priceId) return res.json({ error: `Unknown plan: ${planId}. Set STRIPE_PRICE_ID_PRO_MONTHLY / STRIPE_PRICE_ID_PRO_ANNUAL on the function.` }, 400);

    const db = adminDb(req);
    const subRes = await db.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: 'subscriptions',
      queries: [Query.equal('userId', userId), Query.limit(1)],
    });
    const existingCustomerId = subRes.documents[0]?.stripeCustomerId ?? null;

    const stripe = new Stripe(stripeKey);
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      ...(existingCustomerId ? { customer: existingCustomerId } : { customer_email: userEmail }),
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: returnUrl,
      cancel_url: returnUrl,
      metadata: { appwrite_user_id: userId },
    });

    return res.json({ url: session.url });
  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ error: err?.message ?? 'Checkout failed.' }, 500);
  }
};
