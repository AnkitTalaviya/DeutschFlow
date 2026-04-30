import { Account, Client, Databases, ID, OAuthProvider, Permission, Query, Realtime, Role } from 'appwrite';

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT as string;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID as string;

if (!endpoint || !projectId) {
  console.error('Appwrite: VITE_APPWRITE_ENDPOINT or VITE_APPWRITE_PROJECT_ID is missing in .env');
}

export const client = new Client().setEndpoint(endpoint).setProject(projectId);

export const account = new Account(client);
export const databases = new Databases(client);
export const realtime = new Realtime(client);

export { ID, OAuthProvider, Permission, Query, Role };
