import { userApi } from '../api/index';
import { clearUserScopedStorage } from '../storage/userScopedStorage';

export async function callDeleteAccount(): Promise<void> {
  await userApi.deleteMe();
}

/**
 * Wipes everything this browser holds, including the device-level preferences
 * that a normal sign-out keeps. Deleting an account should leave no trace of it
 * behind, so nothing is on the keep list here.
 */
export function clearLocalData(): void {
  clearUserScopedStorage([]);
}
