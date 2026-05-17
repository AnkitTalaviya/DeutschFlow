import { useState } from 'react';
import { Smartphone, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function isIOSSafari() {
  const ua = navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua);
  const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(ua);
  return isIOS && isSafari;
}

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as any).standalone === true
  );
}

export function OpenInPWABanner() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(false);

  // Only show on iOS Safari when NOT in standalone mode
  if (dismissed || isStandalone() || !isIOSSafari()) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-3 rounded-2xl bg-indigo-600 px-4 py-3 shadow-xl shadow-indigo-900/20 text-white max-w-lg mx-auto">
        <Smartphone size={18} className="flex-shrink-0 opacity-80" />
        <p className="text-sm font-semibold flex-1 leading-snug">
          {t('install.openFromHome')}
        </p>
        <button
          onClick={() => setDismissed(true)}
          className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity p-1"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
