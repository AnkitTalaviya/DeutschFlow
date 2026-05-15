// Stripe billing is temporarily disabled.
// BillingProvider is a no-op passthrough; all users are treated as free-tier.
// Re-enable by restoring the full implementation from git history.

import { createContext, useContext, type ReactNode } from 'react';
import { createElement } from 'react';
import type { BillingPlanId, Subscription, AIUsage } from '../lib/billing/billingTypes';

interface BillingContextValue {
  loading: boolean;
  subscription: Subscription | null;
  aiUsage: AIUsage | null;
  effectivePlan: BillingPlanId;
  isPro: boolean;
  upgrade: (planId: BillingPlanId) => Promise<void>;
  managePortal: () => Promise<void>;
  refresh: () => Promise<void>;
}

const noop = async () => {};

const FREE_TIER: BillingContextValue = {
  loading: false,
  subscription: null,
  aiUsage: null,
  effectivePlan: 'free',
  isPro: false,
  upgrade: noop,
  managePortal: noop,
  refresh: noop,
};

const BillingContext = createContext<BillingContextValue>(FREE_TIER);

export function BillingProvider({ children }: { children: ReactNode }) {
  return createElement(BillingContext.Provider, { value: FREE_TIER }, children);
}

export function useBilling() {
  return useContext(BillingContext);
}
