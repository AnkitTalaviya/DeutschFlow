import { useTranslation } from 'react-i18next';

import { AppView } from '../../types';
import { colors, fonts, radius, motion } from '../../lib/theme/tokens';
import { useLearningPath } from '../../hooks/useLearningPath';
import { ProgressBar } from '../ui/ProgressBar';

interface LernenTabProps {
  setView: (view: AppView) => void;
}


/**
 * Tools that had no entry point of their own before. Kept as data so the grid
 * stays one block of markup rather than six near-identical buttons.
 *
 * `key` indexes into the `lernen.tools` namespace: this screen used to hardcode
 * its German, so a learner reading the app in English still met "Redemittel"
 * and "Werkzeuge".
 */
const TOOLS: { view: AppView; emoji: string; key: string }[] = [
  { view: 'phrasebook', emoji: '💬', key: 'phrasebook' },
  { view: 'starred',    emoji: '⭐', key: 'starred' },
  { view: 'daily-tips', emoji: '💡', key: 'tips' },
  { view: 'story',      emoji: '📖', key: 'story' },
  { view: 'dictionary', emoji: '🔎', key: 'dictionary' },
  { view: 'games',      emoji: '🎮', key: 'games' },
];

export function LernenTab({ setView }: LernenTabProps) {
  const { t } = useTranslation();
  // Just enough of the path to say where the learner is. The full chaptered
  // course is its own destination now (Lernpfad) — it used to be rendered
  // inline as the eighth block of this launcher menu, below four buttons and
  // six tool tiles, which is a lot of scrolling to reach the actual course.
  const { recommendedChapter, progressMap } = useLearningPath();
  const continuePct = recommendedChapter
    ? progressMap.get(recommendedChapter.id)?.completionPercent ?? 0
    : 0;

  return (
    <div>
      {/* Persistent search bar. Points at the content search rather than
          straight at the dictionary: a learner typing „Dativ" here almost never
          wants a single word's translation, they want the lesson, the quiz and
          the deck. The dictionary is the first result inside. */}
      <button
        onClick={() => setView('search')}
        aria-label={t('lernen.searchAria')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          width: '100%',
          padding: '10px 14px',
          marginBottom: 10,
          background: colors.surface.s1,
          border: `1px solid ${colors.line.soft}`,
          borderRadius: radius.xl,
          cursor: 'text',
          textAlign: 'left',
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={colors.text.tertiary} strokeWidth={2} strokeLinecap="round">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <span style={{ fontFamily: fonts.body, fontSize: 14, color: colors.text.tertiary, fontWeight: 400 }}>
          {t('lernen.searchPlaceholder')}
        </span>
      </button>

      {/* Where you are in the course, and one tap back into it. */}
      <button
        onClick={() => setView('learn-path')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          width: '100%',
          padding: '14px 16px',
          marginBottom: 10,
          background: `${colors.brand.coral}12`,
          border: `1px solid ${colors.brand.coral}40`,
          borderRadius: radius.xl,
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
          <span style={{
            fontFamily: fonts.body, fontSize: 10, fontWeight: 700,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: colors.brand.coral,
          }}>
            {t('nav.view.learn-path')}
          </span>
          {continuePct > 0 && (
            <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.text.tertiary }}>
              {continuePct}%
            </span>
          )}
        </span>
        <span style={{
          fontFamily: fonts.body, fontSize: 14.5, fontWeight: 600, color: colors.text.primary,
        }}>
          {recommendedChapter?.title ?? t('nav.sub.learn-path')}
        </span>
        {continuePct > 0 && <ProgressBar value={continuePct / 100} />}
      </button>

      {/* SRS review entry — Study/SRS folds into Lernen per nav decision */}
      <button
        onClick={() => setView('srs')}
        aria-label={t('lernen.srs.aria')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '12px 16px',
          marginBottom: 10,
          background: `linear-gradient(135deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
          border: `1px solid ${colors.line.default}`,
          borderRadius: radius.xl,
          cursor: 'pointer',
          textAlign: 'left',
          transition: `opacity ${motion.duration.micro} ${motion.easing.standard}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.semantic.ai} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a3 3 0 013 3v5a3 3 0 01-6 0V5a3 3 0 013-3z" />
            <path d="M9 21H7a2 2 0 01-2-2v-1a5 5 0 015-5h4a5 5 0 015 5v1a2 2 0 01-2 2h-2" />
          </svg>
          <div>
            <div style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: colors.text.primary }}>
              {t('lernen.srs.title')}
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              {t('lernen.srs.hint')}
            </div>
          </div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={colors.text.tertiary} strokeWidth={2} strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Tutor — ask in your own words, get an explanation and an exercise */}
      <button
        onClick={() => setView('tutor')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '12px 16px',
          marginBottom: 10,
          background: `linear-gradient(135deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
          border: `1px solid ${colors.semantic.ai}44`,
          borderRadius: radius.xl,
          cursor: 'pointer',
          textAlign: 'left',
          transition: `opacity ${motion.duration.micro} ${motion.easing.standard}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            aria-hidden="true"
            style={{
              width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
              background: `radial-gradient(circle at 35% 35%, ${colors.semantic.ai}, ${colors.background.base} 130%)`,
            }}
          />
          <div>
            <div style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: colors.text.primary }}>
              {t('nav.view.tutor')}
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              {t('nav.sub.tutor')}
            </div>
          </div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={colors.text.tertiary} strokeWidth={2} strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Grammar quizzes — true/false, MCQ, fill-in-the-blank & more */}
      <button
        onClick={() => setView('quizzes')}
        aria-label={t('lernen.quiz.aria')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '12px 16px',
          marginBottom: 10,
          background: `linear-gradient(135deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
          border: `1px solid ${colors.line.default}`,
          borderRadius: radius.xl,
          cursor: 'pointer',
          textAlign: 'left',
          transition: `opacity ${motion.duration.micro} ${motion.easing.standard}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.semantic.attention} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
          </svg>
          <div>
            <div style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: colors.text.primary }}>
              {t('lernen.quiz.title')}
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              {t('lernen.quiz.hint')}
            </div>
          </div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={colors.text.tertiary} strokeWidth={2} strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Prüfungsplan — countdown to the exam date, with today's share of the work */}
      <button
        onClick={() => setView('exam-plan')}
        aria-label={t('lernen.examPlan.aria')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '12px 16px',
          marginBottom: 10,
          background: `linear-gradient(135deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
          border: `1px solid ${colors.brand.coral}44`,
          borderRadius: radius.xl,
          cursor: 'pointer',
          textAlign: 'left',
          transition: `opacity ${motion.duration.micro} ${motion.easing.standard}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.brand.coral} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <div>
            <div style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: colors.text.primary }}>
              {t('lernen.examPlan.title')}
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              {t('lernen.examPlan.hint')}
            </div>
          </div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={colors.text.tertiary} strokeWidth={2} strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Zertifikatstraining — exam-format practice, A1–C2, all sections */}
      <button
        onClick={() => setView('training')}
        aria-label={t('lernen.training.aria')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '12px 16px',
          marginBottom: 20,
          background: `linear-gradient(135deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
          border: `1px solid ${colors.brand.coral}44`,
          borderRadius: radius.xl,
          cursor: 'pointer',
          textAlign: 'left',
          transition: `opacity ${motion.duration.micro} ${motion.easing.standard}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.brand.coral} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10L12 5 2 10l10 5 10-5z" />
            <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
          </svg>
          <div>
            <div style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: colors.text.primary }}>
              {t('lernen.training.title')}
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              {t('lernen.training.hint')}
            </div>
          </div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={colors.text.tertiary} strokeWidth={2} strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>


      {/* ── Werkzeuge ──────────────────────────────────────────────────────
          Four features that existed but had no entry point of their own:
          Phrasebook and Starred were reachable only from inside the dictionary,
          Daily Tips only from a popup bubble that vanishes once dismissed, and
          the story generator only from deep inside a learning chapter. A
          feature nobody can find is a feature that does not exist. */}
      <div style={{ marginTop: 18, marginBottom: 10 }}>
        <div style={{
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: colors.text.tertiary, marginBottom: 8,
        }}>
          {t('lernen.tools.heading')}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {TOOLS.map((tool) => (
            <button
              key={tool.view}
              onClick={() => setView(tool.view)}
              aria-label={t(`lernen.tools.${tool.key}.aria`)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4,
                padding: '12px 14px', width: '100%', textAlign: 'left', cursor: 'pointer',
                background: `linear-gradient(135deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
                border: `1px solid ${colors.line.default}`,
                borderRadius: radius.xl,
                transition: `opacity ${motion.duration.micro} ${motion.easing.standard}`,
              }}
            >
              <span style={{ fontSize: 17, lineHeight: 1 }} aria-hidden="true">{tool.emoji}</span>
              <span style={{
                fontFamily: fonts.body, fontSize: 12.5, fontWeight: 600, color: colors.text.primary,
              }}>
                {t(`lernen.tools.${tool.key}.title`)}
              </span>
              <span style={{
                fontFamily: fonts.body, fontSize: 10.5, color: colors.text.tertiary, lineHeight: 1.35,
              }}>
                {t(`lernen.tools.${tool.key}.hint`)}
              </span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
