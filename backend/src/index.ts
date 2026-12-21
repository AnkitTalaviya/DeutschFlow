import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import rateLimit from 'express-rate-limit';
import { toNodeHandler } from 'better-auth/node';
import { auth, cookiePolicy, validateAuthConfig } from './auth.js';
import { logger } from './lib/logger.js';
import { correlationId } from './middleware/correlation.js';
import { requestLogger } from './middleware/request-logger.js';
import { getRedis } from './lib/redis.js';
import { RedisRateLimitStore } from './lib/redis-rate-limit-store.js';

// ── Routes ────────────────────────────────────────────────────────────────────
import userRouter          from './routes/user.js';
import srsRouter           from './routes/srs.js';
import sessionsRouter      from './routes/sessions.js';
import aiRouter            from './routes/ai.js';
import billingRouter       from './routes/billing.js';
import grammarRouter       from './routes/grammar.js';
import gamesRouter         from './routes/games.js';
import socialRouter        from './routes/social.js';
import contentRouter       from './routes/content.js';
import tipsRouter          from './routes/tips.js';
import deleteAccountRouter from './routes/deleteAccount.js';
import apiKeysRouter          from './routes/api-keys.js';
import conversationsRouter     from './routes/conversations.js';
import tutorRouter             from './routes/tutor.js';
import { tatoebaRouter, openThesaurusRouter } from './routes/dictionaryProxy.js';
import { validateEncryptionSecret } from './lib/crypto.js';
import { requireTosAccepted } from './middleware/requireTosAccepted.js';

const app  = express();
const PORT = Number(process.env.PORT ?? 4000);

// ── Trust proxy (Heroku / reverse proxy) ──────────────────────────────────────
// Required so req.ip reflects the real client IP from X-Forwarded-For.
// '1' means trust exactly one hop (the Heroku router). Adjust for your infra.
app.set('trust proxy', 1);

const FRONTEND = path.join(process.cwd(), 'dist');

// ── Correlation ID — attaches X-Request-ID to every request ──────────────────
app.use(correlationId);

// ── HTTP access log ───────────────────────────────────────────────────────────
app.use(requestLogger);

// ── Security headers (Helmet) ─────────────────────────────────────────────────
// These directives now actually apply to index.html, which they did not while
// express.static was mounted above Helmet. That means every origin the SPA
// genuinely loads has to be listed — the app renders a blank page otherwise, and
// silently, because a CSP violation is a console message rather than an error
// the app can catch. Anything added here should be an origin we deliberately
// depend on; `img-src https:` is the one deliberate wildcard, for user avatars
// and remote lesson imagery.
const APPWRITE_ORIGIN = new URL(
  process.env.VITE_APPWRITE_ENDPOINT?.trim() || 'https://fra.cloud.appwrite.io/v1',
).origin;

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc:              ["'self'"],
      // js.stripe.com: the pricing-table web component, loaded from index.html.
      // checkout.razorpay.com: useCredits.ts injects it as a <script> at runtime.
      scriptSrc: [
        "'self'",
        "'unsafe-inline'",
        'https://js.stripe.com',
        'https://checkout.razorpay.com',
      ],
      // fonts.googleapis.com serves the stylesheet; the files come from gstatic.
      styleSrc:                ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc:                 ["'self'", 'https://fonts.gstatic.com', 'data:'],
      imgSrc:                  ["'self'", 'data:', 'https:'],
      connectSrc: [
        "'self'",
        'https://generativelanguage.googleapis.com',  // BYOK Gemini, called from the browser.
                                                      // Credit-path AI is deliberately absent: the
                                                      // browser calls this origin and the server
                                                      // talks to DeepSeek, a hop CSP never sees.
        APPWRITE_ORIGIN,                              // version-gate config document
        'https://api.stripe.com',
        'https://api.dictionaryapi.dev',              // DictionarySearch.tsx free-dictionary lookup
        'https://api.mymemory.translated.world',      // DictionarySearch.tsx translation fallback
      ],
      // Stripe's pricing table and Razorpay's checkout each render in their own iframe.
      frameSrc: [
        "'self'",
        'https://js.stripe.com',
        'https://hooks.stripe.com',
        'https://api.razorpay.com',
        'https://checkout.razorpay.com',
      ],
      objectSrc:               ["'none'"],
      baseUri:                 ["'self'"],
      formAction:              ["'self'"],
      upgradeInsecureRequests: [],
    },
  },
  crossOriginEmbedderPolicy: false,
  // HSTS: 1 year, include subdomains, allow preload
  hsts: {
    maxAge:            31_536_000,
    includeSubDomains: true,
    preload:           true,
  },
}));

// ── CORS ──────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.BASE_URL,
  ...(process.env.CORS_ORIGINS ?? '').split(','),
]
  .map((s) => s?.trim())
  .filter(Boolean) as string[];

// The throwing callback is load-bearing: `cors` turns a callback error into
// next(err), which short-circuits the request before any route runs. With
// SameSite=None on the session cookie that rejection is what stops a cross-site
// form POST to /api/srs/reset or /api/social/follow/:targetId — there is no CSRF
// token anywhere else. Do NOT "simplify" this to `origin: allowedOrigins` or
// `origin: true`; both allow the request through and open CSRF app-wide.
app.use(cors({
  origin:      (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: origin ${origin} not allowed.`));
  },
  credentials: true,
}));

// ── Serve the built React frontend ────────────────────────────────────────────
// After Helmet, so index.html and the hashed assets carry CSP and HSTS — served
// before it, serve-static answered `GET /` itself and the app's own HTML shipped
// with no security headers at all. Still ahead of the body parsers and routers,
// so static files skip the API middleware chain.
app.use(express.static(FRONTEND));

// ── Stripe webhook must use raw body BEFORE express.json() ───────────────────
app.use(
  '/api/billing/webhook',
  express.raw({ type: 'application/json' }),
  (req: Request & { rawBody?: Buffer }, _res, next) => {
    if (Buffer.isBuffer(req.body)) req.rawBody = req.body;
    next();
  },
);

// ── Never let an API response be cached or shared ─────────────────────────────
// Responses here are per-user, and almost none of them say so. No CDN sits in
// front of the origin today, so this is precaution rather than a live fix — but
// one edge cache in front of GET /api/user/me without it is a cross-user leak.
// Vary: Cookie also keeps the browser's own back/forward cache honest after a
// user switch on a shared device.
// The dictionary proxies are public, identical for everyone and set their own
// Cache-Control — they are the one part of /api that should stay cacheable.
const PUBLIC_API_PREFIXES = ['/tatoeba', '/openthesaurus'];

app.use('/api', (req, res, next) => {
  if (PUBLIC_API_PREFIXES.some((p) => req.path === p || req.path.startsWith(`${p}/`))) {
    return next();
  }
  res.setHeader('Cache-Control', 'no-store, private');
  res.setHeader('Vary', 'Cookie');
  next();
});

// ── Body parsing ───────────────────────────────────────────────────────────────
app.use(express.json({ limit: '256kb' }));  // reduced from 512kb — APIs don't need large payloads
app.use(express.urlencoded({ extended: true, limit: '64kb' }));

// ── Rate limiting ──────────────────────────────────────────────────────────────

const globalLimiter = rateLimit({
  windowMs:        15 * 60 * 1000,   // 15 minutes
  max:             5000,             // ~333/min — better-auth polls get-session every ~650ms
                                     // (~1380 calls/15min per user); 5000 covers 2-3 active users
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:global:'),
  message:         { error: 'Too many requests, please try again later.' },
  // get-session is called by better-auth every ~650ms internally; exclude it from
  // the global budget so normal polling doesn't eat into the app API allowance.
  skip: (req) => req.path === '/api/auth/get-session',
});
app.use(globalLimiter);

// AI generation — tighter limit, billed endpoint
const aiLimiter = rateLimit({
  windowMs:        60 * 1000,   // 1 minute
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:ai:'),
  message:         { error: 'AI rate limit exceeded. Please wait a moment.' },
});
app.use('/api/ai/generate', aiLimiter);

// Tutor questions — one request can be several model calls, so it gets its own budget
// rather than sharing the one above and starving it.
const tutorLimiter = rateLimit({
  windowMs:        60 * 1000,
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:tutor:'),
  message:         { error: 'Too many questions at once. Please wait a moment.' },
});
app.use('/api/tutor/messages', tutorLimiter);

// Auth endpoints — brute-force protection
// 100/15min = ~6/min; enough for normal OAuth retries and multi-device logins
// while still blocking automated credential stuffing.
const authLimiter = rateLimit({
  windowMs:        15 * 60 * 1000,
  max:             100,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:auth:'),
  message:         { error: 'Too many auth attempts. Please try again later.' },
});
app.use('/api/auth/sign-in', authLimiter);
app.use('/api/auth/sign-up', authLimiter);

// Social writes — prevents follow/notification spam
const socialWriteLimiter = rateLimit({
  windowMs:        60 * 1000,
  max:             30,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:social:'),
  message:         { error: 'Too many social actions. Please slow down.' },
});
app.use('/api/social/follow', socialWriteLimiter);

// Game actions — prevents challenge / score spam
const challengeLimiter = rateLimit({
  windowMs:        60 * 1000,
  max:             20,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:games:'),
  message:         { error: 'Too many game requests. Please slow down.' },
  // A live race polls /:id/live about once a second and reports progress every
  // time the score moves — an order of magnitude more requests than creating or
  // completing a challenge, and far cheaper ones. Twenty a minute is right for
  // the latter and cuts a race off after thirty seconds; the polling routes
  // carry their own budget in routes/games.ts instead. `req.path` here is
  // relative to the mount point, so these are /:id/live and /:id/progress.
  skip:            (req) => /^\/[^/]+\/(live|progress)$/.test(req.path),
});
app.use('/api/games/challenge', challengeLimiter);
app.use('/api/games/score',     challengeLimiter);

// Session recording — allows generous real usage, limits bots
const sessionRecordLimiter = rateLimit({
  windowMs:        60 * 60 * 1000,   // 1 hour
  max:             60,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:sessions:'),
  message:         { error: 'Session record rate limit reached. Try again later.' },
});
app.use('/api/sessions/record', sessionRecordLimiter);

// SRS bulk import — prevents DB bloat
const srsBulkLimiter = rateLimit({
  windowMs:        60 * 1000,
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:srs:'),
  message:         { error: 'SRS bulk import rate limit reached.' },
});
app.use('/api/srs/bulk', srsBulkLimiter);

// Grammar quiz attempts — prevents automated farming
const quizAttemptLimiter = rateLimit({
  windowMs:        60 * 1000,
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:quiz:'),
  message:         { error: 'Quiz attempt rate limit reached. Please slow down.' },
});
app.use('/api/grammar/quiz/attempt', quizAttemptLimiter);

// ── better-auth handler ────────────────────────────────────────────────────────
// better-auth stamps session.ip_address from x-forwarded-for, and it always
// takes the FIRST entry. Heroku appends the real client IP to whatever the
// client sent, so that first entry is attacker-controlled — a user could write
// any IP they liked into their own session row, which the "your devices" screen
// then shows as fact. Express already resolves the trusted hop via
// `trust proxy`, so collapse the header to that value before better-auth reads
// it. Scoped to the auth handler: the rate limiters and access log keep using
// the untouched request.
app.all('/api/auth/*', (req, _res, next) => {
  if (req.ip) req.headers['x-forwarded-for'] = req.ip;
  next();
}, toNodeHandler(auth));

// ── ToS enforcement — blocks users who haven't accepted the current policy ─────
// Applied only to routes that process personal data or consume credits.
// Exempt: /api/user (/me + /accept-tos must work before consent),
//         /api/billing (payment must never be blocked), /api/auth,
//         /api/content, /api/tips, /delete-account
app.use(
  ['/api/srs', '/api/sessions', '/api/ai', '/api/grammar',
   '/api/games', '/api/social', '/api/conversations', '/api/tutor', '/api/user/api-keys'],
  requireTosAccepted,
);

// ── App routes ─────────────────────────────────────────────────────────────────
// api-keys MUST be mounted before userRouter. userRouter has a GET /:id, and
// Express matches in registration order — with userRouter first,
// GET /api/user/api-keys matched /:id with id='api-keys' and answered
// 404 "User not found." instead of reaching this router at all.
app.use('/api/user/api-keys',  apiKeysRouter);
app.use('/api/user',           userRouter);
app.use('/api/srs',        srsRouter);
app.use('/api/sessions',   sessionsRouter);
app.use('/api/ai',         aiRouter);
app.use('/api/billing',    billingRouter);
app.use('/api/grammar',    grammarRouter);
app.use('/api/games',      gamesRouter);
app.use('/api/social',     socialRouter);
app.use('/api/content',       contentRouter);
app.use('/api/tips',          tipsRouter);
app.use('/api/conversations', conversationsRouter);
app.use('/api/tutor',         tutorRouter);
app.use('/delete-account',    deleteAccountRouter);

// ── Dictionary upstreams (public, read-only, CORS-less) ───────────────────────
// Mirrors the Vite dev-server proxy so the browser uses one URL shape in both
// environments. Rate-limited on its own budget so a stuck lookup loop cannot
// eat the global allowance.
const dictionaryLimiter = rateLimit({
  windowMs:        60 * 1000,
  max:             60,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:dict:'),
  message:         { error: 'Dictionary lookup rate limit reached. Please slow down.' },
});
app.use('/api/tatoeba',       dictionaryLimiter, tatoebaRouter);
app.use('/api/openthesaurus', dictionaryLimiter, openThesaurusRouter);

// ── Health check ───────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ ok: true }));

// ── SPA fallback ───────────────────────────────────────────────────────────────
app.get('*', (_req, res) => {
  res.sendFile(path.join(FRONTEND, 'index.html'), (err) => {
    if (err) res.status(404).send('Not found');
  });
});

// ── Centralised error handler ──────────────────────────────────────────────────
// Catches any err passed to next(err) or thrown inside async route handlers.
// In production: structured log + generic client message (no stack leakage).
// In development: full error details.
const IS_PROD = process.env.NODE_ENV === 'production';

app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  const cid = (req as Request & { correlationId?: string }).correlationId;
  logger.error('unhandled error', { cid, path: req.path, method: req.method }, err);

  if (res.headersSent) return;

  res.status(500).json({
    error: IS_PROD
      ? 'Internal server error.'
      : `${err.name}: ${err.message}`,
    ...(IS_PROD ? {} : { stack: err.stack }),
    ...(cid ? { requestId: cid } : {}),
  });
});

// ── Startup ────────────────────────────────────────────────────────────────────
// Fail fast if required secrets are missing — catch config errors before first request.
validateEncryptionSecret();
validateAuthConfig();

// The cookie policy is derived from the deploy topology rather than hardcoded,
// so log what it resolved to — otherwise "is this deploy same-origin?" is a
// question nobody can answer from the outside.
logger.info('auth:cookie-policy', {
  sameSite: cookiePolicy.sameSite,
  secure:   cookiePolicy.secure,
  baseUrl:  process.env.BASE_URL,
});

// Eagerly initialise Redis connection so the first request isn't slow.
const _redis = getRedis();
if (_redis) {
  logger.info('redis:initialised', { url: (process.env.REDIS_URL ?? '').replace(/:\/\/.*@/, '://***@') });
} else {
  logger.warn('redis:not-configured — rate limiting and caching will use in-memory fallbacks');
}

app.listen(PORT, () => {
  logger.info('server started', {
    port: PORT,
    env:  process.env.NODE_ENV ?? 'development',
  });
});

export default app;
