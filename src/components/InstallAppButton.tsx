import { useState } from 'react';
import { Share, X, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

function IOSInstructionSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-[#0E2547]/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-t-3xl bg-white dark:bg-[#16315A] p-6 pb-10 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-base font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Add to Home Screen</h2>
          <button onClick={onClose} className="rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] p-2">
            <X size={16} className="text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]" />
          </button>
        </div>

        <div className="space-y-4">
          <Step number={1}>
            Tap the{' '}
            <span className="inline-flex items-center gap-1 font-bold text-[#0E2547] dark:text-[#FAF6EC]">
              <Share size={13} />
              Share
            </span>{' '}
            button at the bottom of Safari
          </Step>
          <Step number={2}>
            Scroll down and tap{' '}
            <span className="font-bold text-[#0E2547] dark:text-[#FAF6EC]">"Add to Home Screen"</span>
          </Step>
          <Step number={3}>
            Tap <span className="font-bold text-[#0E2547] dark:text-[#FAF6EC]">"Add"</span> — done!
          </Step>
        </div>

        <p className="text-xs font-medium text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] text-center">
          Must be opened in <span className="font-bold">Safari</span> to install
        </p>
      </div>
    </div>
  );
}

function Step({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#0E2547] dark:bg-[#C9A24E] text-[#FAF6EC] dark:text-[#0E2547] text-xs font-bold flex items-center justify-center">
        {number}
      </div>
      <p className="text-sm font-medium text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)] pt-0.5">{children}</p>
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
          className="flex items-center gap-1.5 text-xs font-semibold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] hover:text-[#C9A24E] dark:hover:text-[#C9A24E] transition-colors mx-auto"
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
        className="flex w-full items-center gap-3 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white px-5 py-4 shadow-sm transition-colors hover:bg-[#FAF6EC] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:hover:bg-[rgba(250,246,236,0.08)]"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
          <Smartphone size={16} />
        </div>
        <div className="text-left">
          <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">Add to Home Screen</p>
          <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Install as an app on your device</p>
        </div>
      </button>
      {showSheet && <IOSInstructionSheet onClose={() => setShowSheet(false)} />}
    </>
  );
}
