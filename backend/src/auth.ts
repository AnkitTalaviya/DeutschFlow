import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './db/client.js';
import * as schema from './db/schema.js';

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
  baseURL: process.env.BASE_URL!,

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
    // SameSite=None; Secure so that cookies are sent on cross-origin requests
    // (e.g. localhost:3000 dev frontend → Heroku backend, or Vercel → Heroku).
    // The CORS trustedOrigins list still enforces origin-level CSRF protection.
    defaultCookieAttributes: {
      sameSite: 'none' as const,
      secure: true,
    },
  },
});

export type Session = typeof auth.$Infer.Session;
export type User    = typeof auth.$Infer.Session.user;
