import { Router, type Request } from 'express';
import Stripe from 'stripe';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { credits, transaction } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-02-24.acacia' });

// ── Credit packs (single source of truth) ────────────────────────────────────
const CREDIT_PACKS = [
  { id: 'starter_100', credits: 100,  amountCents:  99, currency: 'EUR', name: 'Starter Pack' },
  { id: 'explorer_500', credits: 500, amountCents: 299, currency: 'EUR', name: 'Explorer Pack' },
  { id: 'fluent_1500', credits: 1500, amountCents: 699, currency: 'EUR', name: 'Fluent Pack' },
  { id: 'master_4000', credits: 4000, amountCents:1499, currency: 'EUR', name: 'Master Pack' },
] as const;

type PackId = (typeof CREDIT_PACKS)[number]['id'];

function findPack(id: string) { return CREDIT_PACKS.find((p) => p.id === id); }

// ── GET /api/billing/packs — list available credit packs ─────────────────────

router.get('/packs', requireAuth, (_req, res) => {
  res.json(CREDIT_PACKS);
});

// ── GET /api/billing/credits — user's credit balance ─────────────────────────

router.get('/credits', requireAuth, async (req, res) => {
  try {
    const [doc] = await db.select().from(credits).where(eq(credits.userId, req.userId)).limit(1);
    res.json({ balance: doc?.balance ?? 0, totalPurchased: doc?.totalPurchased ?? 0 });
  } catch (err) {
    console.error('[GET /billing/credits]', err);
    res.status(500).json({ error: 'Failed to load credit balance.' });
  }
});

// ── POST /api/billing/checkout — create Stripe checkout session ───────────────

const CheckoutSchema = z.object({
  packId:    z.string(),
  returnUrl: z.string().url(),
});

router.post('/checkout', requireAuth, async (req, res) => {
  try {
    const parsed = CheckoutSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const pack = findPack(parsed.data.packId);
    if (!pack) {
      res.status(400).json({ error: 'Invalid pack ID.' });
      return;
    }

    const session = await stripe.checkout.sessions.create({
      mode:          'payment',
      currency:      pack.currency.toLowerCase(),
      line_items: [{
        price_data: {
          currency:     pack.currency.toLowerCase(),
          unit_amount:  pack.amountCents,
          product_data: { name: `DeutschFlow — ${pack.name} (${pack.credits} credits)` },
        },
        quantity: 1,
      }],
      metadata: { userId: req.userId, packId: pack.id, credits: String(pack.credits) },
      success_url: `${parsed.data.returnUrl}?payment=success`,
      cancel_url:  `${parsed.data.returnUrl}?payment=cancelled`,
    });

    // Store pending transaction
    await db.insert(transaction).values({
      userId:          req.userId,
      packId:          pack.id,
      creditAmount:    pack.credits,
      amountCents:     pack.amountCents,
      currency:        pack.currency,
      provider:        'stripe',
      stripeSessionId: session.id,
      status:          'pending',
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error('[POST /billing/checkout]', err);
    res.status(500).json({ error: 'Failed to create checkout session.' });
  }
});

// ── POST /api/billing/webhook — Stripe webhook ───────────────────────────────
// Must be mounted BEFORE express.json() so rawBody is preserved.

router.post('/webhook', async (req: Request & { rawBody?: Buffer }, res) => {
  const sig    = req.headers['stripe-signature'] as string;
  const secret = process.env.STRIPE_WEBHOOK_SECRET!;
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.rawBody ?? req.body, sig, secret);
  } catch (err) {
    console.error('[webhook] signature verification failed:', (err as Error).message);
    res.status(400).send(`Webhook Error: ${(err as Error).message}`);
    return;
  }

  if (event.type === 'checkout.session.completed') {
    const session  = event.data.object as Stripe.Checkout.Session;
    const { userId, packId, credits: creditStr } = session.metadata ?? {};
    const creditAmount = Number(creditStr);

    if (!userId || !creditAmount) {
      res.json({ received: true }); return;
    }

    try {
      const [existing] = await db.select().from(credits).where(eq(credits.userId, userId)).limit(1);
      const now = new Date();

      if (existing) {
        await db.update(credits)
          .set({ balance: existing.balance + creditAmount, totalPurchased: existing.totalPurchased + creditAmount, updatedAt: now })
          .where(eq(credits.userId, userId));
      } else {
        await db.insert(credits).values({ userId, balance: creditAmount, totalPurchased: creditAmount, updatedAt: now });
      }

      // Mark transaction completed
      await db.update(transaction)
        .set({ status: 'completed', completedAt: now })
        .where(eq(transaction.stripeSessionId, session.id));

      console.log(`[webhook] credited ${creditAmount} to user ${userId}`);
    } catch (err) {
      console.error('[webhook] credit update failed:', err);
    }
  }

  res.json({ received: true });
});

export default router;
