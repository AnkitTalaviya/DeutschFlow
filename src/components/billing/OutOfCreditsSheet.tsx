/**
 * Shown when the backend refuses an AI request for lack of credits.
 *
 * One listener, mounted once, instead of eight screens each inventing their own
 * error state. The backend's own message already names the cost and the
 * balance, so it is passed through verbatim rather than paraphrased — and it is
 * the only place in the product that tells a user both ways out: buy a pack, or
 * bring a Gemini key and pay nothing.
 */
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { KeyRound, X, Zap } from 'lucide-react';
import { onCreditsExhausted, type CreditsExhaustedDetail } from '../../lib/billing/creditEvents';
import { modalRegistry } from '../../lib/navigation/modalRegistry';

interface OutOfCreditsSheetProps {
  onBuyCredits: () => void;
  onAddKey: () => void;
}

export function OutOfCreditsSheet({ onBuyCredits, onAddKey }: OutOfCreditsSheetProps) {
  const { t } = useTranslation();
  const [detail, setDetail] = useState<CreditsExhaustedDetail | null>(null);

  useEffect(() => onCreditsExhausted(setDetail), []);

  // Escape closes it, like every other overlay in the app.
  useEffect(() => {
    if (!detail) return;
    return modalRegistry.push(() => {
      setDetail(null);
      return true;
    });
  }, [detail]);

  return (
    <AnimatePresence>
      {detail && (
        <motion.div
          key="out-of-credits"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setDetail(null)}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-[1.75rem] border border-df-line bg-df-s1 p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="rounded-xl bg-df-amber/15 p-2 text-df-amber">
                  <Zap size={16} fill="currentColor" />
                </span>
                <h2 className="text-lg font-black tracking-tight text-df-tx">
                  {t('billing.outOfCreditsTitle')}
                </h2>
              </div>
              <button
                onClick={() => setDetail(null)}
                aria-label={t('common.close')}
                className="rounded-lg p-1.5 text-df-tx4 transition-colors hover:bg-df-s2 hover:text-df-tx"
              >
                <X size={16} />
              </button>
            </div>

            {/* The server already spells out the cost and the balance. */}
            <p className="mt-4 text-sm leading-relaxed text-df-tx3">{detail.message}</p>

            <div className="mt-6 flex flex-col gap-2">
              <button
                onClick={() => { setDetail(null); onBuyCredits(); }}
                className="flex items-center justify-center gap-2 rounded-2xl bg-df-coral px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-df-coral-dim"
              >
                <Zap size={15} fill="currentColor" />
                {t('billing.buyCredits')}
              </button>
              {detail.deviceKeyHelps !== false && (
                <button
                  onClick={() => { setDetail(null); onAddKey(); }}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-df-line bg-df-s2 px-5 py-3.5 text-sm font-bold text-df-tx2 transition-colors hover:text-df-tx"
                >
                  <KeyRound size={15} />
                  {t('billing.useOwnKeyInstead')}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
