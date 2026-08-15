import { AppView } from '../../types';
import { colors, fonts, radius, motion } from '../../lib/theme/tokens';
import { LearnPathPage } from './LearnPathPage';

interface LernenTabProps {
  setView: (view: AppView) => void;
  onShowGrammarBrowser: () => void;
}


/**
 * Tools that had no entry point of their own before. Kept as data so the grid
 * stays one block of markup rather than six near-identical buttons.
 */
const TOOLS: { view: AppView; emoji: string; title: string; hint: string; aria: string }[] = [
  { view: 'phrasebook', emoji: '💬', title: 'Redemittel', hint: 'Feste Wendungen für Alltag und Prüfung', aria: 'Open phrasebook' },
  { view: 'starred',    emoji: '⭐', title: 'Markiert',   hint: 'Deine gespeicherten Wörter',            aria: 'Open starred vocabulary' },
  { view: 'daily-tips', emoji: '💡', title: 'Tipps',      hint: 'Kurze Lerntipps, jeden Tag neu',        aria: 'Open daily tips' },
  { view: 'story',      emoji: '📖', title: 'Geschichten', hint: 'KI-Geschichten auf deinem Niveau',     aria: 'Open AI story generator' },
  { view: 'dictionary', emoji: '🔎', title: 'Wörterbuch', hint: 'Nachschlagen und speichern',            aria: 'Open dictionary' },
  { view: 'games',      emoji: '🎮', title: 'Spiele',     hint: 'Üben, ohne dass es sich so anfühlt',    aria: 'Open games' },
];

export function LernenTab({ setView, onShowGrammarBrowser }: LernenTabProps) {
  return (
    <div>
      {/* Persistent search bar. Points at the content search rather than
          straight at the dictionary: a learner typing „Dativ" here almost never
          wants a single word's translation, they want the lesson, the quiz and
          the deck. The dictionary is the first result inside. */}
      <button
        onClick={() => setView('search')}
        aria-label="Search decks, grammar, quizzes and training"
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
          Decks, Grammatik, Quiz, Training …
        </span>
      </button>

      {/* SRS review entry — Study/SRS folds into Lernen per nav decision */}
      <button
        onClick={() => setView('srs')}
        aria-label="Start SRS review"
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
              Vokabeln üben
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              Spaced repetition review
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
        aria-label="Open grammar quizzes"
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
              Grammatik-Quiz
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              Teste dich — Modalverben und mehr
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
        aria-label="Open exam study plan"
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
              Prüfungsplan
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              Countdown zur Prüfung — dein Pensum für heute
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
        aria-label="Open exam training"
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
              Zertifikatstraining
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 1 }}>
              Prüfungsformate A1–C2 — Sprachbausteine, Lesen, Hören, Schreiben, Sprechen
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
          Werkzeuge
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {TOOLS.map((tool) => (
            <button
              key={tool.view}
              onClick={() => setView(tool.view)}
              aria-label={tool.aria}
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
                {tool.title}
              </span>
              <span style={{
                fontFamily: fonts.body, fontSize: 10.5, color: colors.text.tertiary, lineHeight: 1.35,
              }}>
                {tool.hint}
              </span>
            </button>
          ))}
        </div>
      </div>

      <LearnPathPage setView={setView} onShowGrammarBrowser={onShowGrammarBrowser} />
    </div>
  );
}
