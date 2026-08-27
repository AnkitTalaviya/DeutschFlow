import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  checkVersion,
  type VersionCheckResult,
  type VersionConfig,
  type VersionStatus,
} from '../lib/version/versionService';

// ─── Types ───────────────────────────────────────────────────────────────────

interface VersionContextValue {
  /** Resolved status: 'loading' | 'ok' | 'soft' | 'force' | 'error' */
  versionStatus: VersionStatus;
  currentVersion: string;
  latestVersion: string;
  minimumVersion: string;
  config: VersionConfig | null;
  needsSoftUpdate: boolean;
  needsForceUpdate: boolean;
  /** Trigger a fresh fetch from Appwrite (bypasses cache). */
  refreshVersionCheck: () => Promise<void>;
}

// ─── Context ─────────────────────────────────────────────────────────────────

const VersionContext = createContext<VersionContextValue | null>(null);

const EMPTY_RESULT: VersionCheckResult = {
  status: 'loading',
  currentVersion: '',
  latestVersion: '',
  minimumVersion: '',
  config: null,
};

// Re-check every 4 hours while the app is in the foreground
const POLL_INTERVAL_MS = 4 * 60 * 60 * 1000;

// ─── Provider ────────────────────────────────────────────────────────────────

export function VersionProvider({ children }: { children: ReactNode }) {
  const [result, setResult] = useState<VersionCheckResult>(EMPTY_RESULT);
  // Prevent stale closure inside resume listener
  const runCheckRef = useRef<((force?: boolean) => Promise<void>) | undefined>(undefined);

  const runCheck = useCallback(async (forceRefresh?: boolean) => {
    const res = await checkVersion(forceRefresh ?? false);
    setResult(res);
  }, []);

  // Keep ref current so the visibility listener always calls the latest function
  useEffect(() => {
    runCheckRef.current = runCheck;
  }, [runCheck]);

  // Initial check on mount
  useEffect(() => {
    void runCheck(false);
  }, [runCheck]);

  // Periodic re-check (foreground polling)
  useEffect(() => {
    const id = setInterval(() => void runCheck(true), POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [runCheck]);

  // Re-check when the tab is brought back to the foreground. A long-lived tab
  // is the web equivalent of an app left in the background: the interval above
  // is throttled while hidden, so a user returning after a deploy would keep
  // running the old bundle until the next tick without this.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') void runCheckRef.current?.(true);
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  const value: VersionContextValue = {
    versionStatus: result.status,
    currentVersion: result.currentVersion,
    latestVersion: result.latestVersion,
    minimumVersion: result.minimumVersion,
    config: result.config,
    needsSoftUpdate: result.status === 'soft',
    needsForceUpdate: result.status === 'force',
    refreshVersionCheck: () => runCheck(true),
  };

  return (
    <VersionContext.Provider value={value}>{children}</VersionContext.Provider>
  );
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useVersion(): VersionContextValue {
  const ctx = useContext(VersionContext);
  if (!ctx) throw new Error('useVersion must be used inside <VersionProvider>');
  return ctx;
}
