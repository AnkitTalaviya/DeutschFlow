import { useState } from 'react';
import { Share, X, Smartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePWAInstall } from '../hooks/usePWAInstall';

function IOSInstructionSheet({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-t-[2rem] bg-df-s1 p-6 pb-10 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-df-tx">{t('install.addToHome')}</h2>
          <button onClick={onClose} className="rounded-full bg-df-s2 p-2">
            <X size={16} className="text-df-tx3" />
          </button>
        </div>

        <div className="space-y-4">
          <Step number={1}>{t('install.step1')}</Step>
          <Step number={2}>{t('install.step2')}</Step>
          <Step number={3}>{t('install.step3')}</Step>
        </div>

        <p className="text-xs font-medium text-df-tx4 text-center">
          {t('install.safariOnly')}
        </p>
      </div>
    </div>
  );
}

function Step({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-df-coral text-white text-xs font-black flex items-center justify-center">
        {number}
      </div>
      <p className="text-sm font-medium text-df-tx2 pt-0.5">{children}</p>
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
          className="flex items-center gap-1.5 text-xs font-semibold text-df-tx4 hover:text-df-coral dark:hover:text-df-coral transition-colors mx-auto"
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
        className="flex w-full items-center gap-3 rounded-[2rem] border border-df-line px-5 py-4 shadow-sm transition-colors hover:bg-df-s2 bg-df-s1 dark:hover:bg-df-s2/60"
      >
        <div className="rounded-xl bg-df-coral/10 p-2.5">
          <Smartphone size={16} className="text-df-coral" />
        </div>
        <div className="text-left">
          <p className="text-sm font-bold text-df-tx">{t('install.addToHome')}</p>
          <p className="text-xs font-medium text-df-tx4">{t('install.installApp')}</p>
        </div>
      </button>
      {showSheet && <IOSInstructionSheet onClose={() => setShowSheet(false)} />}
    </>
  );
}
