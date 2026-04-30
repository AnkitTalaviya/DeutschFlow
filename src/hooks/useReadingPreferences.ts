import { useCallback, useState } from 'react';

export interface ReadingPreferences {
  textSize: 'small' | 'medium' | 'large' | 'xl';
  lineSpacing: 'compact' | 'comfortable' | 'spacious';
  showExamples: boolean;
  showTranslations: boolean;
}

const STORAGE_KEY = 'deutschflow:reading-prefs';

const DEFAULTS: ReadingPreferences = {
  textSize: 'medium',
  lineSpacing: 'comfortable',
  showExamples: true,
  showTranslations: true,
};

function loadPrefs(): ReadingPreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULTS, ...(JSON.parse(raw) as Partial<ReadingPreferences>) };
  } catch {
    // ignore parse errors
  }
  return DEFAULTS;
}

export const TEXT_SIZE_CLASSES: Record<ReadingPreferences['textSize'], string> = {
  small: 'text-sm',
  medium: 'text-base',
  large: 'text-lg',
  xl: 'text-xl',
};

export const LINE_SPACING_CLASSES: Record<ReadingPreferences['lineSpacing'], string> = {
  compact: 'leading-snug',
  comfortable: 'leading-relaxed',
  spacious: 'leading-loose',
};

export function useReadingPreferences() {
  const [prefs, setPrefsState] = useState<ReadingPreferences>(loadPrefs);

  const setPrefs = useCallback((patch: Partial<ReadingPreferences>) => {
    setPrefsState((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return { prefs, setPrefs };
}
