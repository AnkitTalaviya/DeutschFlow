/**
 * Applying an update on the web means reloading — the newest build is already
 * on the server, and a tab left open across a deploy is simply holding stale
 * JS. Cache Storage is emptied first so a service worker cannot hand the old
 * bundle straight back, which would leave the user stuck on the same version
 * they were just told to leave.
 */
export async function applyUpdate(): Promise<void> {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    }
  } catch {
    /* cache eviction is best-effort — reload regardless */
  }
  window.location.reload();
}
