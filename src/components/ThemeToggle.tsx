import { MoonStar, SunMedium } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useTheme } from '../hooks/useTheme';
import { cn } from '../lib/utils';

/**
 * One tap between light and dark, for the app chrome and the public site.
 *
 * Deliberately not a five-way picker: the full set (Light, Paper, Dark, Void,
 * Auto) stays in Du → Appearance, and this remembers which flavour was last
 * used on each side, so someone reading in Paper who flips to dark and back
 * lands in Paper again rather than plain light.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { resolved, toggle } = useTheme();

  const goingToDark = resolved === 'light';

  return (
    <button
      type="button"
      onClick={toggle}
      // The icon alone is the label, so it needs a real name and a live state.
      aria-label={goingToDark ? t('theme.switchToDark') : t('theme.switchToLight')}
      title={goingToDark ? t('theme.switchToDark') : t('theme.switchToLight')}
      className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-df-tx3',
        'transition-colors hover:bg-df-s2 hover:text-df-tx',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-df-coral/60',
        className,
      )}
    >
      {goingToDark ? <MoonStar size={18} /> : <SunMedium size={18} />}
    </button>
  );
}
