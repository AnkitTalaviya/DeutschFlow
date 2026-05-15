import { useState, useEffect } from 'react';

type InstallState = 'installed' | 'ios' | 'android' | 'unsupported';

interface PWAInstall {
  state: InstallState;
  prompt: (() => Promise<void>) | null;
}

export function usePWAInstall(): PWAInstall {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as any).standalone === true;

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !(window as any).MSStream;
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (isStandalone) return { state: 'installed', prompt: null };
  if (isIOS && isSafari) return { state: 'ios', prompt: null };
  if (deferredPrompt) {
    return {
      state: 'android',
      prompt: async () => {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        setDeferredPrompt(null);
      },
    };
  }
  return { state: 'unsupported', prompt: null };
}
