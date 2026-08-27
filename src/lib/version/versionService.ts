import { databases } from '../appwrite/client';
import { DATABASE_ID } from '../appwrite/ids';
import { compareVersions, meetsMinimum } from './compareVersions';
import { getPlatformVersion } from './getPlatformVersion';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface VersionConfig {
  webLatestVersion: string;
  webMinimumVersion: string;
  forceUpdateEnabled: boolean;
  updateTitle: string;
  updateMessage: string;
  webUpdateMessage: string;
  updatedAt: string;
}

export type VersionStatus = 'loading' | 'ok' | 'soft' | 'force' | 'error';

export interface VersionCheckResult {
  status: VersionStatus;
  currentVersion: string;
  latestVersion: string;
  minimumVersion: string;
  config: VersionConfig | null;
}

// ─── Appwrite config ─────────────────────────────────────────────────────────

const COLLECTION_ID = 'app_config';
const DOCUMENT_ID = 'mobile_version_config';

// ─── Local cache ─────────────────────────────────────────────────────────────

const CACHE_KEY = 'df_version_config_v1';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour — fresh enough without hammering Appwrite

interface StoredCache {
  config: VersionConfig;
  cachedAt: number;
}

function readCache(): StoredCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as StoredCache) : null;
  } catch {
    return null;
  }
}

function writeCache(config: VersionConfig): void {
  try {
    const entry: StoredCache = { config, cachedAt: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Storage quota exceeded or private mode — silently ignore
  }
}

function isCacheValid(stored: StoredCache | null): stored is StoredCache {
  return stored !== null && Date.now() - stored.cachedAt < CACHE_TTL_MS;
}

// ─── Remote config ───────────────────────────────────────────────────────────

/**
 * The config lives in Appwrite, which does not allow this origin, so the
 * request is CORS-blocked in the browser. It fails open — the gate simply
 * reports 'ok' — but it used to retry on every page load, every 4h poll and
 * every time a tab regained focus, putting a red error in the console each
 * time and spending a round trip to learn nothing.
 *
 * One attempt per session is enough to find out. A fresh load tries again, so
 * this costs nothing if the source is ever made reachable.
 */
let configSourceUnavailable = false;

async function fetchRemoteConfig(): Promise<VersionConfig | null> {
  if (configSourceUnavailable) return null;
  try {
    const doc = await databases.getDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTION_ID,
      documentId: DOCUMENT_ID,
    });
    // Strip Appwrite metadata fields
    const {
      webLatestVersion,
      webMinimumVersion,
      forceUpdateEnabled,
      updateTitle,
      updateMessage,
      webUpdateMessage,
      updatedAt,
    } = doc as unknown as VersionConfig & Record<string, unknown>;

    return {
      webLatestVersion: String(webLatestVersion ?? '0.0.0'),
      webMinimumVersion: String(webMinimumVersion ?? '0.0.0'),
      forceUpdateEnabled: Boolean(forceUpdateEnabled ?? false),
      updateTitle: String(updateTitle ?? 'Update Required'),
      updateMessage: String(updateMessage ?? 'Reload Sprako to continue.'),
      webUpdateMessage: String(webUpdateMessage ?? 'A new version is available.'),
      updatedAt: String(updatedAt ?? new Date().toISOString()),
    };
  } catch {
    configSourceUnavailable = true;
    return null;
  }
}

/** Test seam — lets a test re-arm the one-shot probe. */
export function resetVersionConfigProbe(): void {
  configSourceUnavailable = false;
}

// ─── Main check ──────────────────────────────────────────────────────────────

/**
 * Determines whether the loaded build is still current.
 *
 * On the web the "installed version" is whatever JS a tab happens to be
 * running. A tab left open across a deploy keeps that old bundle indefinitely,
 * and once its API contract drifts from the server the app breaks in ways the
 * user cannot diagnose. This is the check that catches it; applyUpdate() is
 * the fix (evict caches, reload).
 *
 * Cache strategy:
 *   - If cache is fresh (<1h): use it (avoids a config call on every load)
 *   - forceRefresh=true: always refetch (used when a tab regains focus)
 *   - If the config source is unreachable: fall back to stale cache if available
 *   - If no cache at all and network fails: fail open (status = 'ok')
 */
export async function checkVersion(forceRefresh = false): Promise<VersionCheckResult> {
  const currentVersion = await getPlatformVersion();

  // Resolve config: cache → remote → stale cache → null
  let config: VersionConfig | null = null;
  const cached = readCache();

  if (!forceRefresh && isCacheValid(cached)) {
    config = cached.config;
  } else {
    config = await fetchRemoteConfig();
    if (config) {
      writeCache(config);
    } else if (cached) {
      // Offline or Appwrite down — use stale cache
      config = cached.config;
    }
  }

  // No config available at all → fail open so the app isn't permanently blocked
  if (!config) {
    return {
      status: 'ok',
      currentVersion,
      latestVersion: currentVersion,
      minimumVersion: currentVersion,
      config: null,
    };
  }

  const latestVersion = config.webLatestVersion;
  const minimumVersion = config.webMinimumVersion;

  // Validate stored version strings — malformed config should not block the app
  const isValidSemver = (v: string) => /^\d+\.\d+(\.\d+)?$/.test(v.trim());
  if (!isValidSemver(latestVersion) || !isValidSemver(minimumVersion)) {
    return { status: 'ok', currentVersion, latestVersion, minimumVersion, config };
  }

  // forceUpdateEnabled=false → only soft updates, never block
  if (!config.forceUpdateEnabled) {
    const upToDate = meetsMinimum(currentVersion, latestVersion);
    return {
      status: upToDate ? 'ok' : 'soft',
      currentVersion,
      latestVersion,
      minimumVersion,
      config,
    };
  }

  // FORCE: current version is below the mandatory minimum
  if (!meetsMinimum(currentVersion, minimumVersion)) {
    return { status: 'force', currentVersion, latestVersion, minimumVersion, config };
  }

  // SOFT: current version is between minimum (inclusive) and latest (exclusive)
  if (compareVersions(currentVersion, latestVersion) === 'older') {
    return { status: 'soft', currentVersion, latestVersion, minimumVersion, config };
  }

  return { status: 'ok', currentVersion, latestVersion, minimumVersion, config };
}
