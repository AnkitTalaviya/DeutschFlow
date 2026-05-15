export type BillingPlanId = 'free' | 'pro' | 'pro_annual';
export type BillingStatus = 'active' | 'canceled' | 'past_due' | 'trialing' | 'inactive';

export interface BillingPlan {
  id: BillingPlanId;
  name: string;
  priceMonthly: number;        // cents; 0 = free
  priceAnnual?: number;        // cents for the annual charge
  pricePerMonthAnnual?: number; // display: annual / 12
  aiRequestsPerMonth: number;  // 0 = no backend proxy (BYO key only)
  features: string[];
  aiNote?: string;
  popular?: boolean;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: BillingPlanId;
  status: BillingStatus;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  currentPeriodStart?: string;
  currentPeriodEnd?: string;
  cancelAtPeriodEnd?: boolean;
  trialEnd?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AIUsage {
  id: string;
  userId: string;
  periodStart: string;
  periodEnd: string;
  requestCount: number;
  updatedAt: string;
}

export const BILLING_PLANS: Record<BillingPlanId, BillingPlan> = {
  free: {
    id: 'free',
    name: 'Free',
    priceMonthly: 0,
    aiRequestsPerMonth: 0,
    features: [
      'Full A1–C2 learning path',
      'Grammar library (all topics)',
      'Flashcard review & SRS',
      'Listening, writing & speaking practice',
      'Progress tracking',
    ],
    aiNote: 'Add your own Gemini API key to unlock all AI features for free.',
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    priceMonthly: 799,
    priceAnnual: 6999,
    pricePerMonthAnnual: 583,
    aiRequestsPerMonth: 500,
    popular: true,
    features: [
      'Everything in Free',
      '500 AI requests per month (no key required)',
      'AI story generation',
      'Grammar explanations & quiz generation',
      'Writing & speaking AI feedback',
      'AI flashcard enrichment',
      'Dictionary AI lookup',
    ],
  },
  pro_annual: {
    id: 'pro_annual',
    name: 'Pro Annual',
    priceMonthly: 0,
    priceAnnual: 6999,
    pricePerMonthAnnual: 583,
    aiRequestsPerMonth: 500,
    features: [
      'Everything in Pro',
      'Save 27% versus monthly',
    ],
  },
};

export function isSubscriptionActive(sub: Subscription | null | undefined): boolean {
  if (!sub) return false;
  return sub.status === 'active' || sub.status === 'trialing';
}

export function getEffectivePlan(sub: Subscription | null | undefined): BillingPlanId {
  if (!sub || !isSubscriptionActive(sub)) return 'free';
  return sub.planId;
}

export function getRequestLimit(planId: BillingPlanId): number {
  return BILLING_PLANS[planId]?.aiRequestsPerMonth ?? 0;
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2).replace('.00', '')}`;
}
