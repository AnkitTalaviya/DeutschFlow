import { CapacitorHttp } from '@capacitor/core';

/**
 * True only when running inside the Capacitor Android/iOS WebView.
 * False in every browser context (dev server, desktop Chrome, etc.).
 */
export const isNativePlatform: boolean = (() => {
  try {
    return (
      typeof window !== 'undefined' &&
      Boolean((window as unknown as Record<string, unknown>)['Capacitor']) &&
      (
        (window as { Capacitor?: { isNativePlatform?: () => boolean } })
          .Capacitor?.isNativePlatform?.() ?? false
      )
    );
  } catch {
    return false;
  }
})();

/**
 * Vite dev-server proxy paths (browser-only).
 * Each maps to a route defined in vite.config.ts.
 */
export const PROXY = {
  tatoeba: '/api/tatoeba',
  openthesaurus: '/api/openthesaurus',
} as const;

/** Direct base URLs used on the native platform (CapacitorHttp bypasses CORS). */
export const DIRECT = {
  tatoeba:
    (import.meta.env.VITE_TATOEBA_BASE_URL as string | undefined) ??
    'https://tatoeba.org',
  openthesaurus:
    (import.meta.env.VITE_OPENTHESAURUS_BASE_URL as string | undefined) ??
    'https://www.openthesaurus.de',
} as const;

/** Pick the right base URL for a service based on the current runtime environment. */
export function serviceBase(service: keyof typeof PROXY): string {
  return isNativePlatform ? DIRECT[service] : PROXY[service];
}

/**
 * Platform-aware GET request.
 * - Native: CapacitorHttp (CORS bypassed at the OS level)
 * - Browser: standard fetch (routes through Vite proxy in dev)
 */
export async function httpGet(
  url: string,
  options: { headers?: Record<string, string>; readTimeout?: number; connectTimeout?: number } = {},
): Promise<{ status: number; data: unknown }> {
  if (isNativePlatform) {
    return CapacitorHttp.get({ url, ...options });
  }

  const resp = await fetch(url, { headers: options.headers });
  const data = (await resp.json()) as unknown;
  return { status: resp.status, data };
}
