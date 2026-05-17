import { useState } from 'react';
import { Share, X, Smartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePWAInstall } from '../hooks/usePWAInstall';

function IOSInstructionSheet({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-t-[2rem] bg-white dark:bg-slate-900 p-6 pb-10 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-slate-900 dark:text-white">{t('install.addToHome')}</h2>
          <button onClick={onClose} className="rounded-full bg-slate-100 dark:bg-slate-800 p-2">
            <X size={16} className="text-slate-500" />
          </button>
        </div>

        <div className="space-y-4">
          <Step number={1}>{t('install.step1')}</Step>
          <Step number={2}>{t('install.step2')}</Step>
          <Step number={3}>{t('install.step3')}</Step>
        </div>

        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 text-center">
          {t('install.safariOnly')}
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
  const { t } = useTranslation();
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
          {t('install.addToHome')}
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
          <p className="text-sm font-bold text-slate-900 dark:text-white">{t('install.addToHome')}</p>
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{t('install.installApp')}</p>
        </div>
      </button>
      {showSheet && <IOSInstructionSheet onClose={() => setShowSheet(false)} />}
    </>
  );
}
