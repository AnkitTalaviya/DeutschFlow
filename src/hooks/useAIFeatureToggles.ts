import { useCallback, useEffect, useState } from 'react';
import {
  AI_TOGGLE_CHANGE_EVENT,
  AI_TOGGLE_FEATURES,
  getFeatureToggle,
  setFeatureToggle,
  type AIToggleChangeDetail,
  type AIToggleFeature,
} from '../lib/ai/aiFeatureToggles';

export interface AIFeatureToggleEntry {
  feature: AIToggleFeature;
  enabled: boolean;
  label: string;
  description: string;
  creditCost: string;
  automatic: boolean;
}

/** Full settings panel hook — returns all feature entries with reactive state. */
export function useAIFeatureToggles() {
  const [toggles, setToggles] = useState<Record<AIToggleFeature, boolean>>(() => {
    const features = Object.keys(AI_TOGGLE_FEATURES) as AIToggleFeature[];
    return Object.fromEntries(features.map((f) => [f, getFeatureToggle(f)])) as Record<
      AIToggleFeature,
      boolean
    >;
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const { feature, enabled } = (e as CustomEvent<AIToggleChangeDetail>).detail;
      setToggles((prev) => ({ ...prev, [feature]: enabled }));
    };
    window.addEventListener(AI_TOGGLE_CHANGE_EVENT, handler);
    return () => window.removeEventListener(AI_TOGGLE_CHANGE_EVENT, handler);
  }, []);

  const setToggle = useCallback((feature: AIToggleFeature, enabled: boolean) => {
    setFeatureToggle(feature, enabled);
    // State update is handled by the event listener above.
  }, []);

  const entries: AIFeatureToggleEntry[] = (Object.keys(AI_TOGGLE_FEATURES) as AIToggleFeature[]).map(
    (feature) => ({
      feature,
      enabled: toggles[feature],
      ...AI_TOGGLE_FEATURES[feature],
    }),
  );

  return { entries, toggles, setToggle };
}

/** Lightweight per-feature hook for components that only need one toggle. */
export function useFeatureToggle(feature: AIToggleFeature): boolean {
  const [enabled, setEnabled] = useState(() => getFeatureToggle(feature));

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<AIToggleChangeDetail>).detail;
      if (detail.feature === feature) {
        setEnabled(detail.enabled);
      }
    };
    window.addEventListener(AI_TOGGLE_CHANGE_EVENT, handler);
    return () => window.removeEventListener(AI_TOGGLE_CHANGE_EVENT, handler);
  }, [feature]);

  return enabled;
}
