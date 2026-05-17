import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpCircle, X } from 'lucide-react';
import { useVersion } from '../../context/VersionContext';

const BANNER_DISMISS_KEY = 'df_update_banner_dismissed_at';
const BANNER_DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function isBannerDismissed(): boolean {
  const raw = localStorage.getItem(BANNER_DISMISS_KEY);
  if (!raw) return false;
  return Date.now() - parseInt(raw, 10) < BANNER_DISMISS_TTL_MS;
}

/**
 * Subtle top-of-screen banner shown for soft updates.
 * Less intrusive than the UpdateModal — useful when the user has already
 * dismissed the modal but you still want a visible nudge.
 */
export function UpdateBanner() {
  const { t } = useTranslation();
  const { needsSoftUpdate, config } = useVersion();
  const [dismissed, setDismissed] = useState(isBannerDismissed);

  const handleDismiss = () => {
    localStorage.setItem(BANNER_DISMISS_KEY, String(Date.now()));
    setDismissed(true);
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

  return (
    <AnimatePresence>
      {needsSoftUpdate && !dismissed && (
        <motion.div
          key="update-banner"
          initial={{ y: -48, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -48, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="fixed top-[env(safe-area-inset-top)] inset-x-0 z-50 flex items-center gap-3 px-4 py-2.5 bg-indigo-600 text-white shadow-lg"
        >
          <ArrowUpCircle size={15} className="shrink-0 opacity-90" />
          <span className="flex-1 text-xs font-bold truncate">
            {t('update.bannerText')}
          </span>
          <button
            onClick={handleUpdate}
            className="shrink-0 text-xs font-black underline underline-offset-2 hover:no-underline transition-all"
          >
            {t('update.updateNow')}
          </button>
          <button
            onClick={handleDismiss}
            aria-label={t('common.close')}
            className="shrink-0 opacity-70 hover:opacity-100 transition-opacity"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
