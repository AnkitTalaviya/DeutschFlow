import { Router } from 'express';
import { randomUUID } from 'crypto';
import { and, eq, gt, lt } from 'drizzle-orm';
import { auth } from '../auth.js';
import { db } from '../db/client.js';
import { mobileBridgeToken } from '../db/schema.js';

const router = Router();

const BRIDGE_TTL_MS = 120_000; // 2 minutes

const APP_SCHEME = 'sprako://auth';
// better-auth session cookie name (matches defaultCookieAttributes in auth.ts)
const SESSION_COOKIE_RE = /better-auth\.session_token=([^;]+)/;

// ── GET /api/auth/mobile/callback ─────────────────────────────────────────────
// The system browser lands here after Google OAuth completes.
// better-auth has already set the session cookie on this request.
// We store a short-lived bridge token in Postgres and redirect to the app scheme
// so Android re-opens the native app with the token in the URL.
router.get('/mobile/callback', async (req, res) => {
  try {
    // Verify a valid session was created by better-auth during OAuth
    const session = await auth.api.getSession({
      headers: req.headers as unknown as Headers,
    });

    if (!session) {
      res.redirect(`${APP_SCHEME}?error=no_session`);
      return;
    }

    // Extract the raw session token from the Cookie header
    const cookieHeader = req.headers.cookie ?? '';
    const match = cookieHeader.match(SESSION_COOKIE_RE);
    const sessionToken = match?.[1];

    if (!sessionToken) {
      res.redirect(`${APP_SCHEME}?error=no_token`);
      return;
    }

    // Create a one-time bridge token (2-minute TTL), stored in Postgres.
    const bridgeToken = randomUUID();
    await db.insert(mobileBridgeToken).values({
      token:        bridgeToken,
      sessionToken,
      expiresAt:    new Date(Date.now() + BRIDGE_TTL_MS),
    });

    // Redirect to custom scheme — Android opens the app with this URL
    res.redirect(`${APP_SCHEME}?t=${bridgeToken}`);
  } catch (err) {
    console.error('[mobile/callback]', err);
    res.redirect(`${APP_SCHEME}?error=server_error`);
  }
});

// ── GET /api/auth/mobile/redeem ───────────────────────────────────────────────
// Called by the Capacitor WebView after the app catches the deep link.
// Exchanges the one-time bridge token for a Set-Cookie so the WebView
// has the same session as the system browser that completed OAuth.
router.get('/mobile/redeem', async (req, res) => {
  try {
    const { t: bridgeToken } = req.query;
    if (!bridgeToken || typeof bridgeToken !== 'string') {
      res.status(400).json({ error: 'Missing token' });
      return;
    }

    // Atomically consume the token: delete it and return the row only if it
    // still exists and hasn't expired. DELETE ... RETURNING guarantees a token
    // can only be redeemed once even under concurrent requests.
    const now = new Date();
    const [row] = await db
      .delete(mobileBridgeToken)
      .where(and(eq(mobileBridgeToken.token, bridgeToken), gt(mobileBridgeToken.expiresAt, now)))
      .returning({ sessionToken: mobileBridgeToken.sessionToken });

    // Best-effort cleanup of any expired rows (opportunistic, non-blocking).
    db.delete(mobileBridgeToken).where(lt(mobileBridgeToken.expiresAt, now)).catch(() => { /* noop */ });

    const sessionToken = row?.sessionToken;
    if (!sessionToken) {
      res.status(401).json({ error: 'Invalid or expired token' });
      return;
    }

    // Verify the session is still valid
    const session = await auth.api.getSession({
      headers: new Headers({ cookie: `better-auth.session_token=${sessionToken}` }),
    });

    if (!session) {
      res.status(401).json({ error: 'Session expired' });
      return;
    }

    // Set the session cookie on the WebView — same attributes as better-auth uses
    res.setHeader(
      'Set-Cookie',
      `better-auth.session_token=${sessionToken}; SameSite=None; Secure; HttpOnly; Path=/`,
    );

    res.json({ ok: true, userId: session.user.id });
  } catch (err) {
    console.error('[mobile/redeem]', err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
