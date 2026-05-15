import { useState } from 'react';
import { Share, X, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

function IOSInstructionSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-t-[2rem] bg-white dark:bg-slate-900 p-6 pb-10 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-slate-900 dark:text-white">Add to Home Screen</h2>
          <button onClick={onClose} className="rounded-full bg-slate-100 dark:bg-slate-800 p-2">
            <X size={16} className="text-slate-500" />
          </button>
        </div>

        <div className="space-y-4">
          <Step number={1}>
            Tap the{' '}
            <span className="inline-flex items-center gap-1 font-black text-slate-900 dark:text-white">
              <Share size={13} />
              Share
            </span>{' '}
            button at the bottom of Safari
          </Step>
          <Step number={2}>
            Scroll down and tap{' '}
            <span className="font-black text-slate-900 dark:text-white">"Add to Home Screen"</span>
          </Step>
          <Step number={3}>
            Tap <span className="font-black text-slate-900 dark:text-white">"Add"</span> — done!
          </Step>
        </div>

        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 text-center">
          Must be opened in <span className="font-bold">Safari</span> to install
        </p>
      </div>
    </div>
  );
}

function Step({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center">
        {number}
      </div>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 pt-0.5">{children}</p>
    </div>
  );
}

interface InstallAppButtonProps {
  variant?: 'landing' | 'settings';
}

export function InstallAppButton({ variant = 'settings' }: InstallAppButtonProps) {
  const { state, prompt } = usePWAInstall();
  const [showSheet, setShowSheet] = useState(false);

  if (state === 'installed' || state === 'unsupported') return null;

  const handleClick = async () => {
    if (state === 'ios') {
      setShowSheet(true);
    } else if (state === 'android' && prompt) {
      await prompt();
    }
  };

  if (variant === 'landing') {
    return (
      <>
        <button
          onClick={handleClick}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors mx-auto"
        >
          <Smartphone size={13} />
          Add to Home Screen
        </button>
        {showSheet && <IOSInstructionSheet onClose={() => setShowSheet(false)} />}
      </>
    );
  }

  return (
    <>
      <button
        onClick={handleClick}
        className="flex w-full items-center gap-3 rounded-[2rem] border border-slate-200 bg-white px-5 py-4 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/60"
      >
        <div className="rounded-xl bg-indigo-50 p-2.5 dark:bg-indigo-950/40">
          <Smartphone size={16} className="text-indigo-600 dark:text-indigo-400" />
        </div>
        <div className="text-left">
          <p className="text-sm font-bold text-slate-900 dark:text-white">Add to Home Screen</p>
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500">Install as an app on your device</p>
        </div>
      </button>
      {showSheet && <IOSInstructionSheet onClose={() => setShowSheet(false)} />}
    </>
  );
}
