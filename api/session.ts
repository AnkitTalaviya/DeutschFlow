import { Client, Account } from 'node-appwrite';
import type { IncomingMessage, ServerResponse } from 'node:http';

const APPWRITE_ENDPOINT =
  (process.env.VITE_APPWRITE_ENDPOINT ?? '').trim() || 'https://fra.cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID =
  (process.env.VITE_APPWRITE_PROJECT_ID ?? '').trim() || '69f271140029d54acf58';
const APPWRITE_API_KEY = process.env.APPWRITE_API_KEY ?? '';

type Req = IncomingMessage & { body?: unknown };
type Res = ServerResponse & {
  status: (code: number) => Res;
  json: (data: unknown) => void;
};

export default async function handler(req: Req, res: Res) {
  // CORS headers so the browser can call this from any allowed origin
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const body = req.body as Record<string, string> | undefined;
  const userId = body?.userId;
  const secret = body?.secret;

  if (!userId || !secret) {
    res.status(400).json({ error: 'Missing userId or secret' });
    return;
  }

  if (!APPWRITE_API_KEY) {
    res.status(500).json({ error: 'Server not configured' });
    return;
  }

  try {
    const client = new Client()
      .setEndpoint(APPWRITE_ENDPOINT)
      .setProject(APPWRITE_PROJECT_ID)
      .setKey(APPWRITE_API_KEY);

    const account = new Account(client);
    // With API key set, the returned session includes `secret` — a token the
    // browser can pass as X-Appwrite-Session to authenticate without cookies.
    const session = await account.createSession({ userId, secret });

    res.status(200).json({ secret: session.secret });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create session';
    res.status(400).json({ error: message });
  }
}
