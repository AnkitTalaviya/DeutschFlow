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
    <div className="rounded-2xl border border-df-amber/25 bg-df-amber/10 px-4 py-3">
      <p className="text-sm font-semibold text-df-amber dark:text-df-amber">
        <span className="font-black">{label}</span> is turned off in Credit Settings.
      </p>
      <button
        type="button"
        onClick={handleEnable}
        className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-df-coral px-3 py-1.5 text-[11px] font-black text-white shadow transition-colors hover:bg-df-coral-dim"
      >
        <Zap size={10} fill="currentColor" />
        Enable {label}
      </button>
    </div>
  );
}
