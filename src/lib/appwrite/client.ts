import { Account, Client, Databases, ExecutionMethod, Functions, ID, OAuthProvider, Permission, Query, Realtime, Role } from 'appwrite';

export const APPWRITE_ENDPOINT =
  import.meta.env.VITE_APPWRITE_ENDPOINT?.trim() || 'https://fra.cloud.appwrite.io/v1';

export const APPWRITE_PROJECT_ID =
  import.meta.env.VITE_APPWRITE_PROJECT_ID?.trim() || '69f271140029d54acf58';

export const client = new Client()
  .setProject(APPWRITE_PROJECT_ID)
  .setEndpoint(APPWRITE_ENDPOINT);

export const account = new Account(client);
export const databases = new Databases(client);
export const functions = new Functions(client);
export const realtime = new Realtime(client);

export { ExecutionMethod, ID, OAuthProvider, Permission, Query, Role };

// ── Session persistence helpers ───────────────────────────────────────────────
// Approach: exchange the OAuth2 token via our /api/session Vercel function,
// which uses an API key so Appwrite returns a real session.secret. We store
// that secret in localStorage and restore it with client.setSession() on every
// page load. This sets X-Appwrite-Session header — no cookie dependency at all,
// which is why this works on iOS Safari (ITP blocks cross-origin cookies).
//
// cookieFallback backup is kept as a graceful fallback for existing sessions
// that were created before this approach was deployed.
const SESSION_KEY = `df_session_${APPWRITE_PROJECT_ID}`;
const FALLBACK_BACKUP_KEY = `df_fb_${APPWRITE_PROJECT_ID}`;

export function persistSession(secret: string) {
  try {
    if (secret) {
      localStorage.setItem(SESSION_KEY, secret);
      client.setSession(secret);
    }
    // Also back up cookieFallback for sessions created by older code paths
    const fallback = localStorage.getItem('cookieFallback');
    if (fallback) localStorage.setItem(FALLBACK_BACKUP_KEY, fallback);
  } catch {}
}

export function restoreSession() {
  try {
    const secret = localStorage.getItem(SESSION_KEY);
    if (secret) {
      client.setSession(secret);
      return;
    }
    // Fallback: restore cookieFallback for pre-existing sessions
    const backup = localStorage.getItem(FALLBACK_BACKUP_KEY);
    if (backup && !localStorage.getItem('cookieFallback')) {
      localStorage.setItem('cookieFallback', backup);
    }
  } catch {}
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(FALLBACK_BACKUP_KEY);
    localStorage.removeItem('cookieFallback');
    client.setSession('');
  } catch {}
  // Clear all per-user sessionStorage (game intents, dismissed challenges, etc.)
  try { sessionStorage.clear(); } catch {}
}
