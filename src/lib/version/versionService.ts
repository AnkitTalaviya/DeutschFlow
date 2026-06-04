import { databases } from '../appwrite/client';
import { DATABASE_ID } from '../appwrite/ids';
import { compareVersions, meetsMinimum } from './compareVersions';
import { getPlatformVersion, getPlatformId } from './getPlatformVersion';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface VersionConfig {
  androidLatestVersion: string;
  androidMinimumVersion: string;
  webLatestVersion: string;
  webMinimumVersion: string;
  forceUpdateEnabled: boolean;
  updateTitle: string;
  updateMessage: string;
  playStoreUrl: string;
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

// ─── Appwrite fetch ──────────────────────────────────────────────────────────

async function fetchRemoteConfig(): Promise<VersionConfig | null> {
  try {
    const doc = await databases.getDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTION_ID,
      documentId: DOCUMENT_ID,
    });
    // Strip Appwrite metadata fields
    const {
      androidLatestVersion,
      androidMinimumVersion,
      webLatestVersion,
      webMinimumVersion,
      forceUpdateEnabled,
      updateTitle,
      updateMessage,
      playStoreUrl,
      webUpdateMessage,
      updatedAt,
    } = doc as unknown as VersionConfig & Record<string, unknown>;

    return {
      androidLatestVersion: String(androidLatestVersion ?? '0.0.0'),
      androidMinimumVersion: String(androidMinimumVersion ?? '0.0.0'),
      webLatestVersion: String(webLatestVersion ?? '0.0.0'),
      webMinimumVersion: String(webMinimumVersion ?? '0.0.0'),
      forceUpdateEnabled: Boolean(forceUpdateEnabled ?? false),
      updateTitle: String(updateTitle ?? 'Update Required'),
      updateMessage: String(updateMessage ?? 'Please update Sprako AI to continue.'),
      playStoreUrl: String(playStoreUrl ?? 'https://play.google.com/store/apps/details?id=com.sprako.ai'),
      webUpdateMessage: String(webUpdateMessage ?? 'A new version is available.'),
      updatedAt: String(updatedAt ?? new Date().toISOString()),
    };
  } catch {
    return null;
  }
}

// ─── Main check ──────────────────────────────────────────────────────────────

/**
 * Determines the version status for the current platform.
 *
 * Cache strategy:
 *   - If cache is fresh (<1h): use it (avoids Appwrite call on every launch)
 *   - forceRefresh=true: always fetch from Appwrite (used on app resume)
 *   - If Appwrite is unreachable: fall back to stale cache if available
 *   - If no cache at all and network fails: fail open (status = 'ok')
 */
export async function checkVersion(forceRefresh = false): Promise<VersionCheckResult> {
  const [currentVersion, platform] = await Promise.all([
    getPlatformVersion(),
    Promise.resolve(getPlatformId()),
  ]);

  // Web builds are always current (served from Heroku); skip Appwrite entirely
  // to avoid a CORS error on every page load.
  if (platform === 'web') {
    return { status: 'ok', currentVersion, latestVersion: currentVersion, minimumVersion: currentVersion, config: null };
  }

  // Resolve config: cache → Appwrite → stale cache → null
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

  const isWeb = platform === 'web';
  const latestVersion = isWeb ? config.webLatestVersion : config.androidLatestVersion;
  const minimumVersion = isWeb ? config.webMinimumVersion : config.androidMinimumVersion;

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
