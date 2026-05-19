import { userApi } from '../api/index';

export async function callDeleteAccount(): Promise<void> {
  await userApi.deleteMe();
}

export function clearLocalData(): void {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k) keys.push(k);
  }
  keys.forEach((k) => localStorage.removeItem(k));
}
