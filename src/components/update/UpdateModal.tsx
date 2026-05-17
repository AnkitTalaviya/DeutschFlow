import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpCircle, Bell, X } from 'lucide-react';
import { useVersion } from '../../context/VersionContext';

// ─── Dismissal persistence ───────────────────────────────────────────────────

const DISMISS_KEY = 'df_soft_update_dismissed_at';
const DISMISS_TTL_MS = 24 * 60 * 60 * 1000; // remind again after 24 h

function isDismissed(): boolean {
  const raw = localStorage.getItem(DISMISS_KEY);
  if (!raw) return false;
  return Date.now() - parseInt(raw, 10) < DISMISS_TTL_MS;
}

function recordDismissal(): void {
  localStorage.setItem(DISMISS_KEY, String(Date.now()));
}

// ─── Component ───────────────────────────────────────────────────────────────

export function UpdateModal() {
  const { t } = useTranslation();
  const { needsSoftUpdate, config, latestVersion, currentVersion } = useVersion();
  const [visible, setVisible] = useState(false);

  // Show modal the first time a soft-update need is detected, unless dismissed recently
  useEffect(() => {
    if (needsSoftUpdate && !isDismissed()) {
      setVisible(true);
    }
  }, [needsSoftUpdate]);

  const handleDismiss = () => {
    recordDismissal();
    setVisible(false);
  };

  const handleUpdate = async () => {
    const url =
      config?.playStoreUrl ??
      'https://play.google.com/store/apps/details?id=com.deutschflow.ai';

    if (Capacitor.isNativePlatform()) {
      await Browser.open({ url });
    } else {
      window.location.reload();
    }
  };

  const message =
    config?.webUpdateMessage ??
    t('update.webUpdateMessage');

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            key="soft-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleDismiss}
            className="fixed inset-0 z-[990] bg-black/40 backdrop-blur-sm"
          />

          {/* Sheet */}
          <motion.div
            key="soft-sheet"
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 48, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed bottom-0 inset-x-0 z-[991] px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]"
          >
            <div className="max-w-lg mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 overflow-hidden">
              {/* Accent strip */}
              <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

              <div className="p-5 space-y-5">
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-900/40 shrink-0">
                      <ArrowUpCircle
                        className="text-indigo-600 dark:text-indigo-400"
                        size={22}
                      />
                    </div>
                    <div>
                      <p className="font-black text-slate-900 dark:text-white text-sm leading-tight">
                        {t('update.newVersion')}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[11px] font-mono font-semibold text-slate-400 line-through">
                          v{currentVersion}
                        </span>
                        <span className="text-[11px] text-slate-300 dark:text-slate-600">→</span>
                        <span className="text-[11px] font-mono font-bold text-indigo-500">
                          v{latestVersion}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleDismiss}
                    aria-label={t('common.close')}
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shrink-0"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Message */}
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {message}
                </p>

                {/* Action buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleDismiss}
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm py-3 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors active:scale-[0.97]"
                  >
                    <Bell size={14} />
                    {t('update.later')}
                  </button>
                  <button
                    onClick={handleUpdate}
                    className="flex flex-[2] items-center justify-center rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm py-3 transition-all active:scale-[0.97] shadow-lg shadow-indigo-600/25"
                  >
                    {t('update.updateNow')}
                  </button>
                </div>

                <p className="text-center text-[10px] font-semibold text-slate-300 dark:text-slate-600 uppercase tracking-widest">
                  {t('update.remindAgain')}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
