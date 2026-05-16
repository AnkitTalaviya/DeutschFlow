import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpCircle, Bell, X } from 'lucide-react';
import { useVersion } from '../../context/VersionContext';

const DISMISS_KEY = 'df_soft_update_dismissed_at';
const DISMISS_TTL_MS = 24 * 60 * 60 * 1000;

function isDismissed(): boolean {
  const raw = localStorage.getItem(DISMISS_KEY);
  if (!raw) return false;
  return Date.now() - parseInt(raw, 10) < DISMISS_TTL_MS;
}

function recordDismissal(): void {
  localStorage.setItem(DISMISS_KEY, String(Date.now()));
}

export function UpdateModal() {
  const { needsSoftUpdate, config, latestVersion, currentVersion } = useVersion();
  const [visible, setVisible] = useState(false);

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
    'A new version of DeutschFlow AI is available with improvements and bug fixes. Update for the best experience.';

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            key="soft-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleDismiss}
            className="fixed inset-0 z-[990] bg-[#0E2547]/50 backdrop-blur-sm"
          />

          <motion.div
            key="soft-sheet"
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 48, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed bottom-0 inset-x-0 z-[991] px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]"
          >
            <div className="max-w-lg mx-auto bg-white dark:bg-[#16315A] rounded-3xl shadow-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#0E2547] via-[#C9A24E] to-[#0E2547]" />

              <div className="p-5 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-11 h-11 rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E] shrink-0">
                      <ArrowUpCircle size={22} />
                    </div>
                    <div>
                      <p className="font-serif font-semibold text-[#0E2547] dark:text-[#FAF6EC] text-sm leading-tight">
                        New Version Available
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[11px] font-mono font-semibold text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] line-through">
                          v{currentVersion}
                        </span>
                        <span className="text-[11px] text-[rgba(14,37,71,0.20)] dark:text-[rgba(250,246,236,0.20)]">→</span>
                        <span className="text-[11px] font-mono font-bold text-[#C9A24E]">
                          v{latestVersion}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleDismiss}
                    aria-label="Dismiss update prompt"
                    className="flex items-center justify-center w-8 h-8 rounded-full border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)] transition-colors shrink-0"
                  >
                    <X size={16} />
                  </button>
                </div>

                <p className="text-sm text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)] leading-relaxed font-medium">
                  {message}
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={handleDismiss}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] text-[rgba(14,37,71,0.70)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.70)] font-bold text-sm py-3 hover:bg-white dark:hover:bg-[rgba(250,246,236,0.08)] transition-colors active:scale-[0.97]"
                  >
                    <Bell size={14} />
                    Later
                  </button>
                  <button
                    onClick={handleUpdate}
                    className="flex flex-[2] items-center justify-center rounded-full bg-[#0E2547] hover:opacity-90 text-[#FAF6EC] font-bold text-sm py-3 transition-all active:scale-[0.97] dark:bg-[#C9A24E] dark:text-[#0E2547]"
                  >
                    Update Now
                  </button>
                </div>

                <p className="text-center text-[10px] font-medium text-[rgba(14,37,71,0.30)] dark:text-[rgba(250,246,236,0.30)] uppercase tracking-widest">
                  You'll be reminded again in 24 hours
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
