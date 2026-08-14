import { useTranslation } from 'react-i18next';
import { RotateCcw } from 'lucide-react';

import { colors } from '../../lib/theme/tokens';

/**
 * Offered at the top of a training task when unfinished answers from a previous
 * visit are waiting.
 *
 * It is a choice, never an automatic restore. Silently refilling the gaps would
 * leave the learner unsure whether those answers were theirs or the app's, and
 * a task half-answered by an earlier self is a different exercise from a fresh
 * one — they should get to decide which they are doing.
 */
export function ResumeBanner({
  count,
  total,
  onRestore,
  onDiscard,
}: {
  count: number;
  total: number;
  onRestore: () => void;
  onDiscard: () => void;
}) {
  const { t } = useTranslation();

  return (
    <div
      style={{
        borderRadius: 14,
        padding: '12px 14px',
        background: colors.surface.s2,
        border: `1px solid ${colors.brand.coral}55`,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <RotateCcw size={15} style={{ color: colors.brand.coral, flexShrink: 0 }} />
        <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13.5, lineHeight: 1.5 }}>
          {t('training.resume.body', { count, total })}
        </span>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={onRestore}
          style={{
            borderRadius: 10,
            padding: '8px 14px',
            border: 'none',
            cursor: 'pointer',
            background: colors.brand.coral,
            color: '#fff',
            fontSize: 12,
            fontWeight: 800,
          }}
        >
          {t('training.resume.continue')}
        </button>
        <button
          type="button"
          onClick={onDiscard}
          style={{
            borderRadius: 10,
            padding: '8px 14px',
            cursor: 'pointer',
            background: 'transparent',
            border: `1px solid ${colors.line.soft}`,
            color: colors.text.secondary,
            fontSize: 12,
            fontWeight: 800,
          }}
        >
          {t('training.resume.restart')}
        </button>
      </div>
    </div>
  );
}
