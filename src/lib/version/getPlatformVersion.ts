import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';

export type PlatformId = 'android' | 'ios' | 'web';

let _cachedVersion: string | null = null;

/**
 * Returns the current running app version.
 * - Android/iOS: reads native version from build.gradle / Info.plist via Capacitor
 * - Web/PWA: reads VITE_APP_VERSION env var injected at build time
 */
export async function getPlatformVersion(): Promise<string> {
  if (_cachedVersion !== null) return _cachedVersion;

  if (Capacitor.isNativePlatform()) {
    try {
      const info = await App.getInfo();
      // info.version is e.g. "2.3.1"
      _cachedVersion = info.version;
      return _cachedVersion;
    } catch {
      // fall through to env variable
    }
  }

  _cachedVersion = (import.meta.env.VITE_APP_VERSION as string | undefined) || '0.0.0';
  return _cachedVersion;
}

export function getPlatformId(): PlatformId {
  return Capacitor.getPlatform() as PlatformId;
}

/** Clear the cache — useful in tests. */
export function clearVersionCache(): void {
  _cachedVersion = null;
}
