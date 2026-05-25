import { ArrowLeft, Clock, Lock, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { Eyebrow, Display, Body } from '../ui/Text';
import { getScenariosForCharacter } from '../../data/characters';
import type { CharacterDisplay, ScenarioDisplay } from '../../data/characters';

interface Props {
  character:   CharacterDisplay;
  onSelect:    (scenario: ScenarioDisplay) => void;
  onCustom:    () => void;
  onBack:      () => void;
}

export function ScenarioSelectScreen({ character, onSelect, onCustom, onBack }: Props) {
  const scenarios = getScenariosForCharacter(character.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={onBack}
          style={{
            background: colors.surface.s2,
            border: `1px solid ${colors.line.soft}`,
            borderRadius: radius.full,
            width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', flexShrink: 0,
          }}
        >
          <ArrowLeft size={16} style={{ color: colors.text.secondary }} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
              background: `radial-gradient(circle at 35% 35%, ${character.color}, ${colors.background.base} 130%)`,
              boxShadow: `0 0 16px ${character.color}40`,
            }}
          />
          <div>
            <div style={{ fontFamily: fonts.display, fontSize: 18, fontWeight: 600, color: colors.text.primary }}>
              {character.name}
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 12, color: colors.text.tertiary }}>
              {character.city} · {character.register === 'du' ? 'du-Form' : 'Sie-Form'}
            </div>
          </div>
        </div>
      </div>

      <div>
        <Eyebrow style={{ color: colors.semantic.ai }}>Szenario wählen</Eyebrow>
        <Display size="m" as="h2" style={{ marginTop: 4 }}>What do you want to practise?</Display>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {scenarios.map((scenario, i) => (
          <motion.button
            key={scenario.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => scenario.available && onSelect(scenario)}
            disabled={!scenario.available}
            style={{
              width: '100%', textAlign: 'left',
              background: colors.surface.s1,
              border: `1px solid ${scenario.available ? colors.line.default : colors.line.soft}`,
              borderRadius: radius.lg,
              padding: '16px 20px',
              cursor: scenario.available ? 'pointer' : 'default',
              opacity: scenario.available ? 1 : 0.5,
              transition: 'border-color 150ms ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div style={{
                fontFamily: fonts.display,
                fontSize: 16,
                fontWeight: 600,
                color: colors.text.primary,
              }}>
                {scenario.titleDe}
              </div>
              {!scenario.available && <Lock size={14} style={{ color: colors.text.quaternary, flexShrink: 0 }} />}
            </div>

            <Body style={{ color: colors.text.secondary, marginBottom: 12, fontSize: 13 }}>
              {scenario.description}
            </Body>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span style={{
                fontFamily: fonts.mono, fontSize: 11, color: colors.semantic.ai,
                background: `${colors.semantic.ai}15`, padding: '3px 8px',
                borderRadius: radius.full, border: `1px solid ${colors.semantic.ai}30`,
              }}>
                {scenario.level}
              </span>
              <span style={{
                fontFamily: fonts.mono, fontSize: 11, color: colors.text.tertiary,
                background: colors.surface.s2, padding: '3px 8px',
                borderRadius: radius.full, border: `1px solid ${colors.line.soft}`,
                display: 'flex', alignItems: 'center', gap: 4,
              }}>
                <Clock size={10} />
                {scenario.durationMin} min
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Custom scenario card */}
      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: scenarios.length * 0.08 + 0.04, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={onCustom}
        style={{
          width: '100%', textAlign: 'left',
          background: `${colors.semantic.ai}08`,
          border: `1px solid ${colors.semantic.ai}30`,
          borderRadius: radius.lg,
          padding: '16px 20px',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 14,
          transition: 'border-color 150ms ease',
        }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: radius.full, flexShrink: 0,
          background: `${colors.semantic.ai}18`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Sparkles size={16} style={{ color: colors.semantic.ai }} />
        </div>
        <div>
          <div style={{ fontFamily: fonts.display, fontSize: 15, fontWeight: 600, color: colors.text.primary, marginBottom: 2 }}>
            Create your own scenario
          </div>
          <div style={{ fontFamily: fonts.body, fontSize: 12, color: colors.text.tertiary }}>
            Describe a real situation — AI builds it for you
          </div>
        </div>
      </motion.button>
    </div>
  );
}
