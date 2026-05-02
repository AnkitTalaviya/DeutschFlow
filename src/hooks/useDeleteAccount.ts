import { useState, useCallback } from 'react';

import { useAuth } from './useAuth';
import { callDeleteAccount, clearLocalData } from '../lib/account/accountDeletionService';

export function useDeleteAccount() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteAccount = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      await callDeleteAccount();
      clearLocalData();
      await signOut();
    } catch (err) {
      setLoading(false);
      setError(err instanceof Error ? err.message : 'Deletion failed. Please try again.');
    }
  }, [user, signOut]);

  return { deleteAccount, loading, error };
}
