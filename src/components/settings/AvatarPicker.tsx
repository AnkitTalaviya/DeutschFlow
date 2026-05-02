import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const STYLES = [
  'avataaars',
  'adventurer',
  'micah',
  'bottts',
  'fun-emoji',
  'pixel-art',
  'lorelei',
  'croodles',
  'big-smile',
];

function buildAvatarUrl(style: string, seed: string) {
  return `https://api.dicebear.com/7.x/${style}/svg?seed=${encodeURIComponent(seed)}`;
}

export function buildAvatarOptions(uid: string): string[] {
  return STYLES.flatMap((style) => [
    buildAvatarUrl(style, uid),
    buildAvatarUrl(style, uid + '_b'),
    buildAvatarUrl(style, uid + '_c'),
  ]);
}

interface Props {
  uid: string;
  currentPhotoURL: string;
  onSelect: (url: string) => Promise<void>;
  onClose: () => void;
}

export function AvatarPicker({ uid, currentPhotoURL, onSelect, onClose }: Props) {
  const [selected, setSelected] = useState(currentPhotoURL);
  const [saving, setSaving] = useState(false);
  const avatars = buildAvatarOptions(uid);

  const handleConfirm = async () => {
    if (selected === currentPhotoURL) { onClose(); return; }
    setSaving(true);
    await onSelect(selected);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        onClick={(e) => { if (e.target === e.currentTarget && !saving) onClose(); }}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ duration: 0.18 }}
          className="flex w-full max-w-md flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-slate-900 dark:text-white">Choose avatar</h2>
            {!saving && (
              <button
                onClick={onClose}
                className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="grid max-h-[55dvh] grid-cols-5 gap-2 overflow-y-auto pr-1">
            {avatars.map((url) => (
              <button
                key={url}
                onClick={() => setSelected(url)}
                className={cn(
                  'relative aspect-square overflow-hidden rounded-2xl border-2 transition-all',
                  selected === url
                    ? 'border-indigo-600 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40'
                    : 'border-slate-200 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500',
                )}
              >
                <img src={url} alt="" className="h-full w-full object-cover" />
                {selected === url && (
                  <span className="absolute inset-0 flex items-center justify-center bg-indigo-600/20">
                    <Check size={16} className="text-indigo-600 drop-shadow-sm dark:text-indigo-300" />
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              disabled={saving}
              className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 py-3 text-sm font-black text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              onClick={() => void handleConfirm()}
              disabled={saving}
              className="flex-1 rounded-2xl bg-indigo-600 py-3 text-sm font-black text-white transition-colors hover:bg-indigo-700 disabled:opacity-70 active:scale-95"
            >
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
