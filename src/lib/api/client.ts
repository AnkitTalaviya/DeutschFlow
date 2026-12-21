import { clearUserScopedStorage } from '../storage/userScopedStorage';

// Empty = same-origin, which is what production uses: Express serves the built
// frontend and the API from one host. A separate origin (a preview deploy
// pointed at the shared backend) sets VITE_BACKEND_URL.
const BASE = (import.meta.env.VITE_BACKEND_URL ?? '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body?: unknown,
  ) { super(message); this.name = 'ApiError'; }
}

/**
 * Set for the lifetime of the tab once a 401 has been acted on. Several hooks
 * poll in parallel, so an expired session produces a burst of 401s — without
 * this they would each fire their own reload and fight each other.
 */
const RELOAD_GUARD_KEY = 'df:session-expired-reload';

let handlingSessionExpiry = false;

function handleSessionExpired(): void {
  if (handlingSessionExpiry) return;
  handlingSessionExpiry = true;

  let alreadyReloaded = false;
  try {
    alreadyReloaded = sessionStorage.getItem(RELOAD_GUARD_KEY) === '1';
    sessionStorage.setItem(RELOAD_GUARD_KEY, '1');
  } catch { /* storage unavailable — fall through to a single reload */ }

  // clearUserScopedStorage empties sessionStorage, so the guard is re-set after.
  clearUserScopedStorage();
  try {
    if (!alreadyReloaded) sessionStorage.setItem(RELOAD_GUARD_KEY, '1');
  } catch { /* best effort */ }

  // If a reload already happened this tab and we are still getting 401s, the
  // reload is not fixing anything — stop, and let the auth gate settle on its
  // own rather than looping the page.
  if (alreadyReloaded) return;

  window.location.reload();
}

/**
 * Sends a request and handles the failures every caller shares. Resolves to undefined
 * only when the page is about to reload, so there is nothing left to return.
 */
async function send(
  method: string,
  path: string,
  body?: unknown,
  options?: RequestInit,
): Promise<Response | undefined> {
  const isFormData = body instanceof FormData;
  const res = await fetch(`${BASE}${path}`, {
    method,
    credentials: 'include',
    headers: {
      ...(body && !isFormData ? { 'Content-Type': 'application/json' } : {}),
      ...options?.headers,
    },
    body: body
      ? isFormData ? body : JSON.stringify(body)
      : undefined,
    ...options,
  });

  if (!res.ok) {
    let message = `API error ${res.status}`;
    let errorBody: { error?: string; code?: string } | undefined;
    try {
      errorBody = await res.json() as { error?: string; code?: string };
      message = errorBody?.error ?? message;
    } catch { /* keep */ }

    // Policy updated since user last accepted — reload so the consent gate re-renders
    if (res.status === 403 && errorBody?.code === 'TOS_REQUIRED') {
      window.location.reload();
      return undefined;
    }

    // The session is gone — expired, or revoked from another device. Callers all
    // swallow their errors, so without this the app keeps rendering a signed-in
    // shell whose every write silently fails and whose XP and reviews are lost.
    // Clearing storage matters as much as the reload: the session ended without
    // anyone signing out, so this is exactly the path that would otherwise hand
    // this learner's data to whoever signs in next.
    if (res.status === 401) {
      handleSessionExpired();
      return undefined;
    }

    throw new ApiError(message, res.status, errorBody);
  }

  // A call came back fine, so the session works. Drop the guard, otherwise a
  // later expiry in this same tab would be treated as the loop it is meant to
  // stop and the app would sit there failing quietly again.
  try { sessionStorage.removeItem(RELOAD_GUARD_KEY); } catch { /* ignore */ }

  return res;
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options?: RequestInit,
): Promise<T> {
  const res = await send(method, path, body, options);
  if (!res || res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  get:    <T>(path: string)                    => request<T>('GET',    path),
  post:   <T>(path: string, body?: unknown)    => request<T>('POST',   path, body),
  put:    <T>(path: string, body?: unknown)    => request<T>('PUT',    path, body),
  patch:  <T>(path: string, body?: unknown)    => request<T>('PATCH',  path, body),
  delete: <T>(path: string)                    => request<T>('DELETE', path),
  /** For responses read piece by piece. The caller consumes `response.body`. */
  stream: (path: string, body: unknown, signal?: AbortSignal) => send('POST', path, body, { signal }),
};
