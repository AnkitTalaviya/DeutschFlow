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

  emailAndPassword: {
    enabled:          true,
    requireEmailVerification: false,
    minPasswordLength: 8,
  },

  socialProviders: {
    google: {
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  session: {
    expiresIn:          60 * 60 * 24 * 30,  // 30 days
    updateAge:          60 * 60 * 24,        // refresh if > 1 day old
    cookieCache: { enabled: true, maxAge: 60 * 5 },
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
