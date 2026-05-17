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
          className="w-full max-w-md rounded-[2rem] border border-rose-200 bg-white shadow-2xl dark:border-rose-900/40 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between p-6 pb-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-rose-50 p-3 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
                <AlertTriangle size={20} />
              </div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">{t('settings.deleteAccount')}</h2>
            </div>
            {!loading && (
              <button
                onClick={onCancel}
                className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="space-y-4 px-6 pb-6">
            <div className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-800 dark:bg-rose-950/30 dark:text-rose-300">
              <p className="font-black">{t('settings.deletePermanent')}</p>
              <ul className="mt-2 space-y-1 font-medium text-rose-700 dark:text-rose-400">
                <li>• {t('settings.deleteDataFlashcards')}</li>
                <li>• {t('settings.deleteDataGrammar')}</li>
                <li>• {t('settings.deleteDataStories')}</li>
                <li>• {t('settings.deleteDataSocial')}</li>
                <li>• {t('settings.deleteDataProfile')}</li>
              </ul>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                {t('settings.deleteTypeWord')} <span className="text-rose-600">{CONFIRM_WORD}</span> {t('settings.deleteToConfirm')}
              </label>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder={CONFIRM_WORD}
                autoComplete="off"
                spellCheck={false}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-950 outline-none focus:border-rose-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 dark:bg-rose-950/30 dark:text-rose-400">
                {error}
              </p>
            )}

            <div className="flex gap-3">
              <button
                onClick={onCancel}
                disabled={loading}
                className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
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
                    : 'cursor-not-allowed bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-600',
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
