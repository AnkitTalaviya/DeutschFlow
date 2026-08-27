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

// Auth moved to better-auth; this client is now only the read path for the
// version-config document (see lib/version/versionService.ts). The
// persistSession/restoreSession/clearSession helpers that used to live here
// stashed an Appwrite session secret in localStorage under df_session_* /
// df_fb_* / cookieFallback. They had no callers left, so they are gone — and
// lib/storage/userScopedStorage.ts now clears those stale keys out of the
// browsers that still carry them from the pre-migration builds.
