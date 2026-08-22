export type PlatformId = 'web';

let _cachedVersion: string | null = null;

/**
 * Version of the running build, injected at build time by vite.config.ts from
 * package.json (overridable with VITE_APP_VERSION). The version gate compares
 * it against the minimum the backend advertises.
 */
export async function getPlatformVersion(): Promise<string> {
  if (_cachedVersion !== null) return _cachedVersion;
  _cachedVersion = (import.meta.env.VITE_APP_VERSION as string | undefined) || '0.0.0';
  return _cachedVersion;
}

export function getPlatformId(): PlatformId {
  return 'web';
}

/** Clear the cache — useful in tests. */
export function clearVersionCache(): void {
  _cachedVersion = null;
}
