/**
 * Per-feature AI spend, read out of ai_usage_log.
 *
 *   npm run ai:cost              # last 30 days
 *   npm run ai:cost -- --days 7
 *
 * Read-only and aggregate-only: it selects counts and sums grouped by feature, never
 * a user id, a prompt or a response. There is nothing here to leak.
 *
 * BYOK and platform are reported as separate columns, never summed into one number.
 * They are different economies — a BYOK call runs on the learner's own key and costs
 * the application nothing — and a blended figure would describe neither.
 *
 * Costs are ESTIMATES: computed at the provider's peak list price when the row was
 * written, so they are an upper bound rather than an amount billed. Rows from before
 * the token columns existed carry NULL and are counted separately, so an old row can
 * never masquerade as a free call.
 */

import 'dotenv/config';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

import pg from 'pg';
import dotenv from 'dotenv';

// backend/src/scripts → backend/. It lives under backend/src rather than the repo's
// scripts/ folder for one blunt reason: `pg` is a backend dependency, and Node resolves
// it by walking up from the file.
const HERE        = path.dirname(fileURLToPath(import.meta.url));
const BACKEND_DIR = path.resolve(HERE, '../..');

dotenv.config({ path: path.join(BACKEND_DIR, '.env') });

const { values } = parseArgs({ options: { days: { type: 'string', default: '30' } } });
const days = Number(values.days);
if (!Number.isFinite(days) || days < 1) throw new Error('--days must be a positive number');

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('\nDATABASE_URL is not set. Add it to backend/.env or the environment.\n');
  process.exit(1);
}

// Same SSL rule as backend/src/db/client.ts: local Postgres plain, managed hosts SSL.
const host = (() => { try { return new URL(connectionString).hostname; } catch { return ''; } })();
const isLocal = host === 'localhost' || host === '127.0.0.1' || host === '::1';
const pool = new pg.Pool({
  connectionString,
  ssl: isLocal ? false : { rejectUnauthorized: false },
});

interface Row {
  feature:        string;
  calls:          string;
  platform_calls: string;
  byok_calls:     string;
  failures:       string;
  in_tokens:      string | null;
  out_tokens:     string | null;
  cached_tokens:  string | null;
  cost_micro:     string | null;
  unpriced:       string;
}

const { rows } = await pool.query<Row>(`
  SELECT
    feature,
    COUNT(*)                                                          AS calls,
    COUNT(*) FILTER (WHERE provider = 'platform_key')                 AS platform_calls,
    COUNT(*) FILTER (WHERE provider = 'user_key')                     AS byok_calls,
    COUNT(*) FILTER (WHERE success = false)                           AS failures,
    SUM(input_tokens)                                                 AS in_tokens,
    SUM(output_tokens)                                                AS out_tokens,
    SUM(cached_input_tokens)                                          AS cached_tokens,
    SUM(estimated_cost_micro_usd)                                     AS cost_micro,
    COUNT(*) FILTER (WHERE estimated_cost_micro_usd IS NULL)          AS unpriced
  FROM ai_usage_log
  WHERE created_at >= NOW() - ($1 || ' days')::interval
  GROUP BY feature
  ORDER BY COALESCE(SUM(estimated_cost_micro_usd), 0) DESC, COUNT(*) DESC
`, [String(days)]);

await pool.end();

const num = (v: string | null) => (v === null ? 0 : Number(v));
const usd = (micro: number) => `$${(micro / 1_000_000).toFixed(4)}`;

console.log(`\nAI spend — last ${days} days\n`);

if (rows.length === 0) {
  console.log('  No AI calls recorded in this window.\n');
  process.exit(0);
}

console.log(
  `  ${'feature'.padEnd(22)} ${'calls'.padStart(6)} ${'plat'.padStart(5)} ${'byok'.padStart(5)} ` +
  `${'fail'.padStart(5)} ${'in tok'.padStart(10)} ${'out tok'.padStart(9)} ${'est. cost'.padStart(11)}`,
);

let totalCost = 0;
let totalCalls = 0;
let totalUnpriced = 0;

for (const r of rows) {
  const cost = num(r.cost_micro);
  totalCost += cost;
  totalCalls += Number(r.calls);
  totalUnpriced += Number(r.unpriced);

  console.log(
    `  ${r.feature.padEnd(22)} ${r.calls.padStart(6)} ${r.platform_calls.padStart(5)} ` +
    `${r.byok_calls.padStart(5)} ${r.failures.padStart(5)} ` +
    `${num(r.in_tokens).toLocaleString().padStart(10)} ${num(r.out_tokens).toLocaleString().padStart(9)} ` +
    `${usd(cost).padStart(11)}`,
  );
}

console.log(`\n  ${'TOTAL'.padEnd(22)} ${String(totalCalls).padStart(6)} ${''.padStart(28)} ${usd(totalCost).padStart(11)}`);
console.log(`  ${'projected 30-day'.padEnd(22)} ${''.padStart(35)} ${usd(totalCost * (30 / days)).padStart(11)}`);

if (totalUnpriced > 0) {
  console.log(
    `\n  ⚠  ${totalUnpriced} of ${totalCalls} calls carry no cost estimate — either written before the\n` +
    `     token columns existed, or the provider reported no usage. They are EXCLUDED from\n` +
    `     the total above, so treat it as a floor rather than the whole bill.`,
  );
}

console.log(
  `\n  Costs are estimates at peak list price — an upper bound, not an invoice.\n` +
  `  BYOK calls are counted but cost the application nothing.\n`,
);
