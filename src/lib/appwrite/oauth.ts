import { Capacitor } from '@capacitor/core';

import { APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID } from './client';

const DEFAULT_MOBILE_OAUTH_CALLBACK_URL = `appwrite-callback-${APPWRITE_PROJECT_ID}://oauth`;

const MOBILE_OAUTH_CALLBACK_URL =
  import.meta.env.VITE_MOBILE_OAUTH_CALLBACK_URL?.trim() || DEFAULT_MOBILE_OAUTH_CALLBACK_URL;

function trimTrailingSlash(url: string) {
  return url.replace(/\/+$/, '');
}

export function getMobileOAuthCallbackUrl() {
  return trimTrailingSlash(MOBILE_OAUTH_CALLBACK_URL);
}

export function buildMobileOAuth2TokenUrl(provider: string) {
  const callbackUrl = getMobileOAuthCallbackUrl();
  const url = new URL(`${trimTrailingSlash(APPWRITE_ENDPOINT)}/account/tokens/oauth2/${encodeURIComponent(provider)}`);

  url.searchParams.set('project', APPWRITE_PROJECT_ID);
  url.searchParams.set('success', callbackUrl);
  url.searchParams.set('failure', callbackUrl);

  return url.toString();
}

export function getOAuthRedirectUrl() {
  if (Capacitor.isNativePlatform()) {
    return getMobileOAuthCallbackUrl();
  }

  const configuredWebUrl = import.meta.env.VITE_WEB_APP_URL?.trim();
  if (configuredWebUrl && import.meta.env.PROD) {
    return trimTrailingSlash(configuredWebUrl);
  }

  return window.location.origin;
}

function readSearchParams(url: URL) {
  const params = new URLSearchParams(url.search);
  const hash = url.hash.startsWith('#') ? url.hash.slice(1) : url.hash;
  const hashQuery = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : hash;
  const hashParams = new URLSearchParams(hashQuery);

  hashParams.forEach((value, key) => {
    if (!params.has(key)) params.set(key, value);
  });

  return params;
}

export type OAuthCallbackResult =
  | { status: 'success'; userId: string; secret: string }
  | { status: 'failure'; message: string };

export function readMobileOAuthCallback(urlString: string): OAuthCallbackResult | null {
  try {
    const url = new URL(urlString);
    const expected = new URL(getMobileOAuthCallbackUrl());

    if (url.protocol !== expected.protocol) return null;

    const params = readSearchParams(url);
    const userId = params.get('userId');
    const secret = params.get('secret');
    const message =
      params.get('error_description') ||
      params.get('error') ||
      params.get('message') ||
      'Google sign-in was cancelled or did not return a session token.';

    if (userId && secret) {
      return { status: 'success', userId, secret };
    }

    return { status: 'failure', message };
  } catch {
    return null;
  }
}
