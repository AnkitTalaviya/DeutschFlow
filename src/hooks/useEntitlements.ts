import { useMemo } from 'react';
import { useBilling } from './useBilling';
import { useAIProvider } from './useAIProvider';
import { getRequestLimit } from '../lib/billing/billingTypes';

export function useEntitlements() {
  const { isPro, effectivePlan, aiUsage, subscription } = useBilling();
  const { connectionStatus } = useAIProvider();

  const hasBYOKey = connectionStatus === 'connected' || connectionStatus === 'checking';
  const hasPaidPlan = isPro;
  const hasAI = hasBYOKey || hasPaidPlan;

  const requestLimit = getRequestLimit(effectivePlan);
  const requestCount = aiUsage?.requestCount ?? 0;
  const requestsRemaining = Math.max(0, requestLimit - requestCount);
  const usagePercent = requestLimit > 0 ? Math.min(100, (requestCount / requestLimit) * 100) : 0;
  const isAtLimit = hasPaidPlan && requestLimit > 0 && requestCount >= requestLimit;

  return useMemo(
    () => ({
      hasAI,
      hasBYOKey,
      hasPaidPlan,
      plan: effectivePlan,
      subscription,
      requestLimit,
      requestCount,
      requestsRemaining,
      usagePercent,
      isAtLimit,
    }),
    [
      hasAI,
      hasBYOKey,
      hasPaidPlan,
      effectivePlan,
      subscription,
      requestLimit,
      requestCount,
      requestsRemaining,
      usagePercent,
      isAtLimit,
    ],
  );
}
