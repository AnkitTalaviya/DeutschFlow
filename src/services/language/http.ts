/**
 * Browser HTTP helpers for the third-party language services.
 *
 * Tatoeba and OpenThesaurus do not send permissive CORS headers, so the browser
 * never talks to them directly. Every request goes through a same-origin path
 * that is proxied server-side — the Vite dev server in development, the Express
 * backend in production. `serviceBase()` is what keeps those two spellings in
 * one place.
 */

/**
 * Same-origin proxy paths. Each maps to a route defined in vite.config.ts
 * (dev) and backend/src/index.ts (production).
 */
export const PROXY = {
  tatoeba: '/api/tatoeba',
  openthesaurus: '/api/openthesaurus',
} as const;

/** Upstream origins, kept for reference and for the server-side proxy config. */
export const DIRECT = {
  tatoeba:
    (import.meta.env.VITE_TATOEBA_BASE_URL as string | undefined) ??
    'https://tatoeba.org',
  openthesaurus:
    (import.meta.env.VITE_OPENTHESAURUS_BASE_URL as string | undefined) ??
    'https://www.openthesaurus.de',
} as const;

/** Base URL a service should be called on. Always the same-origin proxy. */
export function serviceBase(service: keyof typeof PROXY): string {
  return PROXY[service];
}

export interface HttpResponse {
  status: number;
  data: unknown;
}

/**
 * GET a JSON resource, returning the status alongside the parsed body.
 *
 * `timeout` aborts the request rather than letting a hung upstream stall a
 * dictionary lookup forever; the rejection is a DOMException named
 * `AbortError`, which the providers translate into ProviderTimeoutError.
 * A non-JSON body resolves with `data: null` so callers can branch on status
 * alone instead of catching a parse error.
 */
export async function httpGet(
  url: string,
  options: { headers?: Record<string, string>; timeout?: number } = {},
): Promise<HttpResponse> {
  const controller = new AbortController();
  const timer =
    options.timeout != null
      ? setTimeout(() => controller.abort(), options.timeout)
      : undefined;

  try {
    const resp = await fetch(url, {
      headers: options.headers,
      signal: controller.signal,
    });
    const data = await resp.json().catch(() => null);
    return { status: resp.status, data };
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
