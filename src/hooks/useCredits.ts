import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  createElement,
  type ReactNode,
} from 'react';
import { useAuth } from './useAuth';
import { fetchCreditBalance } from '../lib/billing/creditService';
import { createCreditCheckout } from '../lib/billing/billingService';
import { onCreditsSpent } from '../lib/billing/creditEvents';
import type { CreditBalance } from '../lib/billing/creditTypes';

interface CreditsContextValue {
  loading: boolean;
  creditBalance: CreditBalance | null;
  balance: number;
  hasCredits: boolean;
  buyCredits: (packId: string, provider: 'stripe' | 'razorpay') => Promise<void>;
  openRazorpay: (
    orderId: string,
    amount: number,
    currency: string,
    key: string,
    packName: string,
    onSuccess: () => void,
    onFailure: () => void,
  ) => void;
  refresh: () => Promise<void>;
}

const CreditsContext = createContext<CreditsContextValue>({
  loading: false,
  creditBalance: null,
  balance: 0,
  hasCredits: false,
  buyCredits: async () => {},
  openRazorpay: () => {},
  refresh: async () => {},
});

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CreditsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.uid ?? null;
  const [loading, setLoading] = useState(true);
  const [creditBalance, setCreditBalance] = useState<CreditBalance | null>(null);

  const load = useCallback(async () => {
    if (!userId) {
      setCreditBalance(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const bal = await fetchCreditBalance(userId);
    setCreditBalance(bal);
    setLoading(false);
  }, [userId]);

  useEffect(() => { void load(); }, [load]);

  // Refetch after any billed AI call, so the balance shown in the top bar
  // actually moves when credits are spent. Without this it is a number that
  // only changes on reload, which is worse than not showing it.
  useEffect(() => onCreditsSpent(() => { void load(); }), [load]);

  const openRazorpay = useCallback(
    (
      orderId: string,
      amount: number,
      currency: string,
      key: string,
      packName: string,
      onSuccess: () => void,
      onFailure: () => void,
    ) => {
      void loadRazorpayScript().then((loaded) => {
        if (!loaded) {
          onFailure();
          return;
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const rzp = new (window as any).Razorpay({
          key,
          amount,
          currency,
          order_id: orderId,
          name: 'Sprako',
          description: packName + ' — AI Credits',
          image: '/icon-192.png',
          theme: { color: '#4f46e5' },
          handler: () => {
            onSuccess();
          },
          modal: {
            ondismiss: onFailure,
          },
        });
        rzp.open();
      });
    },
    [],
  );

  const buyCredits = useCallback(
    async (packId: string, provider: 'stripe' | 'razorpay') => {
      const returnUrl = window.location.href;
      const result = await createCreditCheckout(packId, provider, returnUrl);
      if (result.provider === 'stripe') {
        window.location.href = result.url;
      }
      // For razorpay, caller uses openRazorpay after getting orderId etc.
    },
    [],
  );

  const value = useMemo<CreditsContextValue>(
    () => ({
      loading,
      creditBalance,
      balance: creditBalance?.balance ?? 0,
      hasCredits: (creditBalance?.balance ?? 0) > 0,
      buyCredits,
      openRazorpay,
      refresh: load,
    }),
    [loading, creditBalance, buyCredits, openRazorpay, load],
  );

  return createElement(CreditsContext.Provider, { value }, children);
}

export function useCredits() {
  return useContext(CreditsContext);
}
