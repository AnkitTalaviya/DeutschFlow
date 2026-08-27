/**
 * Same-origin proxy for the two dictionary upstreams that send no CORS headers.
 *
 * Tatoeba (example sentences) and OpenThesaurus (synonyms) are public, read-only
 * JSON APIs, but a browser cannot call them directly — no `Access-Control-Allow-Origin`.
 * The Vite dev server proxies these paths in development; this router is the
 * production half, so the frontend uses one URL shape in both environments.
 *
 * Deliberately narrow, because a proxy that forwards an attacker-chosen URL is an
 * SSRF hole: the upstream origin is fixed per route, only GET is mounted, only the
 * path and query string come from the request, and the response is capped in size.
 */
import { Router, type Request, type Response } from 'express';
import { logger } from '../lib/logger.js';

const UPSTREAMS = {
  tatoeba: process.env.TATOEBA_BASE_URL ?? 'https://tatoeba.org',
  openthesaurus: process.env.OPENTHESAURUS_BASE_URL ?? 'https://www.openthesaurus.de',
} as const;

type UpstreamKey = keyof typeof UPSTREAMS;

/** Upstreams are small JSON documents; anything larger is a misrouted request. */
const MAX_BYTES = 2 * 1024 * 1024;
const TIMEOUT_MS = 8000;

/** Cache successful lookups at the edge — the corpora barely change. */
const CACHE_CONTROL = 'public, max-age=86400, stale-while-revalidate=604800';

async function forward(key: UpstreamKey, req: Request, res: Response) {
  // req.url on a mounted router is the path *after* the mount point, query
  // included. new URL() with a fixed base cannot escape the upstream origin:
  // a leading "//evil.com" or an absolute URL both resolve under the base
  // because the path is appended, not parsed as an origin.
  const suffix = req.url.startsWith('/') ? req.url.slice(1) : req.url;
  const target = new URL(suffix, `${UPSTREAMS[key]}/`);
  if (target.origin !== new URL(UPSTREAMS[key]).origin) {
    return res.status(400).json({ error: 'Invalid upstream path.' });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const upstream = await fetch(target.toString(), {
      headers: { Accept: 'application/json', 'User-Agent': 'Sprako/1.0 (+https://sprako.app)' },
      signal: controller.signal,
    });

    const body = await upstream.text();
    if (body.length > MAX_BYTES) {
      return res.status(502).json({ error: 'Upstream response too large.' });
    }

    if (upstream.ok) res.setHeader('Cache-Control', CACHE_CONTROL);
    res.status(upstream.status).type('application/json').send(body);
  } catch (err) {
    const timedOut = (err as Error).name === 'AbortError';
    logger.warn('dictionary-proxy:upstream-failed', { upstream: key, timedOut }, err);
    res.status(timedOut ? 504 : 502).json({
      error: timedOut ? 'Dictionary source timed out.' : 'Dictionary source unavailable.',
    });
  } finally {
    clearTimeout(timer);
  }
}

const tatoebaRouter = Router();
tatoebaRouter.get('/*', (req, res) => forward('tatoeba', req, res));

const openThesaurusRouter = Router();
openThesaurusRouter.get('/*', (req, res) => forward('openthesaurus', req, res));

export { tatoebaRouter, openThesaurusRouter };
