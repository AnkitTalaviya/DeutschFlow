import { ArrowLeft, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { Eyebrow, Display, Body } from '../ui/Text';
import type { CharacterDisplay, ScenarioDisplay } from '../../data/characters';

interface Props {
  character:       CharacterDisplay;
  scenario:        ScenarioDisplay;
  creditsRequired: number;
  creditBalance:   number;
  onStart:         () => void;
  onBack:          () => void;
  starting:        boolean;
}

export function BriefingScreen({
  character, scenario, creditsRequired, creditBalance, onStart, onBack, starting,
}: Props) {
  const canAfford = creditBalance >= creditsRequired;
  // BYOK users always shown as canAfford (API handles 0 cost)
  const isByok    = creditBalance < 0; // sentinel — unused here, server handles it

  void isByok;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={onBack}
          disabled={starting}
          style={{
            background: colors.surface.s2,
            border: `1px solid ${colors.line.soft}`,
            borderRadius: radius.full,
            width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: starting ? 'default' : 'pointer', flexShrink: 0,
            opacity: starting ? 0.4 : 1,
          }}
        >
          <ArrowLeft size={16} style={{ color: colors.text.secondary }} />
        </button>
        <Eyebrow style={{ color: colors.semantic.ai }}>Bereit zum Sprechen?</Eyebrow>
      </div>

      {/* Orb + character */}
      <div style={{ textAlign: 'center' }}>
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 88, height: 88, borderRadius: '50%', margin: '0 auto 16px',
            background: `radial-gradient(circle at 35% 35%, ${character.color}, ${colors.background.base} 130%)`,
            boxShadow: `0 0 40px ${character.color}50, 0 0 80px ${character.color}20`,
          }}
        />
        <Display size="m" as="h1">
          {scenario.titleDe}
        </Display>
        <Body style={{ color: colors.text.secondary, marginTop: 4 }}>
          with {character.name} from {character.city}
        </Body>
      </div>

      {/* Target phrases */}
      <div
        style={{
          background: colors.surface.s1,
          border: `1px solid ${colors.line.soft}`,
          borderRadius: radius.lg,
          padding: '16px 20px',
        }}
      >
        <div style={{
          fontFamily: fonts.mono, fontSize: 11, fontWeight: 600,
          color: colors.text.tertiary, textTransform: 'uppercase', letterSpacing: '0.08em',
          marginBottom: 12,
        }}>
          Target phrases
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {scenario.targetPhrases.map(phrase => (
            <div
              key={phrase}
              style={{
                fontFamily: fonts.body, fontSize: 14, color: colors.text.mid,
                padding: '8px 12px',
                background: colors.surface.s2,
                borderRadius: radius.md,
                border: `1px solid ${colors.line.soft}`,
              }}
            >
              {phrase}
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div
        style={{
          background: `${colors.semantic.ai}08`,
          border: `1px solid ${colors.semantic.ai}20`,
          borderRadius: radius.lg,
          padding: '14px 16px',
        }}
      >
        <Body style={{ color: colors.text.secondary, fontSize: 13 }}>
          <strong style={{ color: colors.semantic.ai }}>Tip:</strong>{' '}
          Speak naturally in German. {character.name} will correct mistakes gently.
          Corrections are saved to your review deck.
        </Body>
      </div>

      {/* Credit cost */}
      {creditsRequired > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          fontFamily: fonts.body, fontSize: 13, color: colors.text.secondary,
        }}>
          <Zap size={14} style={{ color: colors.semantic.attention }} />
          <span>
            This conversation costs{' '}
            <strong style={{ color: colors.semantic.attention }}>{creditsRequired} credits</strong>
            {' '}(you have {creditBalance}).
          </span>
        </div>
      )}

      {/* CTA */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onStart}
        disabled={starting || !canAfford}
        style={{
          width: '100%',
          background: starting || !canAfford ? colors.surface.s3 : colors.brand.coral,
          color: starting || !canAfford ? colors.text.tertiary : '#fff',
          border: 'none',
          borderRadius: radius['2xl'],
          padding: '16px 24px',
          fontFamily: fonts.body,
          fontSize: 16,
          fontWeight: 700,
          cursor: starting || !canAfford ? 'default' : 'pointer',
          transition: 'background 200ms ease',
        }}
      >
        {starting ? 'Starting…' : !canAfford ? 'Insufficient credits' : `Gespräch starten`}
      </motion.button>

      {!canAfford && creditsRequired > 0 && (
        <Body style={{ color: colors.semantic.error, textAlign: 'center', fontSize: 13 }}>
          You need {creditsRequired} credits. Add your own Gemini key for free usage, or buy more credits.
        </Body>
      )}
    </div>
  );
}
