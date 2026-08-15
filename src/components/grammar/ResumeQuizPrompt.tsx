import { useTranslation } from 'react-i18next';

import { colors } from '../../lib/theme/tokens';

/**
 * Offered when a quiz was left unfinished on an earlier visit.
 *
 * Shared by GrammarQuizPage and QuizRunner: both run on useGrammarQuiz, so both
 * save a position, and a saved position that is never offered back is worse
 * than not saving at all — the learner cannot see it and cannot clear it.
 */
export function ResumeQuizPrompt({
  title,
  index,
  total,
  onResume,
  onRestart,
}: {
  title: string;
  /** Zero-based saved position; displayed as index + 1. */
  index: number;
  total: number;
  onResume: () => void;
  onRestart: () => void;
}) {
  const { t } = useTranslation();

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 95,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(11,11,15,0.85)',
        backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
        padding: 20,
      }}
    >
      <div style={{
        width: '100%', maxWidth: 360, borderRadius: 18, padding: 22,
        background: colors.surface.s1, border: `1px solid ${colors.line.soft}`,
        textAlign: 'center',
      }}>
        <h3 style={{ color: colors.text.primary, fontSize: 17, fontWeight: 800, margin: 0 }}>
          {t('srs.resume.title')}
        </h3>
        <p style={{ color: colors.text.secondary, fontSize: 13.5, lineHeight: 1.55, marginTop: 8 }}>
          {t('srs.resume.body', { deck: title, index: index + 1, total })}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 18 }}>
          <button
            type="button"
            onClick={onResume}
            style={{
              borderRadius: 12, padding: '12px 16px', border: 'none', cursor: 'pointer',
              background: colors.brand.coral, color: '#fff', fontSize: 12, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.08em',
            }}
          >
            {t('srs.resume.continue', { index: index + 1 })}
          </button>
          <button
            type="button"
            onClick={onRestart}
            style={{
              borderRadius: 12, padding: '12px 16px', cursor: 'pointer',
              background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
              color: colors.text.secondary, fontSize: 12, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.08em',
            }}
          >
            {t('srs.resume.restart')}
          </button>
        </div>
      </div>
    </div>
  );
}
