/**
 * Query the local content database — one place to get everything from.
 *
 *   npm run content:query "SELECT german, english, level FROM v_card WHERE level='C2' LIMIT 10"
 *   npm run content:query -- --tables
 *   npm run content:query -- --json "SELECT * FROM v_deck WHERE kind='topic'"
 *
 * Read-only: the database is opened in readonly mode, so a query can never
 * damage the content.
 */
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.resolve(HERE, '../../content/db/deutschflow.db');

if (!fs.existsSync(DB_FILE)) {
  console.error('No database yet — run:  npm run content:build');
  process.exit(1);
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const wantTables = args.includes('--tables');
const sql = args.filter((a) => !a.startsWith('--')).join(' ').trim();

const db = new DatabaseSync(DB_FILE, { readOnly: true });

if (wantTables || !sql) {
  const objs = db.prepare(
    `SELECT type, name FROM sqlite_master
     WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%'
     ORDER BY type DESC, name`,
  ).all() as { type: string; name: string }[];

  console.log('\nTables and views in the content database:\n');
  for (const o of objs) {
    const n = (db.prepare(`SELECT COUNT(*) c FROM "${o.name}"`).get() as { c: number }).c;
    console.log(`  ${o.type === 'view' ? 'view ' : 'table'}  ${o.name.padEnd(20)} ${String(n).padStart(6)} rows`);
  }
  console.log('\nExample:');
  console.log(`  npm run content:query "SELECT german, english FROM v_card WHERE level='C2' LIMIT 5"\n`);
  db.close();
  process.exit(0);
}

if (!/^\s*(select|with|explain|pragma)\b/i.test(sql)) {
  console.error('Only read queries are allowed (SELECT / WITH / EXPLAIN / PRAGMA).');
  process.exit(1);
}

let rows: Record<string, unknown>[];
try {
  rows = db.prepare(sql).all() as Record<string, unknown>[];
} catch (err) {
  console.error(`SQL error: ${(err as Error).message}`);
  process.exit(1);
}

if (asJson) {
  console.log(JSON.stringify(rows, null, 2));
} else if (rows.length === 0) {
  console.log('(no rows)');
} else {
  console.table(rows);
  console.log(`${rows.length} row(s)`);
}
db.close();
