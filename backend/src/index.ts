import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import rateLimit from 'express-rate-limit';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth.js';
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
import mobileAuthRouter        from './routes/mobileAuth.js';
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
// Helmet runs BEFORE express.static. It used to run after, which meant index.html
// and every asset were served without a CSP, HSTS or nosniff — the headers only
// reached API responses, where a CSP does almost nothing. A JSON body cannot be
// XSS'd; the HTML page is the thing that needed protecting.
//
// Because these directives now actually apply to the page, every origin the SPA
// genuinely loads has to be listed. A missing one does not throw — the browser
// blocks the resource and logs a console warning — so an omission here surfaces
// as a blank page or a silently dead feature. Each entry below was traced to the
// code that loads it; `img-src https:` is the one deliberate wildcard, for
// DiceBear avatars and remote lesson imagery.
const APPWRITE_ORIGIN = new URL(
  process.env.VITE_APPWRITE_ENDPOINT?.trim() || 'https://fra.cloud.appwrite.io/v1',
).origin;

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        "'unsafe-inline'",
        'https://js.stripe.com',            // pricing-table.js, loaded from index.html
        'https://checkout.razorpay.com',    // injected as a <script> by useCredits.ts
      ],
      styleSrc: [
        "'self'",
        "'unsafe-inline'",
        'https://fonts.googleapis.com',     // @import in the built CSS: Cormorant Garamond + Inter
      ],
      fontSrc: [
        "'self'",
        'https://fonts.gstatic.com',        // the font files that @import then pulls
        'data:',
      ],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: [
        "'self'",
        'https://generativelanguage.googleapis.com',  // BYOK Gemini, called from the browser.
                                                      // Credit-path AI is NOT here: the browser
                                                      // calls our own origin and the server talks
                                                      // to DeepSeek, which CSP never sees.
        APPWRITE_ORIGIN,                              // version-gate config document
        'https://api.stripe.com',
        'https://api.dictionaryapi.dev',              // DictionarySearch.tsx free-dictionary lookup
        'https://api.mymemory.translated.world',      // DictionarySearch.tsx translation fallback
      ],
      frameSrc: [
        "'self'",
        'https://js.stripe.com',            // the pricing table renders in its own iframe
        'https://hooks.stripe.com',
        'https://api.razorpay.com',         // Razorpay checkout modal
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

app.use(cors({
  origin:      (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: origin ${origin} not allowed.`));
  },
  credentials: true,
}));

// ── Serve React frontend ──────────────────────────────────────────────────────
// Mounted here rather than at the top of the file so the security headers above
// actually reach index.html and the assets. Static files still short-circuit
// before any API router, body parser or rate limiter below.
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
app.all('/api/auth/*', toNodeHandler(auth));

// ── Mobile OAuth bridge (must be after better-auth so its session cookie exists)
app.use('/api/auth', mobileAuthRouter);

// ── ToS enforcement — blocks users who haven't accepted the current policy ─────
// Applied only to routes that process personal data or consume credits.
// Exempt: /api/user (/me + /accept-tos must work before consent),
//         /api/billing (payment must never be blocked), /api/auth,
//         /api/content, /api/tips, /delete-account
app.use(
  ['/api/srs', '/api/sessions', '/api/ai', '/api/grammar',
   '/api/games', '/api/social', '/api/conversations', '/api/user/api-keys'],
  requireTosAccepted,
);

// ── App routes ─────────────────────────────────────────────────────────────────
app.use('/api/user',           userRouter);
app.use('/api/user/api-keys',  apiKeysRouter);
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
app.use('/delete-account',    deleteAccountRouter);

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
