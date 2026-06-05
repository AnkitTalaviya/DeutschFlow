/**
 * Auth service — wraps better-auth client calls.
 *
 * Replaces Appwrite account.* calls throughout the frontend.
 */
import { Capacitor } from '@capacitor/core';
import { createAuthClient } from 'better-auth/react';

const PROD_BACKEND = 'https://sprako.app';
const BASE = Capacitor.isNativePlatform()
  ? PROD_BACKEND
  : (import.meta.env.VITE_BACKEND_URL ?? '').replace(/\/$/, '');

export const authClient = createAuthClient({ baseURL: BASE });

// ── Typed convenience wrappers ─────────────────────────────────────────────────

const appOrigin = typeof window !== 'undefined' ? window.location.origin : '';

export async function signUp(email: string, password: string, name: string) {
  return authClient.signUp.email({ email, password, name, callbackURL: `${appOrigin}/` });
}

export async function signIn(email: string, password: string) {
  return authClient.signIn.email({ email, password, callbackURL: `${appOrigin}/` });
}

export async function signInWithGoogle() {
  return authClient.signIn.social({ provider: 'google', callbackURL: `${appOrigin}/` });
}

export async function signOut() {
  return authClient.signOut();
}

export async function getSession() {
  return authClient.getSession();
}

export const useSession = authClient.useSession;
