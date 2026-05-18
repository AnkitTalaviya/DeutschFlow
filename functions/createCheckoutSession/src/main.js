/**
 * createCreditCheckout — one-time credit purchase via Stripe or Razorpay.
 *
 * Body: { packId, provider: 'stripe' | 'razorpay', returnUrl }
 *
 * Stripe response:   { provider: 'stripe', url }
 * Razorpay response: { provider: 'razorpay', orderId, amount, currency, key, name }
 *
 * Required env vars (set in Appwrite console → function → Settings → Variables):
 *   STRIPE_SECRET_KEY
 *   RAZORPAY_KEY_ID
 *   RAZORPAY_KEY_SECRET
 */

import Stripe from 'stripe';
import { Client, Databases, ID } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';

const CREDIT_PACKS = {
  starter_100:    { credits: 100,  priceCents: 99,   name: 'Starter (100 Credits)'    },
  explorer_500:   { credits: 500,  priceCents: 399,  name: 'Explorer (500 Credits)'   },
  dedicated_1500: { credits: 1500, priceCents: 999,  name: 'Dedicated (1500 Credits)' },
  power_4000:     { credits: 4000, priceCents: 1999, name: 'Power (4000 Credits)'     },
};

function adminDb(req) {
  return new Databases(
    new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(req.headers['x-appwrite-key'] ?? ''),
  );
}

async function handleStripe(req, res, userId, userEmail, pack, packId, returnUrl) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) return res.json({ error: 'Stripe is not configured on this server.' }, 503);

  const stripe = new Stripe(stripeKey);

  const sep = returnUrl.includes('?') ? '&' : '?';
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    customer_email: userEmail || undefined,
    automatic_payment_methods: { enabled: true },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'eur',
          unit_amount: pack.priceCents,
          product_data: {
            name: pack.name,
            description: `${pack.credits} AI credits for DeutschFlow`,
          },
        },
      },
    ],
    success_url: `${returnUrl}${sep}payment=success&pack=${packId}`,
    cancel_url:  `${returnUrl}${sep}payment=cancelled`,
    metadata: {
      appwrite_user_id: userId,
      pack_id: packId,
      credits: String(pack.credits),
    },
  });

  // Store pending transaction so webhook can locate it
  const db = adminDb(req);
  await db.createDocument({
    databaseId: DATABASE_ID,
    collectionId: 'transactions',
    documentId: ID.unique(),
    data: {
      userId,
      packId,
      credits: pack.credits,
      amountCents: pack.priceCents,
      currency: 'EUR',
      stripeSessionId: session.id,
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
  });

  return res.json({ provider: 'stripe', url: session.url });
}

async function handleRazorpay(req, res, userId, pack, packId) {
  const keyId     = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return res.json({ error: 'Razorpay is not configured on this server.' }, 503);

  const auth    = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
  const receipt = `df_${userId.slice(0, 8)}_${Date.now()}`;

  // Convert EUR cents to INR paise (approximate; replace with real FX if needed)
  // Razorpay strongly prefers INR; 1 EUR ≈ 90 INR as of 2025
  const amountInr = Math.round(pack.priceCents * 0.90); // cents × 0.90 = paise (INR)

  const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify({
      amount: amountInr,
      currency: 'INR',
      receipt,
      notes: {
        appwrite_user_id: userId,
        pack_id: packId,
        credits: String(pack.credits),
      },
    }),
  });

  if (!rzpRes.ok) {
    const errText = await rzpRes.text();
    return res.json({ error: `Razorpay order creation failed: ${errText}` }, 502);
  }

  const order = await rzpRes.json();

  const db = adminDb(req);
  await db.createDocument({
    databaseId: DATABASE_ID,
    collectionId: 'transactions',
    documentId: ID.unique(),
    data: {
      userId,
      packId,
      credits: pack.credits,
      amountCents: pack.priceCents,
      currency: 'INR',
      razorpayOrderId: order.id,
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
  });

  return res.json({
    provider: 'razorpay',
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    key: keyId,
    name: pack.name,
  });
}

export default async ({ req, res, error }) => {
  try {
    const userId    = req.headers['x-appwrite-user-id']    ?? '';
    const userEmail = req.headers['x-appwrite-user-email'] ?? '';
    if (!userId) return res.json({ error: 'Authentication required.' }, 401);

    const { packId, provider = 'stripe', returnUrl } = req.bodyJson ?? {};

    const pack = CREDIT_PACKS[packId];
    if (!pack) {
      return res.json({
        error: `Unknown pack: ${packId}. Valid packs: ${Object.keys(CREDIT_PACKS).join(', ')}.`,
      }, 400);
    }

    if (!returnUrl || typeof returnUrl !== 'string') {
      return res.json({ error: 'returnUrl is required.' }, 400);
    }

    if (provider === 'razorpay') {
      return handleRazorpay(req, res, userId, pack, packId);
    }

    return handleStripe(req, res, userId, userEmail, pack, packId, returnUrl);
  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ error: err?.message ?? 'Checkout failed.' }, 500);
  }
};
