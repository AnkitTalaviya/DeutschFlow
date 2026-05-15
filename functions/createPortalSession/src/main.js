import Stripe from 'stripe';
import { Client, Databases, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';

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

    const userId = req.headers['x-appwrite-user-id'] ?? '';
    if (!userId) return res.json({ error: 'Authentication required.' }, 401);

    const { returnUrl } = req.bodyJson ?? {};

    const db = adminDb(req);
    const subRes = await db.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: 'subscriptions',
      queries: [Query.equal('userId', userId), Query.limit(1)],
    });
    const customerId = subRes.documents[0]?.stripeCustomerId ?? null;
    if (!customerId) return res.json({ error: 'No billing account found. Please upgrade first.' }, 404);

    const stripe = new Stripe(stripeKey);
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });

    return res.json({ url: session.url });
  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ error: err?.message ?? 'Portal session failed.' }, 500);
  }
};
