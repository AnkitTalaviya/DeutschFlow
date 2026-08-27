import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowUpCircle, RefreshCw } from 'lucide-react';
import logo from '../../assets/icon-mark.svg?url';
import { useVersion } from '../../context/VersionContext';
import { applyUpdate } from '../../lib/version/applyUpdate';

export function ForceUpdateScreen() {
  const { t } = useTranslation();
  const { config, currentVersion, latestVersion } = useVersion();

  const handleUpdate = () => void applyUpdate();

  const title = config?.updateTitle ?? t('update.defaultTitle');
  const message = config?.updateMessage ?? t('update.defaultMessage');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B0B0F] px-6 text-center"
      // Prevent any interaction reaching the app behind this screen
      style={{ touchAction: 'none' }}
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-[#FF6B47]/15 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-[#FF6B47]/10 blur-3xl animate-pulse [animation-delay:1.2s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-white/5 blur-3xl animate-pulse [animation-delay:0.6s]" />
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
            alt="Sprako AI"
            className="w-20 h-20 object-contain drop-shadow-2xl brightness-0 invert"
          />
        </motion.div>

        {/* Update icon badge */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.15 }}
          className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FF6B47]/20 ring-1 ring-[#FF6B47]/30 shadow-lg shadow-black/50"
        >
          <ArrowUpCircle className="text-[#FF6B47]" size={32} />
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
          <p className="text-df-tx4 text-sm font-medium leading-relaxed">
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
            <span className="text-xs font-semibold text-df-tx4 uppercase tracking-wider">
              {t('update.installed')}
            </span>
            <span className="text-sm font-black font-mono text-df-rose">
              v{currentVersion || '—'}
            </span>
          </div>
          <div className="h-px w-full bg-white/10" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-df-tx4 uppercase tracking-wider">
              {t('update.required')}
            </span>
            <span className="text-sm font-black font-mono text-df-mint">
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
          className="w-full flex items-center justify-center gap-3 rounded-2xl bg-[#FF6B47] hover:bg-[#ff7f5f] active:scale-[0.97] px-6 py-4 font-black text-white text-base shadow-2xl shadow-black/40 transition-all duration-150"
        >
          <RefreshCw size={20} />
          {t('update.updateNow')}
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="text-[11px] text-df-tx3 font-semibold uppercase tracking-widest"
        >
          {t('update.mandatoryFooter')}
        </motion.p>
      </div>
    </motion.div>
  );
}
