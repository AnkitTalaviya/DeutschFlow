import { useEffect } from 'react';
import { useVersion } from '../../context/VersionContext';
import { setForceUpdateBlocking } from '../../lib/version/forceUpdateState';
import { ForceUpdateScreen } from './ForceUpdateScreen';
import { UpdateModal } from './UpdateModal';

/**
 * VersionGate renders as a transparent overlay at the top of the React tree.
 *
 * - Force update  → renders <ForceUpdateScreen> (fixed, z-9999, blocks everything)
 * - Soft update   → renders <UpdateModal> (dismissible sheet)
 * - OK / loading  → renders nothing extra
 *
 * It also keeps the module-level `isForceUpdateBlocking` flag in sync so the
 * global Escape handler in App.tsx can check it from outside the React tree,
 * without a context read inside a window listener closure.
 */
export function VersionGate() {
  const { needsForceUpdate, needsSoftUpdate, versionStatus } = useVersion();

  // Keep the module-level guard flag in sync with React state
  useEffect(() => {
    setForceUpdateBlocking(needsForceUpdate);
    return () => setForceUpdateBlocking(false);
  }, [needsForceUpdate]);

  // Loading: render nothing (app shows its own loading UI)
  if (versionStatus === 'loading') return null;

  return (
    <>
      {/* Force update completely blocks the app */}
      {needsForceUpdate && <ForceUpdateScreen />}

      {/* Soft update shows a dismissible modal (only when not force blocking) */}
      {needsSoftUpdate && !needsForceUpdate && <UpdateModal />}
    </>
  );
}
