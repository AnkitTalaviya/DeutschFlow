import { useMemo } from 'react';
import { useCredits } from './useCredits';
import { useAIProvider } from './useAIProvider';

export function useEntitlements() {
  const { balance, hasCredits, loading } = useCredits();
  const { connectionStatus } = useAIProvider();

  const hasBYOKey = connectionStatus === 'connected' || connectionStatus === 'checking';
  const hasAI = hasBYOKey || hasCredits;
  const isLow = !hasBYOKey && balance > 0 && balance < 50;
  const isOut = !hasBYOKey && balance === 0;

  return useMemo(
    () => ({
      hasAI,
      hasBYOKey,
      hasCredits,
      balance,
      isLow,
      isOut,
      loading,
    }),
    [hasAI, hasBYOKey, hasCredits, balance, isLow, isOut, loading],
  );
}
