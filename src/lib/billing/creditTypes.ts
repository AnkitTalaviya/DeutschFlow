export interface CreditPack {
  id: string;
  name: string;
  credits: number;
  priceCents: number;
  popular?: boolean;
  persona: string;
  monthlyEquivalent: string;
}

export interface CreditBalance {
  id: string;
  userId: string;
  balance: number;
  totalPurchased: number;
  updatedAt: string;
}

export interface CreditTransaction {
  id: string;
  userId: string;
  packId: string;
  credits: number;
  amountCents: number;
  currency: string;
  stripeSessionId?: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}

/**
 * Credits deducted per AI feature call. The server is authoritative — this copy
 * exists so the UI can show a price before the call. Keep it in step with
 * CREDIT_COSTS in backend/src/lib/ai-gateway.ts.
 */
export const CREDIT_COSTS = {
  storyGeneration: 15,
  grammarExplanation: 5,
  grammarQuiz: 5,
  writingFeedback: 5,
  pronunciationFeedback: 5,
  flashcardGeneration: 10,
  dictionaryLookup: 3,
  vocabularyGeneration: 10,
  conversationStart: 15,
  conversation_turn: 0,   // turns are pre-paid at session start
  scenarioGeneration: 0,  // folded into the /start fee
  tutorMessage: 3,        // per question, however many steps the tutor takes
  default: 5,
} as const;

export type CreditFeature = keyof typeof CREDIT_COSTS;

/** Free credits granted on first-ever AI proxy use (if user has zero balance). */
export const FREE_STARTER_CREDITS = 50;

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: 'starter_100',
    name: 'Starter',
    credits: 100,
    priceCents: 149,
    persona: 'Just for Fun',
    monthlyEquivalent:
      'Casual learners who open the app a few times a week. Depending on what you use, this covers around ~6 AI stories or ~20 grammar explanations — actual usage may vary.',
  },
  {
    id: 'explorer_500',
    name: 'Explorer',
    credits: 500,
    priceCents: 399,
    popular: true,
    persona: 'Part-Time Learner',
    monthlyEquivalent:
      'Learners who study a few times a week. Could cover a full month of mixed AI use — stories, writing feedback, and grammar — but actual spend depends entirely on which features you use.',
  },
  {
    id: 'dedicated_1500',
    name: 'Dedicated',
    credits: 1500,
    priceCents: 999,
    persona: 'Dedicated Learner',
    monthlyEquivalent:
      'Daily learners who use AI heavily. Enough for consistent daily practice across all features — though heavier AI story use drains faster than vocabulary lookups.',
  },
  {
    id: 'power_4000',
    name: 'Power',
    credits: 4000,
    priceCents: 1999,
    persona: 'Language Obsessed',
    monthlyEquivalent:
      'Maximum value for intensive learners. Stock up and stop thinking about credits — at this level even the heaviest daily use lasts months.',
  },
];

export function formatCredits(n: number): string {
  return n.toLocaleString();
}

export function formatPrice(cents: number): string {
  if (cents === 0) return 'Free';
  return `€${(cents / 100).toFixed(2).replace('.00', '')}`;
}

export function pricePerCredit(pack: CreditPack): string {
  const cpp = pack.priceCents / pack.credits;  // euros per 100 credits
  return `€${cpp.toFixed(2)} / 100 credits`;
}
