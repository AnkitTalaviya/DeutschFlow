import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './db/client.js';
import * as schema from './db/schema.js';

const baseUrl = process.env.BASE_URL!;
const isSecureDeployment = baseUrl.startsWith('https://');

const corsOrigins = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

function originOf(url: string): string | null {
  try { return new URL(url).origin; } catch { return null; }
}

/**
 * Whether the frontend is served from a different origin than this backend.
 *
 * SameSite=None is only needed when the cookie genuinely has to travel
 * cross-site — a Vercel frontend calling a Heroku backend. When Express serves
 * the built SPA itself, None just widens the cookie for nothing, and with it
 * gone SameSite goes back to being a real CSRF defence rather than leaving that
 * entirely to the CORS allowlist.
 *
 * Derived rather than hardcoded because the topology differs per deploy: the
 * value is whether any configured CORS origin differs from BASE_URL's own.
 */
const baseOrigin = originOf(baseUrl);
const isCrossOriginDeployment = corsOrigins.some((o) => {
  const origin = originOf(o);
  return origin !== null && origin !== baseOrigin;
});

/**
 * Local dev over http://localhost cannot store Secure cookies, so OAuth would
 * break — there we always use Lax + non-Secure (localhost:3000 → localhost:4000
 * is same-site, so Lax cookies are still sent).
 */
export const cookiePolicy = isSecureDeployment
  ? isCrossOriginDeployment
    ? { sameSite: 'none' as const, secure: true }
    : { sameSite: 'lax'  as const, secure: true }
  : { sameSite: 'lax' as const, secure: false };

/**
 * Fails the boot rather than the first request. A missing BETTER_AUTH_SECRET
 * silently produces weak cookie signatures, and a missing BASE_URL breaks the
 * OAuth redirect and the trusted-origin list — both worth catching at deploy
 * time. Mirrors validateEncryptionSecret() for ENCRYPTION_SECRET.
 */
export function validateAuthConfig(): void {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('BETTER_AUTH_SECRET must be set and at least 32 characters.');
  }
  if (!baseUrl || !originOf(baseUrl)) {
    throw new Error('BASE_URL must be set to an absolute URL (e.g. https://example.com).');
  }
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error('GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must be set — Google is the only sign-in method.');
  }
}

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user:         schema.user,
      session:      schema.session,
      account:      schema.account,
      verification: schema.verification,
    },
  }),

  secret:  process.env.BETTER_AUTH_SECRET!,
  baseURL: baseUrl,

  // Login is Google-only. Leaving email/password on exposed a live
  // POST /api/auth/sign-up/email that no screen ever called, and that endpoint
  // could lock real people out of their own accounts: a signup with someone
  // else's address lands as emailVerified=false (no mailer is configured, so it
  // can never become true), and better-auth then refuses to link Google to that
  // user — permanently, with no reset path. It also handed out FREE_STARTER
  // credits per throwaway address. Do not re-enable without a verification mailer.
  emailAndPassword: {
    enabled: false,
  },

  socialProviders: {
    google: {
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  // Defence in depth for whenever email login does come back: Google is the
  // authority on its own addresses, so linking it to an existing local user is
  // safe even when that user is not locally verified. Without this,
  // trustedProviders defaults to [] and the lockout above returns.
  account: {
    accountLinking: {
      enabled:          true,
      trustedProviders: ['google'],
    },
  },

  session: {
    expiresIn:          60 * 60 * 24 * 30,  // 30 days
    updateAge:          60 * 60 * 24,        // refresh if > 1 day old
    // The cookie cache lets getSession answer from a signed cookie without a DB
    // read — which also means a session deleted server-side keeps working until
    // the cache expires. At the old 5 minutes, "sign out everywhere else" and
    // account deletion both left the revoked device usable for that long, which
    // is the wrong window for the one action people take when they think a
    // device is compromised. 60s trades one DB read per user per minute for
    // revocation that lands while they are still looking at the screen.
    cookieCache: { enabled: true, maxAge: 60 },
  },

  trustedOrigins: [
    process.env.BASE_URL,
    ...(process.env.CORS_ORIGINS ?? '').split(',').map((s) => s.trim()),
  ].filter(Boolean) as string[],

  advanced: {
    // See cookiePolicy above — SameSite=None only where the frontend really is
    // on another origin; Lax otherwise, which restores SameSite as a CSRF
    // defence instead of leaning entirely on the CORS allowlist.
    defaultCookieAttributes: cookiePolicy,
  },
});

export type Session = typeof auth.$Infer.Session;
export type User    = typeof auth.$Infer.Session.user;
