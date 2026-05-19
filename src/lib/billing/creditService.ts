import { billingApi } from '../api/index.js';
import type { CreditBalance } from './creditTypes';

export async function fetchCreditBalance(_userId: string): Promise<CreditBalance | null> {
  try {
    const data = await billingApi.credits();
    return {
      id: '',
      userId: _userId,
      balance: data.balance,
      totalPurchased: data.totalPurchased,
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}
