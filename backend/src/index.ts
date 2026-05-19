import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import path from 'path';
import rateLimit from 'express-rate-limit';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth.js';

// ── Routes ────────────────────────────────────────────────────────────────────
import userRouter    from './routes/user.js';
import srsRouter     from './routes/srs.js';
import sessionsRouter from './routes/sessions.js';
import aiRouter      from './routes/ai.js';
import billingRouter from './routes/billing.js';
import grammarRouter from './routes/grammar.js';
import gamesRouter   from './routes/games.js';
import socialRouter  from './routes/social.js';
import contentRouter from './routes/content.js';
import tipsRouter          from './routes/tips.js';
import deleteAccountRouter from './routes/deleteAccount.js';

const app  = express();
const PORT = Number(process.env.PORT ?? 4000);

// ── Serve React frontend FIRST — before all middleware so assets bypass CORS/rate-limit
const FRONTEND = path.join(process.cwd(), 'dist');
app.use(express.static(FRONTEND));

// ── CORS ──────────────────────────────────────────────────────────────────────
// Always allow the app's own origin (BASE_URL) so same-origin browser requests
// aren't rejected by the CORS middleware when they include an Origin header.
const allowedOrigins = [
  process.env.BASE_URL,
  ...(process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(','),
]
  .map((s) => s?.trim())
  .filter(Boolean) as string[];

app.use(cors({
  origin:      (origin, cb) => {
    // Allow requests with no origin (mobile/Capacitor apps, Postman)
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: origin ${origin} not allowed.`));
  },
  credentials: true,
}));

// ── Stripe webhook must use raw body BEFORE express.json() ───────────────────
app.use('/api/billing/webhook', express.raw({ type: 'application/json' }), (req: Request & { rawBody?: Buffer }, _res, next) => {
  if (Buffer.isBuffer(req.body)) req.rawBody = req.body;
  next();
});

// ── Body parsing ───────────────────────────────────────────────────────────────
app.use(express.json({ limit: '512kb' }));
app.use(express.urlencoded({ extended: true }));

// ── Global rate limiting ───────────────────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs:          15 * 60 * 1000,   // 15 minutes
  max:               500,
  standardHeaders:   true,
  legacyHeaders:     false,
  message:           { error: 'Too many requests, please try again later.' },
});
app.use(globalLimiter);

// Tighter limit for AI generation
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,   // 1 minute
  max:      10,
  message:  { error: 'AI rate limit exceeded. Please wait a moment.' },
});
app.use('/api/ai/generate', aiLimiter);

// Auth limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      20,
  message:  { error: 'Too many auth attempts. Please try again later.' },
});
app.use('/api/auth/sign-in', authLimiter);
app.use('/api/auth/sign-up', authLimiter);

// ── better-auth handler ────────────────────────────────────────────────────────
// Handles: /api/auth/sign-up, /api/auth/sign-in, /api/auth/sign-out,
//          /api/auth/session, /api/auth/callback/*, etc.
app.all('/api/auth/*', toNodeHandler(auth));

// ── App routes ─────────────────────────────────────────────────────────────────
app.use('/api/user',     userRouter);
app.use('/api/srs',      srsRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/ai',       aiRouter);
app.use('/api/billing',  billingRouter);
app.use('/api/grammar',  grammarRouter);
app.use('/api/games',    gamesRouter);
app.use('/api/social',   socialRouter);
app.use('/api/content',  contentRouter);
app.use('/api/tips',     tipsRouter);
app.use('/delete-account', deleteAccountRouter);

// ── Health check ───────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ ok: true, env: process.env.NODE_ENV }));

// SPA fallback — serve frontend if built locally, otherwise redirect to Vercel
app.get('*', (_req, res) => {
  res.sendFile(path.join(FRONTEND, 'index.html'), (err) => {
    if (err) res.redirect(process.env.FRONTEND_URL ?? 'https://deutschflow-ai.vercel.app');
  });
});

// ── Error handler ─────────────────────────────────────────────────────────────
app.use((err: Error, _req: Request, res: Response, _next: unknown) => {
  console.error('[unhandled]', err);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`DeutschFlow backend running on port ${PORT} [${process.env.NODE_ENV ?? 'development'}]`);
});

export default app;
