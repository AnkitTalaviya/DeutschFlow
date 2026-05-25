import { colors, fonts } from '../../lib/theme/tokens';
import { Display, Body, Eyebrow } from '../ui/Text';

/**
 * Placeholder for the Sprechen (voice conversation) tab.
 * Real implementation ships in Phase 4.
 * Uses abstract gradient orb per design principles — no cartoon mascot.
 */
export function SprechenPlaceholder() {
  return (
    <div
      className="flex flex-col items-center justify-center text-center gap-8 px-6"
      style={{ minHeight: '65dvh', paddingTop: '10dvh' }}
    >
      {/* Abstract gradient orb — the AI's "face" per §3 principles */}
      <div
        style={{
          width: 96,
          height: 96,
          borderRadius: '50%',
          background: `radial-gradient(circle at 35% 35%, ${colors.semantic.ai}, ${colors.brand.coral} 70%)`,
          boxShadow: `0 0 48px rgba(123,140,255,0.35), 0 0 96px rgba(255,107,71,0.15)`,
          flexShrink: 0,
        }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 280 }}>
        <Eyebrow style={{ color: colors.semantic.ai }}>Kommt bald</Eyebrow>

        <Display size="m" as="h1">
          Echte Gespräche —<br />
          <span style={{ fontStyle: 'italic', color: colors.brand.coral }}>auf Deutsch</span>
        </Display>

        <Body>
          Practice real conversations with Lena (Berlin, casual), Max (München, formal),
          and Sophie (Wien, patient) — AI characters who remember every mistake
          and push you toward fluency.
        </Body>
      </div>

      {/* Teaser features */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          width: '100%',
          maxWidth: 300,
        }}
      >
        {[
          { emoji: '🎙️', label: 'Voice conversations with AI characters' },
          { emoji: '🧠', label: 'Remembers your mistakes between sessions' },
          { emoji: '📊', label: 'Phoneme-level pronunciation scoring' },
        ].map(({ emoji, label }) => (
          <div
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 14px',
              background: colors.surface.s1,
              borderRadius: 14,
              border: `1px solid ${colors.line.soft}`,
              textAlign: 'left',
            }}
          >
            <span style={{ fontSize: 18, flexShrink: 0 }}>{emoji}</span>
            <span
              style={{
                fontFamily: fonts.body,
                fontSize: 13,
                color: colors.text.mid,
                fontWeight: 500,
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
