import { createAuthClient } from 'better-auth/react';

/**
 * Backend origin. Empty string means same-origin, which is what production
 * uses — Express serves the built frontend and the API from one host. A
 * separate origin (a preview deploy pointed at the shared backend) sets
 * VITE_BACKEND_URL.
 */
const BASE = (import.meta.env.VITE_BACKEND_URL ?? '').replace(/\/$/, '');

export const authClient = createAuthClient({ baseURL: BASE });

const appOrigin = typeof window !== 'undefined' ? window.location.origin : '';

// Google is the only sign-in method. Email/password helpers used to live here
// unused; they are gone along with the backend surface they called, so nothing
// can re-open it by accident. See backend/src/auth.ts for why.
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
