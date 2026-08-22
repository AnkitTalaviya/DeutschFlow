/**
 * Graphify — ask the codebase questions instead of reading it.
 *
 *   npm run graph                       # overview
 *   npm run graph -- file SRSStudy      # one file: exports, imports, importers
 *   npm run graph -- find streak        # where does "streak" live?
 *   npm run graph -- impact scheduler   # what breaks if I change this?
 *   npm run graph -- routes /api/srs    # the HTTP surface
 *   npm run graph -- schema srs_item    # the Postgres table
 *   npm run graph -- feature srs        # every file behind a feature
 *   npm run graph -- sql "SELECT ..."   # anything else
 *
 * Read-only: the database is opened readonly, and `sql` refuses writes.
 * The graph rebuilds itself when the source has moved on.
 */
import { DatabaseSync } from 'node:sqlite';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const DB_FILE = path.join(ROOT, 'graph', 'db', 'graph.db');
const BUILDER = path.join(HERE, 'build.ts');

// ── Freshness ────────────────────────────────────────────────────────────────

function newestSourceMtime(): number {
  const SKIP = /(^|[\\/])(node_modules|dist|build|__pycache__|\.git)([\\/]|$)/;
  let newest = 0;
  const walk = (dir: string): void => {
    let entries: fs.Dirent[];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (SKIP.test(p)) continue;
      if (e.isDirectory()) walk(p);
      else if (/\.tsx?$/.test(e.name)) {
        const m = fs.statSync(p).mtimeMs;
        if (m > newest) newest = m;
      }
    }
  };
  for (const r of ['src', 'backend/src', 'scripts']) walk(path.join(ROOT, r));
  return newest;
}

function rebuild(why: string): void {
  console.error(`(${why} — rebuilding the graph)`);
  execFileSync(process.execPath, [
    path.join(ROOT, 'node_modules', 'tsx', 'dist', 'cli.mjs'), BUILDER,
  ], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
}

if (!fs.existsSync(DB_FILE)) rebuild('no graph yet');
else {
  const probe = new DatabaseSync(DB_FILE, { readOnly: true });
  const row = probe.prepare("SELECT value FROM meta WHERE key = 'generatedAt'").get() as { value?: string } | undefined;
  probe.close();
  const builtAt = row?.value ? Date.parse(row.value) : 0;
  if (newestSourceMtime() > builtAt) rebuild('source is newer than the graph');
}

const db = new DatabaseSync(DB_FILE, { readOnly: true });
const all = <T,>(sql: string, ...params: unknown[]): T[] =>
  db.prepare(sql).all(...(params as never[])) as T[];
const one = <T,>(sql: string, ...params: unknown[]): T | undefined =>
  db.prepare(sql).get(...(params as never[])) as T | undefined;

const out: string[] = [];
const say = (s = '') => out.push(s);
const flush = () => { console.log(out.join('\n')); db.close(); };

// ── Fuzzy file lookup ────────────────────────────────────────────────────────

function resolveFiles(input: string): string[] {
  const norm = input.replace(/\\/g, '/');
  const exact = one<{ path: string }>('SELECT path FROM file WHERE path = ?', norm);
  if (exact) return [exact.path];
  const like = all<{ path: string }>(
    'SELECT path FROM file WHERE path LIKE ? ORDER BY LENGTH(path) LIMIT 25',
    `%${norm}%`,
  );
  if (like.length) return like.map((r) => r.path);
  const bySymbol = all<{ file: string }>(
    'SELECT DISTINCT file FROM symbol WHERE name = ? LIMIT 10', input,
  );
  return bySymbol.map((r) => r.file);
}

function needFile(input: string | undefined, cmd: string): string {
  if (!input) { console.error(`Usage: npm run graph -- ${cmd} <file or symbol>`); process.exit(1); }
  const hits = resolveFiles(input);
  if (!hits.length) { console.error(`No file matches "${input}".`); process.exit(1); }
  if (hits.length > 1 && hits[0] !== input) {
    const exactish = hits.find((h) => path.basename(h).replace(/\.tsx?$/, '') === input);
    if (exactish) {
      say(`("${input}" matched ${hits.length} files; showing ${exactish}. Use a fuller path for the others.)`);
      say('');
      return exactish;
    }
    if (hits.length > 6) {
      console.error(`"${input}" matches ${hits.length} files. Be more specific:`);
      for (const h of hits.slice(0, 8)) console.error(`  ${h}`);
      process.exit(1);
    }
  }
  return hits[0];
}

// ── Commands ─────────────────────────────────────────────────────────────────

type FileRow = {
  path: string; area: string; kind: string; loc: number; summary: string | null;
  n_exports: number; n_imports: number; n_importers: number;
};

function meta(key: string): string {
  return one<{ value: string }>('SELECT value FROM meta WHERE key = ?', key)?.value ?? '?';
}

function cmdOverview(): void {
  say(`Deutschflow · ${meta('files')} files · ${Number(meta('loc')).toLocaleString('en-US')} LOC · graph built ${meta('generatedAt').slice(0, 16).replace('T', ' ')}${meta('commit') ? ` at ${meta('commit')}` : ''}`);
  say('');
  say('React 19 + Vite + Tailwind 4 (responsive website, no native shell) · Express 4 + Drizzle/Postgres on Heroku · Gemini · better-auth');
  say('Navigation is a custom view stack in src/App.tsx (setView/goBack) — there is no router library.');
  say('');
  say('WHERE CODE LIVES');
  for (const r of all<{ area: string; kind: string; n: number; loc: number }>(
    'SELECT area, kind, COUNT(*) n, SUM(loc) loc FROM file GROUP BY area, kind ORDER BY area, loc DESC',
  )) say(`  ${(r.area + '/' + r.kind).padEnd(20)} ${String(r.n).padStart(4)} files  ${String(r.loc).padStart(7)} LOC`);
  say('');
  say(`SCREENS (${meta('views')})`);
  for (const v of all<{ name: string; url: string; file: string }>('SELECT name, url, file FROM view ORDER BY name')) {
    say(`  ${v.name.padEnd(17)} ${(v.url ?? '').padEnd(15)} ${v.file ?? ''}`);
  }
  say('');
  say(`API (${meta('routes')} routes)`);
  for (const r of all<{ prefix: string; n: number; pub: number }>(
    'SELECT prefix, COUNT(*) n, SUM(CASE WHEN auth = 0 THEN 1 ELSE 0 END) pub FROM route GROUP BY prefix ORDER BY prefix',
  )) say(`  ${r.prefix.padEnd(22)} ${String(r.n).padStart(3)} routes${r.pub ? `  (${r.pub} public)` : ''}`);
  say('');
  say('FEATURES  (🔒 = PRESERVE LIST)');
  for (const f of all<{ name: string; status: string; preserve: number; n: number }>(
    `SELECT f.name, f.status, f.preserve, COUNT(ff.file) n FROM feature f
     LEFT JOIN file_feature ff ON ff.feature = f.name GROUP BY f.name ORDER BY n DESC`,
  )) say(`  ${(f.name + (f.preserve ? ' 🔒' : '')).padEnd(18)} ${String(f.n).padStart(3)} files  ${f.status}`);
  say('');
  say('Next:  npm run graph -- file <name> | find <term> | impact <file> | routes | schema | feature <name>');
  say('Full written map: graph/MAP.md');
}

/** Four lines of orientation, cheap enough to print at the start of every
 *  session (see the SessionStart hook in .claude/settings.json). */
function cmdBrief(): void {
  say(`Deutschflow code graph: ${meta('files')} files · ${Math.round(Number(meta('loc')) / 1000)}k LOC · ${meta('routes')} API routes · ${meta('views')} screens · ${meta('tables')} tables.`);
  say('React 19 + Vite + Tailwind 4, website only · Express 4 + Drizzle/Postgres · Gemini · better-auth · custom view stack in src/App.tsx (no router lib).');
  say('Query the graph instead of reading files: npm run graph -- <file|find|impact|routes|schema|feature|views|hot|sql>');
  say('Written map: graph/MAP.md · docs: docs/graphify.md · run `npm run graph` for the full overview.');
}

function cmdFile(input?: string): void {
  const p = needFile(input, 'file');
  const f = one<FileRow>('SELECT * FROM file WHERE path = ?', p)!;
  const feats = all<{ feature: string; preserve: number }>(
    'SELECT ff.feature, f.preserve FROM file_feature ff JOIN feature f ON f.name = ff.feature WHERE ff.file = ?', p,
  );
  say(`${f.path}`);
  say(`  ${f.area}/${f.kind} · ${f.loc} LOC · ${f.n_exports} exports · imports ${f.n_imports} · imported by ${f.n_importers}`);
  if (feats.length) say(`  features: ${feats.map((x) => x.feature + (x.preserve ? ' 🔒' : '')).join(', ')}`);
  if (f.summary) { say(''); say(`  ${f.summary}`); }

  const syms = all<{ name: string; kind: string; line: number; doc: string | null }>(
    'SELECT name, kind, line, doc FROM symbol WHERE file = ? ORDER BY line', p,
  );
  if (syms.length) {
    say(''); say(`EXPORTS (${syms.length})`);
    for (const s of syms) say(`  ${String(s.line).padStart(4)}  ${s.name.padEnd(30)} ${s.kind.padEnd(9)} ${s.doc ?? ''}`.trimEnd());
  }

  const imports = all<{ dst: string; kind: string }>(
    `SELECT dst,
            CASE WHEN SUM(kind = 'lazy') > 0 THEN 'lazy'
                 WHEN SUM(kind IN ('static', 'reexport')) > 0 THEN 'static'
                 ELSE 'type' END kind
     FROM edge WHERE src = ? GROUP BY dst ORDER BY dst`, p,
  );
  if (imports.length) {
    say(''); say(`IMPORTS (${imports.length})`);
    for (const i of imports) say(`  ${i.dst}${i.kind === 'lazy' ? '  (lazy)' : i.kind === 'type' ? '  (type)' : ''}`);
  }
  const pkgs = all<{ pkg: string }>('SELECT DISTINCT pkg FROM dep WHERE file = ? ORDER BY pkg', p);
  if (pkgs.length) say(`  packages: ${pkgs.map((x) => x.pkg).join(', ')}`);

  const importers = all<{ src: string }>('SELECT DISTINCT src FROM edge WHERE dst = ? ORDER BY src', p);
  if (importers.length) {
    say(''); say(`IMPORTED BY (${importers.length})`);
    for (const i of importers) say(`  ${i.src}`);
  }

  const rs = all<{ method: string; path: string }>('SELECT method, path FROM route WHERE file = ? ORDER BY path', p);
  if (rs.length) {
    say(''); say(`SERVES (${rs.length} routes)`);
    for (const r of rs) say(`  ${r.method.padEnd(6)} ${r.path}`);
  }
  const vs = all<{ name: string; url: string }>('SELECT name, url FROM view WHERE file = ?', p);
  if (vs.length) say(`\nRENDERS SCREEN: ${vs.map((v) => `${v.name} (${v.url})`).join(', ')}`);
}

function cmdFind(term?: string): void {
  if (!term) { console.error('Usage: npm run graph -- find <term>'); process.exit(1); }
  const like = `%${term}%`;
  let hits = 0;

  const fs_ = all<FileRow>(
    'SELECT * FROM file WHERE path LIKE ? ORDER BY n_importers DESC, path LIMIT 20', like);
  if (fs_.length) {
    say(`FILES (${fs_.length})`); hits += fs_.length;
    for (const f of fs_) say(`  ${f.path.padEnd(56)} ${f.kind.padEnd(11)} ${f.loc} LOC, ${f.n_importers} importers`);
    say('');
  }
  const syms = all<{ file: string; name: string; kind: string; line: number }>(
    'SELECT file, name, kind, line FROM symbol WHERE name LIKE ? ORDER BY name LIMIT 25', like);
  if (syms.length) {
    say(`SYMBOLS (${syms.length})`); hits += syms.length;
    for (const s of syms) say(`  ${s.name.padEnd(32)} ${s.kind.padEnd(10)} ${s.file}:${s.line}`);
    say('');
  }
  const rs = all<{ method: string; path: string; file: string; line: number }>(
    'SELECT method, path, file, line FROM route WHERE path LIKE ? ORDER BY path LIMIT 25', like);
  if (rs.length) {
    say(`ROUTES (${rs.length})`); hits += rs.length;
    for (const r of rs) say(`  ${r.method.padEnd(6)} ${r.path.padEnd(38)} ${r.file}:${r.line}`);
    say('');
  }
  const tbls = all<{ name: string; n_cols: number; preserve: number }>(
    'SELECT name, n_cols, preserve FROM tbl WHERE name LIKE ? LIMIT 10', like);
  const cols = all<{ tbl: string; name: string; type: string }>(
    'SELECT tbl, name, type FROM col WHERE name LIKE ? LIMIT 20', like);
  if (tbls.length || cols.length) {
    say(`DATABASE (${tbls.length} tables, ${cols.length} columns)`); hits += tbls.length + cols.length;
    for (const t of tbls) say(`  table  ${t.name}${t.preserve ? ' 🔒' : ''} (${t.n_cols} cols)`);
    for (const c of cols) say(`  column ${c.tbl}.${c.name} ${c.type}`);
    say('');
  }
  const vs = all<{ name: string; url: string; file: string }>(
    'SELECT name, url, file FROM view WHERE name LIKE ? OR url LIKE ? LIMIT 10', like, like);
  if (vs.length) {
    say(`SCREENS (${vs.length})`); hits += vs.length;
    for (const v of vs) say(`  ${v.name.padEnd(17)} ${(v.url ?? '').padEnd(14)} ${v.file ?? ''}`);
    say('');
  }
  if (!hits) say(`Nothing in the graph matches "${term}". It may live in content data or i18n — try ripgrep.`);
}

function transitive(startPath: string, dir: 'up' | 'down', maxDepth: number): Map<string, number> {
  const seen = new Map<string, number>();
  let frontier = [startPath];
  for (let d = 1; d <= maxDepth && frontier.length; d++) {
    const next: string[] = [];
    for (const node of frontier) {
      const rows = dir === 'up'
        ? all<{ p: string }>('SELECT DISTINCT src p FROM edge WHERE dst = ?', node)
        : all<{ p: string }>('SELECT DISTINCT dst p FROM edge WHERE src = ?', node);
      for (const r of rows) {
        if (r.p === startPath || seen.has(r.p)) continue;
        seen.set(r.p, d);
        next.push(r.p);
      }
    }
    frontier = next;
  }
  return seen;
}

function cmdDeps(input?: string, depth = 2, dir: 'up' | 'down' = 'down'): void {
  const p = needFile(input, dir === 'down' ? 'deps' : 'rdeps');
  const found = transitive(p, dir, depth);
  say(`${p}  —  ${dir === 'down' ? 'depends on' : 'is used by'} ${found.size} files (depth ${depth})`);
  say('');
  const byDepth = [...found.entries()].sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]));
  for (const [f, d] of byDepth) say(`  ${'· '.repeat(d - 1)}${f}`);
}

function cmdImpact(input?: string): void {
  const p = needFile(input, 'impact');
  const users = transitive(p, 'up', 12);
  const scope = new Set([p, ...users.keys()]);
  const list = (arr: string[]) => arr.map((s) => `    ${s}`).join('\n');

  const feats = all<{ feature: string; preserve: number; status: string; summary: string }>(
    `SELECT DISTINCT ff.feature, f.preserve, f.status, f.summary
     FROM file_feature ff JOIN feature f ON f.name = ff.feature
     WHERE ff.file IN (${[...scope].map(() => '?').join(',')})`, ...scope,
  );
  const views = all<{ name: string; url: string; file: string }>('SELECT name, url, file FROM view');
  const routes = all<{ method: string; path: string; file: string }>('SELECT method, path, file FROM route');

  const hitViews = views.filter((v) => v.file && scope.has(v.file));
  const hitRoutes = routes.filter((r) => scope.has(r.file));
  const direct = all<{ src: string }>('SELECT DISTINCT src FROM edge WHERE dst = ? ORDER BY src', p);

  say(`IMPACT OF CHANGING  ${p}`);
  say('');
  say(`  ${direct.length} direct importers · ${users.size} files transitively · ${hitViews.length} screens · ${hitRoutes.length} API routes`);
  say('');
  if (direct.length) { say('  DIRECT IMPORTERS'); say(list(direct.map((d) => d.src))); say(''); }
  if (hitViews.length) {
    say('  SCREENS AFFECTED');
    say(list(hitViews.map((v) => `${v.name} (${v.url ?? '—'}) — ${v.file}`)));
    say('');
  }
  if (hitRoutes.length) {
    say('  API ROUTES AFFECTED');
    say(list(hitRoutes.map((r) => `${r.method} ${r.path}`)));
    say('');
  }
  if (feats.length) {
    say('  FEATURES TOUCHED');
    for (const f of feats.sort((a, b) => b.preserve - a.preserve)) {
      say(`    ${f.feature}${f.preserve ? '  🔒 PRESERVE' : ''} (${f.status}) — ${f.summary}`);
    }
    say('');
  }
  if (feats.some((f) => f.preserve)) {
    say('  🔒 This change reaches PRESERVE-LIST features. CLAUDE.md: additive changes only,');
    say('     keep old behaviour intact, and ask before deleting, renaming or rewriting.');
  }
}

function cmdRoutes(filter?: string): void {
  const rows = filter
    ? all<{ method: string; path: string; file: string; line: number; auth: number; middleware: string }>(
      'SELECT * FROM route WHERE path LIKE ? OR file LIKE ? ORDER BY path, method', `%${filter}%`, `%${filter}%`)
    : all<{ method: string; path: string; file: string; line: number; auth: number; middleware: string }>(
      'SELECT * FROM route ORDER BY prefix, path, method');
  say(`${rows.length} routes${filter ? ` matching "${filter}"` : ''}   (🔓 = no requireAuth)`);
  say('');
  for (const r of rows) {
    say(`  ${r.auth ? '  ' : '🔓'} ${r.method.padEnd(6)} ${r.path.padEnd(40)} ${r.file}:${r.line}`);
  }
}

function cmdSchema(table?: string): void {
  if (!table) {
    say(`${all('SELECT 1 FROM tbl').length} tables in backend/src/db/schema.ts   (🔒 = PRESERVE LIST — live user data)`);
    say('');
    for (const t of all<{ name: string; sym: string; n_cols: number; preserve: number; line: number }>(
      'SELECT * FROM tbl ORDER BY preserve DESC, name')) {
      say(`  ${t.preserve ? '🔒' : '  '} ${t.name.padEnd(24)} ${String(t.n_cols).padStart(3)} cols   ${t.sym}  (schema.ts:${t.line})`);
    }
    say('');
    say('  npm run graph -- schema srs_item   for columns');
    return;
  }
  const t = one<{ name: string; sym: string; line: number; preserve: number }>(
    'SELECT * FROM tbl WHERE name = ? OR sym = ?', table, table);
  if (!t) { console.error(`No table "${table}".`); process.exit(1); }
  say(`${t.name}${t.preserve ? '  🔒 PRESERVE LIST — additive migrations only, never reset' : ''}`);
  say(`  Drizzle export: ${t.sym} · backend/src/db/schema.ts:${t.line}`);
  say('');
  for (const c of all<{ name: string; sym: string; type: string; required: number; refs: string | null }>(
    'SELECT * FROM col WHERE tbl = ? ORDER BY rowid', t.name)) {
    say(`  ${c.name.padEnd(22)} ${c.type.padEnd(14)} ${c.required ? 'NOT NULL' : '        '} ${c.refs ? `→ ${c.refs}` : ''}`.trimEnd());
  }
  const refs = all<{ tbl: string; name: string }>(
    'SELECT tbl, name FROM col WHERE refs LIKE ?', `${t.sym}.%`);
  if (refs.length) {
    say('');
    say(`  Referenced by: ${refs.map((r) => `${r.tbl}.${r.name}`).join(', ')}`);
  }
}

function cmdFeature(name?: string): void {
  if (!name) {
    for (const f of all<{ name: string; status: string; preserve: number; phase: string | null; summary: string; n: number }>(
      `SELECT f.*, COUNT(ff.file) n FROM feature f LEFT JOIN file_feature ff ON ff.feature = f.name
       GROUP BY f.name ORDER BY n DESC`)) {
      say(`${f.name}${f.preserve ? ' 🔒' : ''}  (${f.n} files, ${f.status}${f.phase ? `, phase ${f.phase}` : ''})`);
      say(`  ${f.summary}`);
    }
    return;
  }
  const f = one<{ name: string; status: string; preserve: number; phase: string | null; summary: string }>(
    'SELECT * FROM feature WHERE name = ?', name);
  if (!f) {
    const names = all<{ name: string }>('SELECT name FROM feature ORDER BY name').map((r) => r.name);
    console.error(`No feature "${name}". Known: ${names.join(', ')}`);
    process.exit(1);
  }
  say(`${f.name}${f.preserve ? '  🔒 PRESERVE LIST' : ''}  ·  ${f.status}${f.phase ? `  ·  phase ${f.phase}` : ''}`);
  say(`${f.summary}`);
  say('');
  for (const area of ['app', 'server', 'tooling']) {
    const rows = all<FileRow>(
      `SELECT fi.* FROM file fi JOIN file_feature ff ON ff.file = fi.path
       WHERE ff.feature = ? AND fi.area = ? ORDER BY fi.kind, fi.path`, f.name, area);
    if (!rows.length) continue;
    say(`${area.toUpperCase()} (${rows.length})`);
    for (const r of rows) say(`  ${r.path.padEnd(58)} ${r.kind.padEnd(11)} ${String(r.loc).padStart(5)} LOC`);
    say('');
  }
  const routes = all<{ method: string; path: string }>(
    `SELECT DISTINCT r.method, r.path FROM route r JOIN file_feature ff ON ff.file = r.file
     WHERE ff.feature = ? ORDER BY r.path`, f.name);
  if (routes.length) {
    say(`API (${routes.length})`);
    for (const r of routes) say(`  ${r.method.padEnd(6)} ${r.path}`);
    say('');
  }
  const views = all<{ name: string; url: string }>(
    `SELECT DISTINCT v.name, v.url FROM view v JOIN file_feature ff ON ff.file = v.file
     WHERE ff.feature = ?`, f.name);
  if (views.length) say(`SCREENS: ${views.map((v) => `${v.name} (${v.url ?? '—'})`).join(', ')}`);
}

function cmdViews(): void {
  type V = {
    name: string; url: string; component: string; file: string;
    restorable: number; fallback: string; section: string; parent: string; rail: number;
  };
  const rows = all<V>('SELECT * FROM view ORDER BY section, rail DESC, name');
  const sections = ['heute', 'lernen', 'sprechen', 'du'];

  for (const section of sections) {
    const inSection = rows.filter((v) => v.section === section);
    if (inSection.length === 0) continue;
    say('');
    say(section.toUpperCase());
    for (const v of inSection) {
      const mark = v.rail ? '▸' : ' ';
      say(`  ${mark} ${v.name.padEnd(18)} ${(v.url ?? '—').padEnd(15)} ${v.file ?? '—'}`);
      const notes: string[] = [];
      if (v.parent) notes.push(`back → ${v.parent}`);
      if (!v.restorable) notes.push(`cold load → ${v.fallback ?? 'dashboard'}`);
      if (notes.length) say(`  ${' '.repeat(20)} ${notes.join(' · ')}`);
    }
  }

  const orphans = rows.filter((v) => !v.section);
  if (orphans.length) {
    say('');
    say('NO SECTION — not declared in viewRegistry.ts');
    for (const v of orphans) say(`    ${v.name.padEnd(18)} ${v.file ?? '—'}`);
  }

  say('');
  say('▸ = listed in the desktop sidebar. Section and parent come from');
  say('src/lib/navigation/viewRegistry.ts, which is the only place a view is declared.');
}

function cmdHot(): void {
  say('MOST DEPENDED-ON FILES — a change here ripples widest');
  for (const r of all<{ path: string; n_importers: number; kind: string; loc: number }>(
    'SELECT path, n_importers, kind, loc FROM file ORDER BY n_importers DESC LIMIT 25')) {
    say(`  ${String(r.n_importers).padStart(3)} importers  ${r.path.padEnd(52)} ${r.kind} ${r.loc} LOC`);
  }
  say('');
  say('BIGGEST FILES');
  for (const r of all<{ path: string; loc: number }>(
    "SELECT path, loc FROM file WHERE kind NOT IN ('content','test') ORDER BY loc DESC LIMIT 15")) {
    say(`  ${String(r.loc).padStart(5)} LOC  ${r.path}`);
  }
}

function cmdSql(sql?: string): void {
  if (!sql) { console.error('Usage: npm run graph -- sql "SELECT ..."'); process.exit(1); }
  if (!/^\s*(select|with|explain|pragma)\b/i.test(sql)) {
    console.error('Only read queries are allowed (SELECT / WITH / EXPLAIN / PRAGMA).');
    process.exit(1);
  }
  let rows: Record<string, unknown>[];
  try { rows = db.prepare(sql).all() as Record<string, unknown>[]; }
  catch (err) { console.error(`SQL error: ${(err as Error).message}`); process.exit(1); }
  if (!rows.length) { say('(no rows)'); return; }
  const cols = Object.keys(rows[0]);
  const w = cols.map((c) => Math.min(60, Math.max(c.length, ...rows.map((r) => String(r[c] ?? '').length))));
  say(cols.map((c, i) => c.padEnd(w[i])).join('  '));
  say(w.map((n) => '─'.repeat(n)).join('  '));
  for (const r of rows) say(cols.map((c, i) => String(r[c] ?? '').slice(0, 60).padEnd(w[i])).join('  '));
  say('');
  say(`${rows.length} rows`);
}

function cmdHelp(): void {
  say('Graphify — the Deutschflow codebase as a queryable graph.');
  say('');
  say('  npm run graph                      overview: areas, screens, API, features');
  say('  npm run graph -- file <name>       one file: purpose, exports, imports, importers');
  say('  npm run graph -- find <term>       files, symbols, routes, columns, screens matching');
  say('  npm run graph -- impact <name>     blast radius: importers, screens, routes, PRESERVE flags');
  say('  npm run graph -- deps <name>       what it depends on        (--depth N, default 2)');
  say('  npm run graph -- rdeps <name>      what depends on it        (--depth N, default 2)');
  say('  npm run graph -- routes [filter]   the backend HTTP surface');
  say('  npm run graph -- schema [table]    Postgres tables and columns');
  say('  npm run graph -- feature [name]    everything behind a feature');
  say('  npm run graph -- views             the AppView stack');
  say('  npm run graph -- hot               most depended-on and biggest files');
  say('  npm run graph -- sql "SELECT ..."  anything else (read-only)');
  say('');
  say('  npm run graph:build                rebuild (also happens automatically when stale)');
  say('');
  say('Schema: graph/schema.sql · features: graph/features.json · written map: graph/MAP.md');
}

// ── Dispatch ─────────────────────────────────────────────────────────────────

const argv = process.argv.slice(2);
const depthFlag = argv.findIndex((a) => a === '--depth');
const depth = depthFlag >= 0 ? Number(argv[depthFlag + 1]) || 2 : 2;
const args = argv.filter((a, i) => a !== '--depth' && !(depthFlag >= 0 && i === depthFlag + 1));
const [cmd, ...rest] = args;

/** Git Bash rewrites a leading-slash argument such as `/api/srs` into
 *  `C:/Program Files/Git/api/srs`. Undo that so route filters behave the same
 *  in every shell. */
function unmangle(s: string): string {
  if (!/^[A-Za-z]:[\\/]/.test(s)) return s;
  const posix = s.replace(/\\/g, '/');
  const i = posix.indexOf('/Git/');
  return i >= 0 && !fs.existsSync(s) ? posix.slice(i + 4) : s;
}

const arg = rest.length ? unmangle(rest.join(' ').trim()) || undefined : undefined;

switch ((cmd ?? '').toLowerCase()) {
  case '': case 'map': case 'overview': cmdOverview(); break;
  case 'brief': cmdBrief(); break;
  case 'file': case 'f': cmdFile(arg); break;
  case 'find': case 'search': cmdFind(arg); break;
  case 'impact': case 'blast': cmdImpact(arg); break;
  case 'deps': cmdDeps(arg, depth, 'down'); break;
  case 'rdeps': case 'users': cmdDeps(arg, depth, 'up'); break;
  case 'routes': case 'api': cmdRoutes(arg); break;
  case 'schema': case 'db': cmdSchema(arg); break;
  case 'feature': case 'features': cmdFeature(arg); break;
  case 'views': case 'screens': cmdViews(); break;
  case 'hot': cmdHot(); break;
  case 'sql': cmdSql(arg); break;
  case 'help': case '--help': case '-h': cmdHelp(); break;
  default:
    console.error(`Unknown command "${cmd}".`);
    cmdHelp(); flush(); process.exit(1);
}

flush();
