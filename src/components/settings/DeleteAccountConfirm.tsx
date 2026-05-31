import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { cn } from '../../lib/utils';

interface Props {
  loading: boolean;
  error: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const CONFIRM_WORD = 'DELETE';

export function DeleteAccountConfirm({ loading, error, onConfirm, onCancel }: Props) {
  useBodyScrollLock(true);
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const confirmed = input === CONFIRM_WORD;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center overscroll-none bg-black/60 p-4 backdrop-blur-sm"
        onClick={(e) => { if (e.target === e.currentTarget && !loading) onCancel(); }}
        onTouchMove={(e) => { if (e.target === e.currentTarget) e.preventDefault(); }}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ duration: 0.18 }}
          className="w-full max-w-md rounded-[2rem] border border-[#FF7A8A]/30 bg-df-s1 shadow-2xl"
        >
          <div className="flex items-center justify-between p-6 pb-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#FF7A8A]/10 p-3 text-rose-600">
                <AlertTriangle size={20} />
              </div>
              <h2 className="text-lg font-black text-df-tx">{t('settings.deleteAccount')}</h2>
            </div>
            {!loading && (
              <button
                onClick={onCancel}
                className="rounded-xl p-2 text-df-tx4 transition-colors hover:bg-df-s2 hover:text-df-tx2"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="space-y-4 px-6 pb-6">
            <div className="rounded-2xl bg-[#FF7A8A]/10 p-4 text-sm text-rose-700 dark:text-[#FF7A8A]">
              <p className="font-black">{t('settings.deletePermanent')}</p>
              <ul className="mt-2 space-y-1 font-medium text-rose-700 dark:text-[#FF7A8A]">
                <li>• {t('settings.deleteDataFlashcards')}</li>
                <li>• {t('settings.deleteDataGrammar')}</li>
                <li>• {t('settings.deleteDataStories')}</li>
                <li>• {t('settings.deleteDataSocial')}</li>
                <li>• {t('settings.deleteDataProfile')}</li>
              </ul>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-[0.18em] text-df-tx3">
                {t('settings.deleteTypeWord')} <span className="text-rose-600">{CONFIRM_WORD}</span> {t('settings.deleteToConfirm')}
              </label>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder={CONFIRM_WORD}
                autoComplete="off"
                spellCheck={false}
                className="h-12 w-full rounded-2xl border border-df-line bg-df-s2 px-4 text-sm font-bold text-df-tx outline-none focus:border-rose-500 disabled:opacity-50"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-[#FF7A8A]/10 px-4 py-3 text-sm font-bold text-rose-600 dark:text-[#FF7A8A]">
                {error}
              </p>
            )}

            <div className="flex gap-3">
              <button
                onClick={onCancel}
                disabled={loading}
                className="flex-1 rounded-2xl border border-df-line bg-df-s2 px-4 py-3 text-sm font-black text-df-tx2 transition-colors hover:bg-df-s3 disabled:opacity-50"
              >
                {t('common.cancel')}
              </button>
              <button
                onClick={onConfirm}
                disabled={!confirmed || loading}
                className={cn(
                  'flex-1 rounded-2xl px-4 py-3 text-sm font-black text-white transition-all',
                  confirmed && !loading
                    ? 'bg-rose-600 hover:bg-rose-700 active:scale-95'
                    : 'cursor-not-allowed bg-df-s3 text-df-tx4',
                )}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    {t('settings.deletingButton')}
                  </span>
                ) : (
                  t('settings.deleteForever')
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
