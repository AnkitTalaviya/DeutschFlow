import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './db/client.js';
import * as schema from './db/schema.js';

// Cookie security follows the deployment protocol. Production (https BASE_URL)
// keeps SameSite=None; Secure so cookies cross from the Vercel/native frontend to
// the Heroku backend. Local dev over http://localhost can't store Secure cookies,
// so OAuth would break — there we fall back to SameSite=Lax; Secure=false
// (localhost:3000 → localhost:4000 is same-site, so Lax cookies are still sent).
const baseUrl = process.env.BASE_URL!;
const isSecureDeployment = baseUrl.startsWith('https://');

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
    // Production (https): SameSite=None; Secure so cookies cross from the
    // Vercel/native frontend to the Heroku backend. The CORS trustedOrigins
    // list still enforces origin-level CSRF protection.
    // Local dev (http://localhost): Lax + non-Secure so cookies persist.
    defaultCookieAttributes: isSecureDeployment
      ? { sameSite: 'none' as const, secure: true }
      : { sameSite: 'lax' as const, secure: false },
  },
});

export type Session = typeof auth.$Infer.Session;
export type User    = typeof auth.$Infer.Session.user;
