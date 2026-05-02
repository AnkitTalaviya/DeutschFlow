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
