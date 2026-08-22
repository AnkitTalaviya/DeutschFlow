/**
 * SessionStart hook: hand an agent four lines of orientation about this
 * codebase, so it starts from the graph instead of exploring 540 files.
 *
 * Wired up in .claude/settings.json. Deliberately silent on every failure —
 * a hook that breaks a session start is worse than no hook at all.
 */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

try {
  const text = execFileSync(
    process.execPath,
    [path.join(ROOT, 'node_modules', 'tsx', 'dist', 'cli.mjs'),
     path.join(ROOT, 'scripts', 'graphify', 'query.ts'), 'brief'],
    { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 60_000 },
  ).trim();

  if (text) {
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'SessionStart',
        additionalContext:
          `${text}\nPrefer these graph queries over Grep/Read for structural questions. See the "graphify" skill.`,
      },
    }));
  }
} catch {
  // No graph, no node_modules, a fresh clone — say nothing and let the session start.
}
