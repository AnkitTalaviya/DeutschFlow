/**
 * Module-level flag read by the Android back-button handler in MainLayout.
 * VersionGate sets this true whenever a force update is blocking the app,
 * preventing exitApp() from firing while the force update screen is shown.
 */
export let isForceUpdateBlocking = false;

export function setForceUpdateBlocking(active: boolean): void {
  isForceUpdateBlocking = active;
}
