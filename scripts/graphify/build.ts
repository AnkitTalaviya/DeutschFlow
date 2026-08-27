/**
 * Graphify — build a queryable graph of this codebase.
 *
 *   npm run graph:build
 *
 * Reads every .ts/.tsx file under src/, backend/src/ and scripts/ with the
 * TypeScript compiler API (already a devDependency — no new packages), and
 * writes what it finds into graph/db/graph.db:
 *
 *   files + exported symbols + resolved import edges
 *   the backend HTTP surface (method, mounted path, auth, middleware)
 *   the frontend view stack (AppView → URL → component → file)
 *   the Postgres schema (tables, columns, foreign keys, PRESERVE flags)
 *   the curated feature map from graph/features.json
 *
 * It also renders graph/MAP.md — a compact, committed snapshot of the same
 * thing, so the map is readable without running anything.
 *
 * Structure only. No user data, ever.
 */
import ts from 'typescript';
import { DatabaseSync } from 'node:sqlite';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const DB_FILE = path.join(ROOT, 'graph', 'db', 'graph.db');
const SCHEMA_FILE = path.join(ROOT, 'graph', 'schema.sql');
const FEATURES_FILE = path.join(ROOT, 'graph', 'features.json');
const MAP_FILE = path.join(ROOT, 'graph', 'MAP.md');

const SCAN_ROOTS = ['src', 'backend/src', 'scripts'];
const SKIP = /(^|\/)(node_modules|dist|build|__pycache__|\.git)(\/|$)/;
const EXT = new Set(['.ts', '.tsx']);

const q = (s: string) => s.split(path.sep).join('/');

// ── Collect files ────────────────────────────────────────────────────────────

function walk(dirRel: string, out: string[]): void {
  const abs = path.join(ROOT, dirRel);
  if (!fs.existsSync(abs)) return;
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = `${dirRel}/${entry.name}`;
    if (SKIP.test(rel)) continue;
    if (entry.isDirectory()) walk(rel, out);
    else if (EXT.has(path.extname(entry.name))) out.push(rel);
  }
}

const files: string[] = [];
for (const root of SCAN_ROOTS) walk(root, files);
files.sort();
const fileSet = new Set(files);

// ── Classify ─────────────────────────────────────────────────────────────────

const ENTRIES = new Set([
  'src/App.tsx', 'src/main.tsx', 'backend/src/index.ts', 'backend/src/worker.ts',
]);

const KIND_RULES: [RegExp, string][] = [
  [/^backend\/src\/routes\//, 'route'],
  [/^backend\/src\/middleware\//, 'middleware'],
  [/^backend\/src\/db\//, 'db'],
  [/^backend\/src\/jobs\//, 'job'],
  [/^backend\/src\/(content|data)\//, 'content'],
  [/^backend\/src\/lib\//, 'server-lib'],
  [/^backend\/src\/auth\.ts$/, 'server-lib'],
  [/^src\/components\/ui\//, 'ui'],
  [/^src\/components\//, 'component'],
  [/^src\/hooks\//, 'hook'],
  [/^src\/context\//, 'context'],
  [/^src\/lib\/api\//, 'api-client'],
  [/^src\/lib\//, 'lib'],
  [/^src\/data\//, 'content'],
  [/^src\/locales\//, 'i18n'],
  [/^src\/plugins\//, 'plugin'],
  [/^src\/(types|constants)/, 'types'],
  [/^scripts\//, 'tooling'],
];

function classify(p: string): { area: string; kind: string } {
  const area = p.startsWith('backend/') ? 'server' : p.startsWith('scripts/') ? 'tooling' : 'app';
  if (/(^|\/)__tests__\//.test(p) || /\.(test|spec)\.tsx?$/.test(p)) return { area, kind: 'test' };
  if (ENTRIES.has(p)) return { area, kind: 'entry' };
  for (const [re, kind] of KIND_RULES) if (re.test(p)) return { area, kind };
  return { area, kind: 'other' };
}

// ── Parse ────────────────────────────────────────────────────────────────────

type ImportRec = { spec: string; kind: string; line: number; names: string[] };
type SymbolRec = { name: string; kind: string; line: number; doc: string | null };
type Parsed = {
  path: string; text: string; sf: ts.SourceFile;
  loc: number; bytes: number; summary: string | null;
  imports: ImportRec[]; symbols: SymbolRec[];
};

function cleanComment(raw: string): string {
  return raw
    .replace(/^\/\*\*?/, '').replace(/\*\/$/, '')
    .split('\n')
    .map((l) => l.replace(/^\s*\*\s?/, '').replace(/^\s*\/\/\s?/, ''))
    .join(' ')
    .replace(/[─━=]{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function headerSummary(text: string): string | null {
  const ranges = ts.getLeadingCommentRanges(text, 0);
  if (!ranges?.length) return null;
  const joined = cleanComment(ranges.map((r) => text.slice(r.pos, r.end)).join('\n'));
  if (joined.length < 12) return null;
  if (joined.length <= 240) return joined;
  const cut = joined.slice(0, 240);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return (stop > 80 ? cut.slice(0, stop + 1) : cut) + ' …';
}

function jsDocOf(node: ts.Node): string | null {
  const docs = (node as unknown as { jsDoc?: { comment?: unknown }[] }).jsDoc;
  const c = docs?.[0]?.comment;
  const raw = typeof c === 'string'
    ? c
    : Array.isArray(c) ? c.map((p: { text?: string }) => p.text ?? '').join('') : '';
  const one = raw.replace(/\s+/g, ' ').trim();
  if (!one) return null;
  return one.length > 160 ? one.slice(0, 157) + '…' : one;
}

function symbolKind(name: string, file: string, node: ts.Node): string {
  if (ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) return 'type';
  if (ts.isEnumDeclaration(node)) return 'enum';
  if (ts.isClassDeclaration(node)) return 'class';
  if (/^use[A-Z]/.test(name)) return 'hook';
  if (/^[A-Z]/.test(name) && file.endsWith('.tsx')) return 'component';
  if (ts.isFunctionDeclaration(node)) return 'function';
  return 'const';
}

function parseFile(rel: string): Parsed | null {
  const abs = path.join(ROOT, rel);
  let text: string;
  try { text = fs.readFileSync(abs, 'utf8'); } catch { return null; }
  const sf = ts.createSourceFile(
    rel, text, ts.ScriptTarget.Latest, true,
    rel.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const lineOf = (n: ts.Node) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;

  const imports: ImportRec[] = [];
  const symbols: SymbolRec[] = [];

  const addImport = (spec: string, kind: string, node: ts.Node, names: string[] = []) =>
    imports.push({ spec, kind, line: lineOf(node), names });

  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const clause = node.importClause;
      const names: string[] = [];
      if (clause?.name) names.push(clause.name.text);
      if (clause?.namedBindings) {
        if (ts.isNamespaceImport(clause.namedBindings)) names.push(clause.namedBindings.name.text);
        else for (const el of clause.namedBindings.elements) names.push(el.name.text);
      }
      addImport(node.moduleSpecifier.text, clause?.isTypeOnly ? 'type' : 'static', node, names);
    } else if (ts.isExportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      addImport(node.moduleSpecifier.text, 'reexport', node);
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] && ts.isStringLiteral(node.arguments[0])
    ) {
      addImport((node.arguments[0] as ts.StringLiteral).text, 'lazy', node);
    }
    ts.forEachChild(node, visit);
  };
  ts.forEachChild(sf, visit);

  for (const stmt of sf.statements) {
    const exported = (n: ts.Node) =>
      !!(ts.getCombinedModifierFlags(n as ts.Declaration) & ts.ModifierFlags.Export);
    if (ts.isVariableStatement(stmt)) {
      if (!exported(stmt.declarationList.declarations[0])) continue;
      for (const decl of stmt.declarationList.declarations) {
        if (!ts.isIdentifier(decl.name)) continue;
        symbols.push({
          name: decl.name.text,
          kind: symbolKind(decl.name.text, rel, decl.initializer ?? decl),
          line: lineOf(decl),
          doc: jsDocOf(stmt),
        });
      }
    } else if (
      (ts.isFunctionDeclaration(stmt) || ts.isClassDeclaration(stmt) ||
       ts.isInterfaceDeclaration(stmt) || ts.isTypeAliasDeclaration(stmt) ||
       ts.isEnumDeclaration(stmt)) && stmt.name && exported(stmt)
    ) {
      symbols.push({
        name: stmt.name.text,
        kind: symbolKind(stmt.name.text, rel, stmt),
        line: lineOf(stmt),
        doc: jsDocOf(stmt),
      });
    }
  }

  return {
    path: rel, text, sf,
    loc: text.split('\n').length,
    bytes: Buffer.byteLength(text),
    summary: headerSummary(text),
    imports, symbols,
  };
}

const parsed = new Map<string, Parsed>();
for (const rel of files) {
  const p = parseFile(rel);
  if (p) parsed.set(rel, p);
}

// ── Resolve import specifiers to repo-relative files ─────────────────────────

function resolveSpec(from: string, spec: string): string | null {
  let s = spec.replace(/\?[a-z].*$/i, '');           // vite ?url / ?raw suffixes
  let base: string;
  if (s.startsWith('.')) base = q(path.posix.normalize(path.posix.join(path.posix.dirname(from), s)));
  else if (s.startsWith('@/')) base = s.slice(2);     // tsconfig alias: @/* → repo root
  else return null;

  const candidates: string[] = [];
  // backend compiles with Node16 resolution, so its imports carry a .js extension
  if (/\.jsx?$/.test(base)) candidates.push(base.replace(/\.jsx?$/, '.ts'), base.replace(/\.jsx?$/, '.tsx'));
  candidates.push(base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`);
  for (const c of candidates) if (fileSet.has(c)) return c;
  return null;
}

function pkgOf(spec: string): string | null {
  if (spec.startsWith('.') || spec.startsWith('@/') || spec.startsWith('node:')) return null;
  const parts = spec.split('/');
  return spec.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
}

type Edge = { src: string; dst: string; spec: string; kind: string; line: number };
const edges: Edge[] = [];
const deps: { file: string; pkg: string; kind: string }[] = [];
const importedFileByLocal = new Map<string, Map<string, string>>(); // file → local ident → target file

for (const p of parsed.values()) {
  const locals = new Map<string, string>();
  for (const imp of p.imports) {
    const dst = resolveSpec(p.path, imp.spec);
    if (dst && dst !== p.path) {
      edges.push({ src: p.path, dst, spec: imp.spec, kind: imp.kind, line: imp.line });
      for (const n of imp.names) locals.set(n, dst);
    } else if (!dst) {
      const pkg = pkgOf(imp.spec);
      if (pkg) deps.push({ file: p.path, pkg, kind: imp.kind });
    }
  }
  importedFileByLocal.set(p.path, locals);
}

const importerCount = new Map<string, Set<string>>();
for (const e of edges) {
  if (!importerCount.has(e.dst)) importerCount.set(e.dst, new Set());
  importerCount.get(e.dst)!.add(e.src);
}

// ── Backend HTTP surface ─────────────────────────────────────────────────────

type Route = {
  method: string; path: string; prefix: string; file: string;
  line: number; auth: number; middleware: string;
};
const routes: Route[] = [];
const METHODS = new Set(['get', 'post', 'put', 'patch', 'delete', 'all']);

function extractRoutes(): void {
  const entry = parsed.get('backend/src/index.ts');
  if (!entry) return;
  const locals = importedFileByLocal.get(entry.path) ?? new Map();
  const mounts: { prefix: string; file: string }[] = [];
  // Rate limiters are mounted by path prefix in index.ts, not per route — so a
  // route only shows its real protection once these are folded back in.
  const limiters: { prefix: string; name: string }[] = [];

  const visitMount = (node: ts.Node): void => {
    if (
      ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
      ts.isIdentifier(node.expression.expression) && node.expression.expression.text === 'app' &&
      node.expression.name.text === 'use' &&
      node.arguments[0] && ts.isStringLiteral(node.arguments[0])
    ) {
      const prefix = (node.arguments[0] as ts.StringLiteral).text;
      let mounted = false;
      for (let i = node.arguments.length - 1; i >= 1; i--) {
        const arg = node.arguments[i];
        if (ts.isIdentifier(arg)) {
          const target = locals.get(arg.text);
          if (target?.includes('/routes/')) { mounts.push({ prefix, file: target }); mounted = true; break; }
        }
      }
      if (!mounted) {
        for (const arg of node.arguments.slice(1)) {
          if (ts.isIdentifier(arg) && /limit/i.test(arg.text)) limiters.push({ prefix, name: arg.text });
        }
      }
    }
    ts.forEachChild(node, visitMount);
  };
  ts.forEachChild(entry.sf, visitMount);

  for (const { prefix, file } of mounts) {
    const rp = parsed.get(file);
    if (!rp) continue;
    const lineOf = (n: ts.Node) => rp.sf.getLineAndCharacterOfPosition(n.getStart(rp.sf)).line + 1;
    const visitRoute = (node: ts.Node): void => {
      if (
        ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
        ts.isIdentifier(node.expression.expression) &&
        /^(router|r)$/.test(node.expression.expression.text) &&
        METHODS.has(node.expression.name.text) &&
        node.arguments[0] && ts.isStringLiteral(node.arguments[0])
      ) {
        const sub = (node.arguments[0] as ts.StringLiteral).text;
        const mw = node.arguments.slice(1)
          .filter(ts.isIdentifier).map((a) => (a as ts.Identifier).text);
        const chained = node.arguments.slice(1)
          .filter(ts.isCallExpression)
          .map((a) => (ts.isIdentifier((a as ts.CallExpression).expression)
            ? ((a as ts.CallExpression).expression as ts.Identifier).text : ''))
          .filter(Boolean);
        const all = [...mw, ...chained];
        const full = sub === '/' ? prefix : prefix + (sub.startsWith('/') ? sub : `/${sub}`);
        routes.push({
          method: node.expression.name.text.toUpperCase(),
          path: full, prefix, file, line: lineOf(node),
          auth: all.some((m) => /requireAuth|requireAdmin/.test(m)) ? 1 : 0,
          middleware: all.join(','),
        });
      }
      ts.forEachChild(node, visitRoute);
    };
    ts.forEachChild(rp.sf, visitRoute);
  }

  for (const r of routes) {
    const guards = limiters
      .filter((l) => r.path === l.prefix || r.path.startsWith(`${l.prefix}/`))
      .map((l) => l.name);
    if (guards.length) r.middleware = [r.middleware, ...guards].filter(Boolean).join(',');
  }
}
extractRoutes();

// ── Frontend view stack ──────────────────────────────────────────────────────

type ViewRec = {
  name: string; url: string | null; component: string | null;
  file: string | null; restorable: number; fallback: string | null;
  section: string | null; parent: string | null; rail: number;
};
const views: ViewRec[] = [];

function objectEntries(obj: ts.ObjectLiteralExpression): [string, string][] {
  const out: [string, string][] = [];
  for (const p of obj.properties) {
    if (!ts.isPropertyAssignment(p)) continue;
    const key = ts.isStringLiteral(p.name) || ts.isIdentifier(p.name) ? p.name.text : null;
    const val = ts.isStringLiteral(p.initializer) ? p.initializer.text : null;
    if (key && val) out.push([key, val]);
  }
  return out;
}

function findDecl(sf: ts.SourceFile, name: string): ts.VariableDeclaration | null {
  let found: ts.VariableDeclaration | null = null;
  const visit = (n: ts.Node): void => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === name) found = n;
    if (!found) ts.forEachChild(n, visit);
  };
  ts.forEachChild(sf, visit);
  return found;
}

function unwrap(node: ts.Node | undefined): ts.Node | undefined {
  let n = node;
  while (n && (ts.isAsExpression(n) || ts.isParenthesizedExpression(n) || ts.isTypeAssertionExpression(n))) {
    n = n.expression;
  }
  return n;
}

/** Read one `key: <literal>` off an object literal, if it is there. */
function propValue(obj: ts.ObjectLiteralExpression, key: string): ts.Expression | null {
  for (const p of obj.properties) {
    if (!ts.isPropertyAssignment(p)) continue;
    const name = ts.isStringLiteral(p.name) || ts.isIdentifier(p.name) ? p.name.text : null;
    if (name === key) return p.initializer;
  }
  return null;
}

function extractViews(): void {
  // Source of truth is viewRegistry.ts. routes.ts used to hold the literals,
  // but it derives them now, so parsing it would silently yield zero views —
  // and CLAUDE.md tells every agent to trust this graph.
  const reg = parsed.get('src/lib/navigation/viewRegistry.ts');
  const app = parsed.get('src/App.tsx');
  const urls = new Map<string, string>();
  const restorable = new Set<string>();
  const fallbacks = new Map<string, string>();
  const sections = new Map<string, string>();
  const parents = new Map<string, string>();
  const rails = new Set<string>();

  if (reg) {
    const viewsDecl = unwrap(findDecl(reg.sf, 'VIEWS')?.initializer);
    if (viewsDecl && ts.isObjectLiteralExpression(viewsDecl)) {
      for (const prop of viewsDecl.properties) {
        if (!ts.isPropertyAssignment(prop)) continue;
        const name = ts.isStringLiteral(prop.name) || ts.isIdentifier(prop.name) ? prop.name.text : null;
        const meta = unwrap(prop.initializer);
        if (!name || !meta || !ts.isObjectLiteralExpression(meta)) continue;

        const str = (key: string) => {
          const v = propValue(meta, key);
          return v && ts.isStringLiteral(v) ? v.text : null;
        };

        const path = str('path');
        if (path) urls.set(name, path);
        const section = str('section');
        if (section) sections.set(name, section);
        const parent = str('parent');
        if (parent) parents.set(name, parent);
        const fallback = str('coldFallback');
        if (fallback) fallbacks.set(name, fallback);
        if (propValue(meta, 'restorable')?.kind === ts.SyntaxKind.TrueKeyword) restorable.add(name);
        if (propValue(meta, 'rail')?.kind === ts.SyntaxKind.TrueKeyword) rails.add(name);
      }
    }
  }

  // component name → file, from App.tsx's lazy() imports and static imports
  const compFile = new Map<string, string>();
  if (app) {
    for (const [local, target] of importedFileByLocal.get(app.path) ?? []) compFile.set(local, target);
    const visit = (n: ts.Node): void => {
      if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) {
        let spec: string | null = null;
        const findDyn = (x: ts.Node): void => {
          if (
            ts.isCallExpression(x) && x.expression.kind === ts.SyntaxKind.ImportKeyword &&
            x.arguments[0] && ts.isStringLiteral(x.arguments[0])
          ) spec = (x.arguments[0] as ts.StringLiteral).text;
          if (!spec) ts.forEachChild(x, findDyn);
        };
        findDyn(n.initializer);
        if (spec) {
          const target = resolveSpec(app.path, spec);
          if (target) compFile.set(n.name.text, target);
        }
      }
      ts.forEachChild(n, visit);
    };
    ts.forEachChild(app.sf, visit);
  }

  // renderView() switch: case label(s) → first JSX element rendered
  const viewComponent = new Map<string, string>();
  if (app) {
    const visit = (n: ts.Node): void => {
      if (ts.isSwitchStatement(n)) {
        let pending: string[] = [];
        for (const clause of n.caseBlock.clauses) {
          if (ts.isCaseClause(clause) && ts.isStringLiteral(clause.expression)) {
            pending.push(clause.expression.text);
            if (clause.statements.length === 0) continue;
            let tag: string | null = null;
            const findJsx = (x: ts.Node): void => {
              if (tag) return;
              if (ts.isJsxSelfClosingElement(x) || ts.isJsxOpeningElement(x)) {
                const t = x.tagName.getText(app.sf);
                if (/^[A-Z]/.test(t)) tag = t;
              }
              ts.forEachChild(x, findJsx);
            };
            for (const s of clause.statements) findJsx(s);
            if (tag) for (const v of pending) viewComponent.set(v, tag);
            pending = [];
          }
        }
      }
      ts.forEachChild(n, visit);
    };
    ts.forEachChild(app.sf, visit);
  }

  const names = new Set<string>([...urls.keys(), ...viewComponent.keys()]);
  for (const name of [...names].sort()) {
    const comp = viewComponent.get(name) ?? null;
    views.push({
      name,
      url: urls.get(name) ?? null,
      component: comp,
      file: comp ? compFile.get(comp) ?? null : null,
      restorable: restorable.has(name) ? 1 : 0,
      fallback: fallbacks.get(name) ?? null,
      section: sections.get(name) ?? null,
      parent: parents.get(name) ?? null,
      rail: rails.has(name) ? 1 : 0,
    });
  }
}
extractViews();

// ── Postgres schema (Drizzle) ────────────────────────────────────────────────

type TableRec = { name: string; sym: string; file: string; line: number; nCols: number; preserve: number };
type ColRec = { tbl: string; name: string; sym: string; type: string; notnull: number; refs: string | null };
const tables: TableRec[] = [];
const columns: ColRec[] = [];

const featuresDoc = JSON.parse(fs.readFileSync(FEATURES_FILE, 'utf8')) as {
  preserveTables: string[];
  features: { name: string; summary: string; status: string; preserve?: boolean; phase?: string; globs: string[] }[];
};
const preserveTables = new Set(featuresDoc.preserveTables);

function extractTables(): void {
  const schema = parsed.get('backend/src/db/schema.ts');
  if (!schema) return;
  const sf = schema.sf;
  const lineOf = (n: ts.Node) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;

  for (const stmt of sf.statements) {
    if (!ts.isVariableStatement(stmt)) continue;
    for (const decl of stmt.declarationList.declarations) {
      const init = unwrap(decl.initializer);
      if (!init || !ts.isCallExpression(init) || !ts.isIdentifier(init.expression)) continue;
      if (init.expression.text !== 'pgTable') continue;
      const nameArg = init.arguments[0];
      const colsArg = init.arguments[1];
      if (!nameArg || !ts.isStringLiteral(nameArg)) continue;
      const tableName = nameArg.text;
      const sym = ts.isIdentifier(decl.name) ? decl.name.text : tableName;

      let n = 0;
      if (colsArg && ts.isObjectLiteralExpression(colsArg)) {
        for (const prop of colsArg.properties) {
          if (!ts.isPropertyAssignment(prop)) continue;
          const propName = ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name) ? prop.name.text : null;
          if (!propName) continue;

          // Walk the builder chain down to its base call: text('user_id')...
          const chain: string[] = [];
          let cur: ts.Node = prop.initializer;
          let baseCall: ts.CallExpression | null = null;
          while (ts.isCallExpression(cur)) {
            if (ts.isPropertyAccessExpression(cur.expression)) {
              chain.push(cur.expression.name.text);
              if (cur.expression.name.text === 'references' && cur.arguments[0]) {
                chain.push(`refs:${cur.arguments[0].getText(sf).replace(/\s+/g, '')}`);
              }
              cur = cur.expression.expression;
            } else { baseCall = cur; break; }
          }
          if (!baseCall || !ts.isIdentifier(baseCall.expression)) continue;
          const type = baseCall.expression.text;
          const colArg = baseCall.arguments[0];
          const colName = colArg && ts.isStringLiteral(colArg) ? colArg.text : propName;
          const refsEntry = chain.find((c) => c.startsWith('refs:'));
          const refs = refsEntry
            ? refsEntry.slice(5).replace(/^\(\)=>/, '').replace(/,\{.*$/, '')
            : null;
          columns.push({
            tbl: tableName, name: colName, sym: propName, type,
            notnull: chain.includes('notNull') || chain.includes('primaryKey') ? 1 : 0,
            refs,
          });
          n++;
        }
      }
      tables.push({
        name: tableName, sym, file: schema.path, line: lineOf(decl), nCols: n,
        preserve: preserveTables.has(tableName) ? 1 : 0,
      });
    }
  }
}
extractTables();

// ── Feature map ──────────────────────────────────────────────────────────────

function globToRe(glob: string): RegExp {
  let out = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*' && glob[i + 2] === '/') { out += '(?:.*/)?'; i += 2; }
      else if (glob[i + 1] === '*') { out += '.*'; i += 1; }
      else out += '[^/]*';
    } else if ('.+^${}()|[]\\?'.includes(c)) {
      out += '\\' + c;
    } else {
      out += c;
    }
  }
  return new RegExp(`^${out}$`);
}

const fileFeature: { file: string; feature: string }[] = [];
for (const feat of featuresDoc.features) {
  const res = feat.globs.map(globToRe);
  for (const f of files) if (res.some((re) => re.test(f))) fileFeature.push({ file: f, feature: feat.name });
}

// ── Write the database ───────────────────────────────────────────────────────

fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
fs.rmSync(DB_FILE, { force: true });
fs.rmSync(`${DB_FILE}-wal`, { force: true });
fs.rmSync(`${DB_FILE}-shm`, { force: true });

const db = new DatabaseSync(DB_FILE);
db.exec(fs.readFileSync(SCHEMA_FILE, 'utf8'));
db.exec('BEGIN');

const insFile = db.prepare(
  'INSERT INTO file (path, area, kind, loc, bytes, summary, n_exports, n_imports, n_importers) VALUES (?,?,?,?,?,?,?,?,?)',
);
for (const p of parsed.values()) {
  const { area, kind } = classify(p.path);
  insFile.run(
    p.path, area, kind, p.loc, p.bytes, p.summary,
    p.symbols.length,
    edges.filter((e) => e.src === p.path).length,
    importerCount.get(p.path)?.size ?? 0,
  );
}

const insSym = db.prepare('INSERT OR IGNORE INTO symbol (file, name, kind, line, doc) VALUES (?,?,?,?,?)');
for (const p of parsed.values()) {
  for (const s of p.symbols) insSym.run(p.path, s.name, s.kind, s.line, s.doc);
}

const insEdge = db.prepare('INSERT INTO edge (src, dst, spec, kind, line) VALUES (?,?,?,?,?)');
for (const e of edges) insEdge.run(e.src, e.dst, e.spec, e.kind, e.line);

const insDep = db.prepare('INSERT OR IGNORE INTO dep (file, pkg, kind) VALUES (?,?,?)');
for (const d of deps) insDep.run(d.file, d.pkg, d.kind);

const insRoute = db.prepare(
  'INSERT INTO route (method, path, prefix, file, line, auth, middleware) VALUES (?,?,?,?,?,?,?)',
);
for (const r of routes) insRoute.run(r.method, r.path, r.prefix, r.file, r.line, r.auth, r.middleware);

const insView = db.prepare(
  'INSERT OR REPLACE INTO view (name, url, component, file, restorable, fallback, section, parent, rail) VALUES (?,?,?,?,?,?,?,?,?)',
);
for (const v of views) {
  insView.run(v.name, v.url, v.component, v.file, v.restorable, v.fallback, v.section, v.parent, v.rail);
}

const insTbl = db.prepare('INSERT OR REPLACE INTO tbl (name, sym, file, line, n_cols, preserve) VALUES (?,?,?,?,?,?)');
for (const t of tables) insTbl.run(t.name, t.sym, t.file, t.line, t.nCols, t.preserve);

const insCol = db.prepare('INSERT OR REPLACE INTO col (tbl, name, sym, type, required, refs) VALUES (?,?,?,?,?,?)');
for (const c of columns) insCol.run(c.tbl, c.name, c.sym, c.type, c.notnull, c.refs);

const insFeat = db.prepare('INSERT OR REPLACE INTO feature (name, summary, status, preserve, phase) VALUES (?,?,?,?,?)');
for (const f of featuresDoc.features) {
  insFeat.run(f.name, f.summary, f.status, f.preserve ? 1 : 0, f.phase ?? null);
}

const insFF = db.prepare('INSERT OR IGNORE INTO file_feature (file, feature) VALUES (?,?)');
for (const ff of fileFeature) insFF.run(ff.file, ff.feature);

let commit = '';
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
} catch { /* not a git checkout, or git unavailable — the graph does not need it */ }

const insMeta = db.prepare('INSERT OR REPLACE INTO meta (key, value) VALUES (?,?)');
const totalLoc = [...parsed.values()].reduce((a, p) => a + p.loc, 0);
for (const [k, v] of Object.entries({
  generatedAt: new Date().toISOString(),
  commit,
  files: String(parsed.size),
  loc: String(totalLoc),
  edges: String(edges.length),
  symbols: String([...parsed.values()].reduce((a, p) => a + p.symbols.length, 0)),
  routes: String(routes.length),
  views: String(views.length),
  tables: String(tables.length),
})) insMeta.run(k, v);

db.exec('COMMIT');

// ── Render graph/MAP.md ──────────────────────────────────────────────────────

const rows = <T,>(sql: string): T[] => db.prepare(sql).all() as T[];
const L: string[] = [];
const p2 = (n: number) => String(n).padStart(2);

L.push('# Deutschflow — code map');
L.push('');
L.push(`_Generated by \`npm run graph:build\` on ${new Date().toISOString().slice(0, 10)}${commit ? ` at \`${commit}\`` : ''}. Do not edit by hand._`);
L.push('');
L.push(`**${parsed.size} files · ${totalLoc.toLocaleString('en-US')} LOC · ${edges.length} import edges · ${routes.length} API routes · ${views.length} views · ${tables.length} tables**`);
L.push('');
L.push('Query it instead of reading it: `npm run graph -- <command>` (see `docs/graphify.md`).');
L.push('');

L.push('## Where code lives');
L.push('');
L.push('| Area | Kind | Files | LOC |');
L.push('|---|---|---:|---:|');
for (const r of rows<{ area: string; kind: string; n: number; loc: number }>(
  'SELECT area, kind, COUNT(*) n, SUM(loc) loc FROM file GROUP BY area, kind ORDER BY area, loc DESC',
)) L.push(`| ${r.area} | ${r.kind} | ${r.n} | ${r.loc.toLocaleString('en-US')} |`);
L.push('');

L.push('## Screens (custom view stack in `src/App.tsx` — no router library)');
L.push('');
L.push('| View | URL | Component | File |');
L.push('|---|---|---|---|');
for (const v of rows<ViewRec>('SELECT * FROM view ORDER BY name')) {
  const flags = [v.restorable ? '' : 'cold-fallback → ' + (v.fallback ?? 'dashboard')].filter(Boolean).join(' ');
  L.push(`| \`${v.name}\` | ${v.url ?? '—'} | ${v.component ?? '—'} | ${v.file ? `\`${v.file}\`` : '—'} ${flags ? `<br>_${flags}_` : ''} |`);
}
L.push('');

L.push('## API surface');
L.push('');
for (const g of rows<{ prefix: string; n: number; file: string }>(
  'SELECT prefix, COUNT(*) n, MIN(file) file FROM route GROUP BY prefix ORDER BY prefix',
)) {
  L.push(`**\`${g.prefix}\`** — ${g.n} routes · \`${g.file}\``);
  L.push('');
  const rs = db.prepare('SELECT method, path, auth FROM route WHERE prefix = ? ORDER BY path, method').all(g.prefix) as { method: string; path: string; auth: number }[];
  for (const r of rs) L.push(`- \`${r.method.padEnd(6)} ${r.path}\`${r.auth ? '' : '  · **public**'}`);
  L.push('');
}

L.push('## Database (Postgres via Drizzle — `backend/src/db/schema.ts`)');
L.push('');
L.push('`PRESERVE` tables carry live user data: additive migrations only, never reset.');
L.push('');
L.push('| Table | Cols | | Table | Cols | |');
L.push('|---|---:|---|---|---:|---|');
{
  const ts_ = rows<TableRec & { n_cols: number }>('SELECT * FROM tbl ORDER BY preserve DESC, name');
  for (let i = 0; i < ts_.length; i += 2) {
    const a = ts_[i], b = ts_[i + 1];
    const cell = (t?: typeof a) => t ? `\`${t.name}\` | ${t.n_cols} | ${t.preserve ? '**PRESERVE**' : ''}` : ' | | ';
    L.push(`| ${cell(a)} | ${cell(b)} |`);
  }
}
L.push('');

L.push('## Features');
L.push('');
L.push('| Feature | Files | Status | What it is |');
L.push('|---|---:|---|---|');
for (const f of rows<{ name: string; summary: string; status: string; preserve: number; n: number }>(
  `SELECT f.name, f.summary, f.status, f.preserve, COUNT(ff.file) n
   FROM feature f LEFT JOIN file_feature ff ON ff.feature = f.name
   GROUP BY f.name ORDER BY n DESC`,
)) L.push(`| \`${f.name}\`${f.preserve ? ' 🔒' : ''} | ${f.n} | ${f.status} | ${f.summary} |`);
L.push('');
L.push('🔒 = on the CLAUDE.md PRESERVE LIST. `npm run graph -- feature <name>` lists its files.');
L.push('');

L.push('## Most depended-on files (change these carefully)');
L.push('');
for (const r of rows<{ path: string; n_importers: number; loc: number }>(
  'SELECT path, n_importers, loc FROM file ORDER BY n_importers DESC LIMIT 20',
)) L.push(`- ${p2(r.n_importers)} importers · \`${r.path}\` (${r.loc} LOC)`);
L.push('');

L.push('## Largest files');
L.push('');
for (const r of rows<{ path: string; loc: number }>(
  "SELECT path, loc FROM file WHERE kind != 'content' ORDER BY loc DESC LIMIT 15",
)) L.push(`- ${String(r.loc).padStart(5)} LOC · \`${r.path}\``);
L.push('');

fs.writeFileSync(MAP_FILE, L.join('\n'));
db.close();

const mb = (fs.statSync(DB_FILE).size / 1024 / 1024).toFixed(1);
console.log(
  `Graphify: ${parsed.size} files · ${edges.length} edges · ${routes.length} routes · ` +
  `${views.length} views · ${tables.length} tables · ${fileFeature.length} feature links`,
);
console.log(`  graph/db/graph.db  (${mb} MB, git-ignored)`);
console.log(`  graph/MAP.md       (${L.length} lines, committed)`);
