/**
 * Backend API client — replaces direct Appwrite SDK calls.
 *
 * All requests go through this client which:
 *  - Attaches credentials (cookies) automatically
 *  - Throws ApiError on non-2xx responses
 *  - Reads the backend URL from VITE_BACKEND_URL
 */

// Empty string = same origin (production). Localhost = local dev via VITE_BACKEND_URL.
const BASE = (import.meta.env.VITE_BACKEND_URL ?? '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body?: unknown,
  ) { super(message); this.name = 'ApiError'; }
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options?: RequestInit,
): Promise<T> {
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
      return undefined as T;
    }

    throw new ApiError(message, res.status, errorBody);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  get:    <T>(path: string)                    => request<T>('GET',    path),
  post:   <T>(path: string, body?: unknown)    => request<T>('POST',   path, body),
  put:    <T>(path: string, body?: unknown)    => request<T>('PUT',    path, body),
  patch:  <T>(path: string, body?: unknown)    => request<T>('PATCH',  path, body),
  delete: <T>(path: string)                    => request<T>('DELETE', path),
};
