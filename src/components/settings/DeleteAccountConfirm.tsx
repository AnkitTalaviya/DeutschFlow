import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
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

  const [input, setInput] = useState('');
  const confirmed = input === CONFIRM_WORD;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center overscroll-none bg-[#0E2547]/60 p-4 backdrop-blur-sm"
        onClick={(e) => { if (e.target === e.currentTarget && !loading) onCancel(); }}
        onTouchMove={(e) => { if (e.target === e.currentTarget) e.preventDefault(); }}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ duration: 0.18 }}
          className="w-full max-w-md rounded-3xl border border-[rgba(179,35,42,0.25)] bg-white shadow-2xl dark:border-[rgba(179,35,42,0.30)] dark:bg-[#16315A]"
        >
          <div className="flex items-center justify-between p-6 pb-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full w-10 h-10 flex items-center justify-center bg-[rgba(179,35,42,0.10)] text-[#B3232A] dark:bg-[rgba(179,35,42,0.15)]">
                <AlertTriangle size={20} />
              </div>
              <h2 className="font-serif text-lg font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Delete Account</h2>
            </div>
            {!loading && (
              <button
                onClick={onCancel}
                className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="space-y-4 px-6 pb-6">
            <div className="rounded-xl bg-[rgba(179,35,42,0.08)] p-4 text-sm text-[#B3232A] dark:bg-[rgba(179,35,42,0.12)] dark:text-[#E05A62]">
              <p className="font-bold">This action is permanent and cannot be undone.</p>
              <ul className="mt-2 space-y-1 font-medium text-[rgba(179,35,42,0.80)] dark:text-[rgba(224,90,98,0.80)]">
                <li>• All flashcards and study progress</li>
                <li>• Grammar history and quiz results</li>
                <li>• Saved stories and phrasebook stars</li>
                <li>• Social connections (followers &amp; following)</li>
                <li>• Your username and profile</li>
              </ul>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-[0.18em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                Type <span className="text-[#B3232A]">{CONFIRM_WORD}</span> to confirm
              </label>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder={CONFIRM_WORD}
                autoComplete="off"
                spellCheck={false}
                className="h-12 w-full rounded-xl border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] px-4 text-sm font-medium text-[#0E2547] outline-none focus:border-[#B3232A] disabled:opacity-50 dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[#FAF6EC]"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-[rgba(179,35,42,0.08)] px-4 py-3 text-sm font-medium text-[#B3232A] dark:bg-[rgba(179,35,42,0.12)] dark:text-[#E05A62]">
                {error}
              </p>
            )}

            <div className="flex gap-3">
              <button
                onClick={onCancel}
                disabled={loading}
                className="flex-1 rounded-full border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] px-4 py-3 text-sm font-bold text-[rgba(14,37,71,0.70)] transition-colors hover:bg-white disabled:opacity-50 dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.70)]"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                disabled={!confirmed || loading}
                className={cn(
                  'flex-1 rounded-full px-4 py-3 text-sm font-bold text-white transition-all',
                  confirmed && !loading
                    ? 'bg-[#B3232A] hover:opacity-90 active:scale-95'
                    : 'cursor-not-allowed bg-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.30)] dark:bg-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.30)]',
                )}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Deleting…
                  </span>
                ) : (
                  'Delete forever'
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
