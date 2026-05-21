import { Zap } from 'lucide-react';
import {
  AI_TOGGLE_FEATURES,
  setFeatureToggle,
  type AIToggleFeature,
} from '../../lib/ai/aiFeatureToggles';

interface FeatureOffBannerProps {
  feature: AIToggleFeature;
  onEnabled?: () => void;
}

export function FeatureOffBanner({ feature, onEnabled }: FeatureOffBannerProps) {
  const { label } = AI_TOGGLE_FEATURES[feature];

  const handleEnable = () => {
    setFeatureToggle(feature, true);
    onEnabled?.();
  };

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-800/40 dark:bg-amber-950/30">
      <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
        <span className="font-black">{label}</span> is turned off in Credit Settings.
      </p>
      <button
        type="button"
        onClick={handleEnable}
        className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-[11px] font-black text-white shadow transition-colors hover:bg-indigo-700"
      >
        <Zap size={10} fill="currentColor" />
        Enable {label}
      </button>
    </div>
  );
}
