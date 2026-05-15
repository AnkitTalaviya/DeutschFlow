import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { motion } from 'motion/react';
import { ArrowUpCircle, Smartphone } from 'lucide-react';
import logo from '../../logo.png';
import { useVersion } from '../../context/VersionContext';

export function ForceUpdateScreen() {
  const { config, currentVersion, latestVersion } = useVersion();

  // Swallow the Android hardware back button — user MUST update.
  // This listener is registered while this component is mounted and
  // takes priority because it fires first (registered later in the queue).
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let handle: { remove: () => void } | null = null;

    CapacitorApp.addListener('backButton', () => {
      // intentionally empty — block all back navigation
    }).then(h => {
      handle = h;
    });

    return () => {
      handle?.remove();
    };
  }, []);

  const handleUpdate = async () => {
    const url =
      config?.playStoreUrl ??
      'https://play.google.com/store/apps/details?id=com.deutschflow.ai';

    if (Capacitor.isNativePlatform()) {
      await Browser.open({ url });
    } else {
      // Web/PWA: hard-reload clears stale assets
      window.location.reload();
    }
  };

  const title = config?.updateTitle ?? 'Update Required';
  const message =
    config?.updateMessage ??
    'Please update DeutschFlow AI to the latest version to continue.';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-violet-950 px-6 text-center"
      // Prevent any touch events reaching the app behind this screen
      style={{ touchAction: 'none' }}
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-indigo-600/25 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-violet-600/25 blur-3xl animate-pulse [animation-delay:1.2s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-indigo-800/20 blur-3xl animate-pulse [animation-delay:0.6s]" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-7 max-w-xs w-full">

        {/* App logo */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.05 }}
        >
          <img
            src={logo}
            alt="DeutschFlow AI"
            className="w-20 h-20 object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Update icon badge */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.15 }}
          className="flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/20 ring-1 ring-indigo-400/30 shadow-lg shadow-indigo-900/50"
        >
          <ArrowUpCircle className="text-indigo-300" size={32} />
        </motion.div>

        {/* Heading + message */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="space-y-2.5"
        >
          <h1 className="text-2xl font-black text-white tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-slate-300 text-sm font-medium leading-relaxed">
            {message}
          </p>
        </motion.div>

        {/* Version comparison card */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="w-full rounded-2xl bg-white/5 ring-1 ring-white/10 px-5 py-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Installed
            </span>
            <span className="text-sm font-black font-mono text-rose-400">
              v{currentVersion || '—'}
            </span>
          </div>
          <div className="h-px w-full bg-white/10" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Required
            </span>
            <span className="text-sm font-black font-mono text-emerald-400">
              v{latestVersion || '—'}
            </span>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45 }}
          onClick={handleUpdate}
          className="w-full flex items-center justify-center gap-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 active:scale-[0.97] px-6 py-4 font-black text-white text-base shadow-2xl shadow-indigo-900/60 transition-all duration-150"
        >
          <Smartphone size={20} />
          Update Now
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="text-[11px] text-slate-500 font-semibold uppercase tracking-widest"
        >
          DeutschFlow AI · Mandatory Update
        </motion.p>
      </div>
    </motion.div>
  );
}
