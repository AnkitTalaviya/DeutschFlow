import { useCallback, useEffect, useState } from 'react';
import { Loader2, MonitorSmartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { userApi, type UserSession } from '../../lib/api/index';
import { cn } from '../../lib/utils';

/**
 * Every browser currently signed in to this account, and one action to end all
 * of them but this one.
 *
 * The endpoints behind this existed for a while with nothing calling them, which
 * left a learner who had signed in on a borrowed or since-sold device with no
 * way to see it, let alone cut it off.
 */
export function ActiveSessionsSection() {
  const { t } = useTranslation();
  const [sessions, setSessions] = useState<UserSession[] | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      setSessions(await userApi.sessions());
    } catch {
      setError(t('settings.sessionsLoadFailed'));
    }
  }, [t]);

  useEffect(() => {
    if (expanded && sessions === null) void load();
  }, [expanded, sessions, load]);

  const handleRevoke = async () => {
    if (revoking) return;
    setRevoking(true);
    setError(null);
    try {
      await userApi.revokeOtherSessions();
      await load();
    } catch {
      setError(t('settings.sessionsRevokeFailed'));
    } finally {
      setRevoking(false);
    }
  };

  const others = sessions?.filter((s) => !s.isCurrent) ?? [];

  return (
    <div className="rounded-3xl border border-df-line bg-df-s1 shadow-sm">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between p-4 transition-colors hover:bg-df-s2 rounded-3xl dark:hover:bg-df-s2/60"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-df-s2 p-3">
            <MonitorSmartphone size={18} className="text-df-tx3" />
          </div>
          <div className="text-left">
            <p className="text-sm font-black text-df-tx">{t('settings.activeSessions')}</p>
            <p className="text-xs font-medium text-df-tx4">{t('settings.activeSessionsDesc')}</p>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-df-line px-4 pb-4 pt-3">
          {sessions === null && !error && (
            <div className="flex items-center gap-2 py-2 text-xs font-medium text-df-tx4">
              <Loader2 size={13} className="animate-spin" />
              {t('common.loading')}
            </div>
          )}

          {sessions !== null && (
            <ul className="space-y-2">
              {sessions.map((s) => (
                <li
                  key={s.id}
                  className={cn(
                    'rounded-2xl border p-3',
                    s.isCurrent ? 'border-df-coral/35 bg-df-coral/8' : 'border-df-line bg-df-s2',
                  )}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="min-w-0 truncate text-xs font-black text-df-tx">
                      {describeDevice(s.userAgent, t('settings.unknownDevice'))}
                    </p>
                    {s.isCurrent && (
                      <span className="shrink-0 text-[9px] font-black uppercase tracking-widest text-df-coral">
                        {t('settings.thisDevice')}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] font-medium text-df-tx4">
                    {t('settings.signedInOn', { date: formatDate(s.createdAt) })}
                    {s.ipAddress ? ` · ${s.ipAddress}` : ''}
                  </p>
                </li>
              ))}
            </ul>
          )}

          {error && (
            <p role="alert" className="mt-2 text-xs font-medium text-df-rose">{error}</p>
          )}

          {others.length > 0 && (
            <button
              type="button"
              onClick={() => void handleRevoke()}
              disabled={revoking}
              className={cn(
                'mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-xs font-black tracking-wide transition-colors',
                revoking
                  ? 'cursor-not-allowed bg-df-s2 text-df-tx4'
                  : 'bg-df-rose/10 text-df-rose hover:bg-df-rose/15',
              )}
            >
              {revoking && <Loader2 size={13} className="animate-spin" />}
              {t('settings.signOutOtherDevices', { count: others.length })}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * A readable name for a browser from its user-agent string. The server truncates
 * the UA to 120 characters, and the point here is only "is this me?", so this
 * picks out the browser and platform rather than trying to parse the whole thing.
 */
function describeDevice(ua: string | null, fallback: string): string {
  if (!ua) return fallback;

  const browser =
    /Edg\//.test(ua)                        ? 'Edge'
    : /OPR\/|Opera/.test(ua)                ? 'Opera'
    : /Firefox\//.test(ua)                  ? 'Firefox'
    // Chrome's UA contains "Safari", so Chrome has to be ruled out first.
    : /Chrome\//.test(ua)                   ? 'Chrome'
    : /Safari\//.test(ua)                   ? 'Safari'
    : null;

  const platform =
    /Android/.test(ua)                      ? 'Android'
    : /iPhone|iPad|iPod/.test(ua)           ? 'iOS'
    : /Windows/.test(ua)                    ? 'Windows'
    : /Mac OS X/.test(ua)                   ? 'macOS'
    : /Linux/.test(ua)                      ? 'Linux'
    : null;

  if (browser && platform) return `${browser} · ${platform}`;
  return browser ?? platform ?? fallback;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString();
}
