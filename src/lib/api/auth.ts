import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { createAuthClient } from 'better-auth/react';

export const PROD_BACKEND = 'https://sprako.app';

// Native Capacitor apps must hit the backend directly (no same-origin).
const BASE = Capacitor.isNativePlatform()
  ? PROD_BACKEND
  : (import.meta.env.VITE_BACKEND_URL ?? '').replace(/\/$/, '');

export const authClient = createAuthClient({ baseURL: BASE });

const appOrigin = typeof window !== 'undefined' ? window.location.origin : '';

export async function signUp(email: string, password: string, name: string) {
  return authClient.signUp.email({ email, password, name, callbackURL: `${appOrigin}/` });
}

export async function signIn(email: string, password: string) {
  return authClient.signIn.email({ email, password, callbackURL: `${appOrigin}/` });
}

export async function signInWithGoogle() {
  if (Capacitor.isNativePlatform()) {
    // On Android, Google blocks OAuth inside WebViews.
    // Instead: fetch the OAuth redirect URL from the backend WITHOUT navigating
    // the WebView, then open it in a Chrome Custom Tab via @capacitor/browser.
    // The callbackURL points to our mobile/callback route which creates a
    // bridge token and redirects to the sprako:// scheme to re-open the app.
    const mobileCallback = `${PROD_BACKEND}/api/auth/mobile/callback`;
    const resp = await fetch(`${PROD_BACKEND}/api/auth/sign-in/social`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider: 'google', callbackURL: mobileCallback }),
      credentials: 'include',
    });
    const body = await resp.json() as { url?: string };
    if (body.url) {
      // toolbarColor matches the app's dark background so the Custom Tab
      // blends with the app rather than looking like a standalone browser.
      await Browser.open({ url: body.url, toolbarColor: '#0B0B0F' });
    }
    return;
  }
  return authClient.signIn.social({ provider: 'google', callbackURL: `${appOrigin}/` });
}

export async function signOut() {
  return authClient.signOut();
}

export async function getSession() {
  return authClient.getSession();
}

export const useSession = authClient.useSession;
