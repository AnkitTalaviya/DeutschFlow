import { Router, type Request } from 'express';
import Stripe from 'stripe';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { credits, transaction, subscription } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-02-24.acacia' });

// ── Credit packs (single source of truth) ────────────────────────────────────
const CREDIT_PACKS = [
  { id: 'starter_100',    credits: 100,  amountCents:  149, currency: 'EUR', name: 'Starter'   },
  { id: 'explorer_500',   credits: 500,  amountCents:  399, currency: 'EUR', name: 'Explorer'  },
  { id: 'dedicated_1500', credits: 1500, amountCents:  999, currency: 'EUR', name: 'Dedicated' },
  { id: 'power_4000',     credits: 4000, amountCents: 1999, currency: 'EUR', name: 'Power'     },
] as const;

type PackId = (typeof CREDIT_PACKS)[number]['id'];

function findPack(id: string) { return CREDIT_PACKS.find((p) => p.id === id); }

// ── Stripe subscription status mapper ────────────────────────────────────────

type SubStatus = 'active' | 'canceled' | 'past_due' | 'trialing' | 'inactive';

function mapStripeStatus(s: Stripe.Subscription.Status): SubStatus {
  if (s === 'active')   return 'active';
  if (s === 'trialing') return 'trialing';
  if (s === 'past_due') return 'past_due';
  if (s === 'canceled') return 'canceled';
  return 'inactive';
}

function planIdFromSubscription(sub: Stripe.Subscription): string {
  const interval = sub.items.data[0]?.plan?.interval;
  return interval === 'year' ? 'pro_annual' : 'pro';
}

// ── Subscription upsert helper ────────────────────────────────────────────────

async function upsertSubscription(sub: Stripe.Subscription, userId: string) {
  const now   = new Date();
  const planId = planIdFromSubscription(sub);
  const data = {
    planId,
    status:               mapStripeStatus(sub.status),
    stripeCustomerId:     typeof sub.customer === 'string' ? sub.customer : sub.customer.id,
    stripeSubscriptionId: sub.id,
    currentPeriodStart:   new Date(sub.current_period_start * 1000),
    currentPeriodEnd:     new Date(sub.current_period_end   * 1000),
    cancelAtPeriodEnd:    sub.cancel_at_period_end,
    trialEnd:             sub.trial_end ? new Date(sub.trial_end * 1000) : null,
    updatedAt:            now,
  };

  const [existing] = await db.select().from(subscription).where(eq(subscription.userId, userId)).limit(1);
  if (existing) {
    await db.update(subscription).set(data).where(eq(subscription.userId, userId));
  } else {
    await db.insert(subscription).values({ userId, ...data });
  }
  console.log(`[subscription] upserted userId=${userId} planId=${planId} status=${data.status}`);
}

// ── Look up userId by Stripe customer ID ─────────────────────────────────────

async function userIdByCustomer(customerId: string): Promise<string | null> {
  const [row] = await db.select({ userId: subscription.userId })
    .from(subscription)
    .where(eq(subscription.stripeCustomerId, customerId))
    .limit(1);
  return row?.userId ?? null;
}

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

// ── GET /api/billing/subscription — user's subscription status ───────────────

router.get('/subscription', requireAuth, async (req, res) => {
  try {
    const [row] = await db.select().from(subscription).where(eq(subscription.userId, req.userId)).limit(1);
    if (!row) {
      res.json({ planId: 'free', status: 'inactive', active: false });
      return;
    }
    const active = row.status === 'active' || row.status === 'trialing';
    res.json({
      planId:               row.planId,
      status:               row.status,
      active,
      stripeSubscriptionId: row.stripeSubscriptionId,
      currentPeriodEnd:     row.currentPeriodEnd,
      cancelAtPeriodEnd:    row.cancelAtPeriodEnd,
      trialEnd:             row.trialEnd,
    });
  } catch (err) {
    console.error('[GET /billing/subscription]', err);
    res.status(500).json({ error: 'Failed to load subscription.' });
  }
});

// ── Allowed origins for returnUrl (open-redirect prevention) ─────────────────

function getAllowedOrigins(): string[] {
  return [
    process.env.BASE_URL,
    ...(process.env.CORS_ORIGINS ?? '').split(','),
  ]
    .map((s) => s?.trim())
    .filter(Boolean) as string[];
}

function isAllowedReturnUrl(url: string): boolean {
  try {
    const requestedOrigin = new URL(url).origin;
    return getAllowedOrigins().some((allowed) => {
      try { return new URL(allowed).origin === requestedOrigin; }
      catch { return false; }
    });
  } catch {
    return false;
  }
}

// ── POST /api/billing/checkout — create Stripe checkout session ───────────────

const CheckoutSchema = z.object({
  packId:    z.string(),
  returnUrl: z.string().url(),
}).refine((d) => isAllowedReturnUrl(d.returnUrl), {
  message: 'returnUrl must be from an allowed origin.',
  path:    ['returnUrl'],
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
      mode:           'payment',
      currency:       pack.currency.toLowerCase(),
      customer_email: req.user.email,
      line_items: [{
        price_data: {
          currency:     pack.currency.toLowerCase(),
          unit_amount:  pack.amountCents,
          product_data: { name: `DeutschFlow — ${pack.name} (${pack.credits} credits)` },
        },
        quantity: 1,
      }],
      metadata:    { userId: req.userId, packId: pack.id, credits: String(pack.credits) },
      success_url: `${parsed.data.returnUrl}?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${parsed.data.returnUrl}?payment=cancelled`,
    });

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

// ── POST /api/billing/verify-checkout — confirm payment without webhook ──────
// Called by the frontend after Stripe redirects back with session_id.
// Idempotent: safe to call multiple times for the same session.

const VerifySchema = z.object({ sessionId: z.string() });

router.post('/verify-checkout', requireAuth, async (req, res) => {
  try {
    const parsed = VerifySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'sessionId is required.' });
      return;
    }
    const { sessionId } = parsed.data;

    // Retrieve and verify from Stripe first (outside the DB transaction to avoid
    // holding a row-lock during a network round-trip).
    const sess = await stripe.checkout.sessions.retrieve(sessionId);

    if (sess.payment_status !== 'paid' || sess.mode !== 'payment') {
      res.status(400).json({ error: 'Payment not completed.' });
      return;
    }

    const { userId, credits: creditStr } = sess.metadata ?? {};
    const creditAmount = Number(creditStr);

    if (!userId || userId !== req.userId || !creditAmount) {
      res.status(403).json({ error: 'Session mismatch or invalid credits.' });
      return;
    }

    // Atomic credit: SELECT FOR UPDATE prevents the webhook handler from crediting
    // the same session concurrently (both webhook and verify-checkout can race).
    let credited = false;
    let newBalance = 0;

    await db.transaction(async (tx) => {
      const [txnRow] = await tx.select({ status: transaction.status })
        .from(transaction)
        .where(eq(transaction.stripeSessionId, sessionId))
        .for('update')
        .limit(1);

      if (txnRow?.status === 'completed') {
        const [creditRow] = await tx.select({ balance: credits.balance })
          .from(credits)
          .where(eq(credits.userId, req.userId))
          .limit(1);
        newBalance = creditRow?.balance ?? 0;
        return;
      }

      const now = new Date();
      const [existingCredits] = await tx.select().from(credits)
        .where(eq(credits.userId, req.userId)).limit(1);

      if (existingCredits) {
        newBalance = existingCredits.balance + creditAmount;
        await tx.update(credits)
          .set({ balance: newBalance, totalPurchased: existingCredits.totalPurchased + creditAmount, updatedAt: now })
          .where(eq(credits.userId, req.userId));
      } else {
        newBalance = creditAmount;
        await tx.insert(credits).values({ userId: req.userId, balance: creditAmount, totalPurchased: creditAmount, updatedAt: now });
      }

      await tx.update(transaction)
        .set({ status: 'completed', completedAt: now })
        .where(eq(transaction.stripeSessionId, sessionId));

      credited = true;
    });

    console.log(`[verify-checkout] ${credited ? 'credited' : 'already-credited'} ${creditAmount} to user ${req.userId} session=${sessionId}`);
    res.json({ credited, balance: newBalance });
  } catch (err) {
    console.error('[POST /billing/verify-checkout]', err);
    res.status(500).json({ error: 'Failed to verify payment.' });
  }
});

// ── POST /api/billing/webhook — Stripe webhook ───────────────────────────────
// Must be mounted BEFORE express.json() so rawBody is preserved (see index.ts).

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

  try {
    switch (event.type) {

      // ── One-time credit purchase ─────────────────────────────────────────
      case 'checkout.session.completed': {
        const sess = event.data.object as Stripe.Checkout.Session;

        if (sess.mode === 'payment') {
          // Credit pack purchase
          const { userId, credits: creditStr } = sess.metadata ?? {};
          const creditAmount = Number(creditStr);
          if (!userId || !creditAmount) break;

          // SELECT FOR UPDATE prevents double-crediting when both the webhook and
          // verify-checkout fire for the same session (idempotent, race-safe).
          await db.transaction(async (tx) => {
            const [existingTxn] = await tx.select({ status: transaction.status })
              .from(transaction)
              .where(eq(transaction.stripeSessionId, sess.id))
              .for('update')
              .limit(1);

            if (existingTxn?.status === 'completed') {
              console.log(`[webhook] session ${sess.id} already completed, skipping`);
              return;
            }

            const now = new Date();
            const [existing] = await tx.select().from(credits).where(eq(credits.userId, userId)).limit(1);
            if (existing) {
              await tx.update(credits)
                .set({ balance: existing.balance + creditAmount, totalPurchased: existing.totalPurchased + creditAmount, updatedAt: now })
                .where(eq(credits.userId, userId));
            } else {
              await tx.insert(credits).values({ userId, balance: creditAmount, totalPurchased: creditAmount, updatedAt: now });
            }
            await tx.update(transaction)
              .set({ status: 'completed', completedAt: now })
              .where(eq(transaction.stripeSessionId, sess.id));
            console.log(`[webhook] credited ${creditAmount} to user ${userId}`);
          });

        } else if (sess.mode === 'subscription') {
          // Pricing-table subscription checkout — userId comes from client_reference_id
          const userId = sess.client_reference_id;
          if (!userId) { console.warn('[webhook] subscription checkout missing client_reference_id'); break; }

          const subId = typeof sess.subscription === 'string' ? sess.subscription : sess.subscription?.id;
          if (!subId) break;
          const stripeSub = await stripe.subscriptions.retrieve(subId);
          await upsertSubscription(stripeSub, userId);
        }
        break;
      }

      // ── Subscription lifecycle ───────────────────────────────────────────
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const stripeSub = event.data.object as Stripe.Subscription;
        const customerId = typeof stripeSub.customer === 'string' ? stripeSub.customer : stripeSub.customer.id;
        const userId = await userIdByCustomer(customerId);
        if (!userId) { console.warn(`[webhook] unknown customer ${customerId}`); break; }
        await upsertSubscription(stripeSub, userId);
        break;
      }

      case 'customer.subscription.deleted': {
        const stripeSub = event.data.object as Stripe.Subscription;
        const customerId = typeof stripeSub.customer === 'string' ? stripeSub.customer : stripeSub.customer.id;
        const userId = await userIdByCustomer(customerId);
        if (!userId) break;
        await db.update(subscription)
          .set({ status: 'canceled', cancelAtPeriodEnd: false, updatedAt: new Date() })
          .where(eq(subscription.userId, userId));
        console.log(`[webhook] subscription canceled for userId=${userId}`);
        break;
      }

      // ── Invoice events ───────────────────────────────────────────────────
      case 'invoice.paid': {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = typeof invoice.customer === 'string' ? invoice.customer : invoice.customer?.id;
        if (!customerId) break;
        const userId = await userIdByCustomer(customerId);
        if (!userId) break;
        // Refresh subscription from Stripe to get updated period dates
        const subId = typeof invoice.subscription === 'string' ? invoice.subscription : invoice.subscription?.id;
        if (!subId) break;
        const stripeSub = await stripe.subscriptions.retrieve(subId);
        await upsertSubscription(stripeSub, userId);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = typeof invoice.customer === 'string' ? invoice.customer : invoice.customer?.id;
        if (!customerId) break;
        const userId = await userIdByCustomer(customerId);
        if (!userId) break;
        await db.update(subscription)
          .set({ status: 'past_due', updatedAt: new Date() })
          .where(eq(subscription.userId, userId));
        console.log(`[webhook] payment failed for userId=${userId}`);
        break;
      }

      default:
        // Unhandled event type — ignore
        break;
    }
  } catch (err) {
    console.error(`[webhook] handler error for ${event.type}:`, err);
  }

  res.json({ received: true });
});

export default router;
