import { Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { Eyebrow, Display, Body } from '../ui/Text';
import { CHARACTERS } from '../../data/characters';
import type { CharacterDisplay } from '../../data/characters';

interface Props {
  onSelect: (character: CharacterDisplay) => void;
}

export function CharacterSelectScreen({ onSelect }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ textAlign: 'center', paddingTop: 8 }}>
        <Eyebrow style={{ color: colors.semantic.ai }}>Sprechen</Eyebrow>
        <Display size="m" as="h1" style={{ marginTop: 8 }}>
          Wähle deinen<br />
          <span style={{ fontStyle: 'italic', color: colors.brand.coral }}>Gesprächspartner</span>
        </Display>
        <Body style={{ color: colors.text.secondary, marginTop: 8 }}>
          Real conversations with AI characters who remember your mistakes.
        </Body>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {CHARACTERS.map((char, i) => (
          <motion.button
            key={char.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => char.available && onSelect(char)}
            disabled={!char.available}
            style={{
              width: '100%',
              background: colors.surface.s1,
              border: `1px solid ${char.available ? colors.line.default : colors.line.soft}`,
              borderRadius: radius.lg,
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              cursor: char.available ? 'pointer' : 'default',
              textAlign: 'left',
              opacity: char.available ? 1 : 0.5,
              transition: 'border-color 150ms ease, background 150ms ease',
            }}
          >
            {/* Orb */}
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: `radial-gradient(circle at 35% 35%, ${char.color}, ${colors.background.base} 130%)`,
                boxShadow: char.available ? `0 0 24px ${char.color}40` : 'none',
                flexShrink: 0,
              }}
            />

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                <span style={{
                  fontFamily: fonts.display,
                  fontSize: 18,
                  fontWeight: 600,
                  color: colors.text.primary,
                }}>
                  {char.name}
                </span>
                <span style={{
                  fontFamily: fonts.mono,
                  fontSize: 11,
                  color: char.color,
                  background: `${char.color}15`,
                  padding: '2px 8px',
                  borderRadius: radius.full,
                  border: `1px solid ${char.color}30`,
                }}>
                  {char.register === 'du' ? 'du-Form' : 'Sie-Form'}
                </span>
              </div>
              <div style={{
                fontFamily: fonts.body,
                fontSize: 13,
                color: colors.text.secondary,
                marginBottom: 2,
              }}>
                {char.city}, {char.age}
              </div>
              <div style={{
                fontFamily: fonts.body,
                fontSize: 12,
                color: colors.text.tertiary,
              }}>
                {char.description}
              </div>
            </div>

            {/* Lock / arrow */}
            {!char.available && (
              <Lock size={16} style={{ color: colors.text.quaternary, flexShrink: 0 }} />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
