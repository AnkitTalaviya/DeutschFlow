import { Star, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { Eyebrow, Display, Body } from '../ui/Text';
import type { CharacterDisplay, ScenarioDisplay } from '../../data/characters';
import type { ConversationTurn } from '../../hooks/useConversation';
import type { ConversationEndResult } from '../../lib/api/index.js';

interface Props {
  character:   CharacterDisplay;
  scenario:    ScenarioDisplay;
  turns:       ConversationTurn[];
  result:      ConversationEndResult;
  onDone:      () => void;
  onRestart:   () => void;
}

export function TranscriptScreen({ character, scenario, turns, result, onDone, onRestart }: Props) {
  const corrections = turns.filter(t => t.correction?.hasError);
  const grammarCount = corrections.filter(t => t.correction?.type !== 'vocabulary').length;
  const vocabCount   = corrections.filter(t => t.correction?.type === 'vocabulary').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <Eyebrow style={{ color: colors.semantic.success }}>Gespräch beendet</Eyebrow>
        <Display size="m" as="h1" style={{ marginTop: 8 }}>
          {scenario.titleDe}
        </Display>
        <Body style={{ color: colors.text.secondary, marginTop: 4 }}>
          with {character.name} · {turns.length} turns
        </Body>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 12 }}>
        {[
          { label: 'XP Earned', value: result.xpAwarded > 0 ? `+${result.xpAwarded}` : '0', color: colors.brand.coral },
          { label: 'Corrections', value: String(result.mistakeCount), color: colors.semantic.attention },
          { label: 'Saved to Review', value: String(result.vocabSavedToReview), color: colors.semantic.success },
        ].map(stat => (
          <div
            key={stat.label}
            style={{
              flex: 1, textAlign: 'center',
              background: colors.surface.s1,
              border: `1px solid ${colors.line.soft}`,
              borderRadius: radius.lg,
              padding: '12px 8px',
            }}
          >
            <div style={{
              fontFamily: fonts.display, fontSize: 22, fontWeight: 700, color: stat.color,
            }}>
              {stat.value}
            </div>
            <div style={{
              fontFamily: fonts.mono, fontSize: 10, color: colors.text.quaternary,
              textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: 2,
            }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Saved to review note */}
      {(vocabCount > 0 || grammarCount > 0) && (
        <div style={{
          background: `${colors.semantic.success}08`,
          border: `1px solid ${colors.semantic.success}25`,
          borderRadius: radius.lg,
          padding: '12px 16px',
          display: 'flex', alignItems: 'flex-start', gap: 10,
        }}>
          <Star size={14} style={{ color: colors.semantic.success, flexShrink: 0, marginTop: 2 }} />
          <Body style={{ color: colors.text.secondary, fontSize: 13 }}>
            {vocabCount > 0 && (
              <><strong style={{ color: colors.semantic.success }}>{vocabCount} vocabulary item{vocabCount !== 1 ? 's' : ''}</strong> saved to your review deck. </>
            )}
            {grammarCount > 0 && (
              <><strong style={{ color: colors.semantic.attention }}>{grammarCount} grammar correction{grammarCount !== 1 ? 's' : ''}</strong> highlighted below.</>
            )}
          </Body>
        </div>
      )}

      {/* Full transcript */}
      <div>
        <div style={{
          fontFamily: fonts.mono, fontSize: 11, color: colors.text.quaternary,
          textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12,
        }}>
          Transcript
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {turns.map((turn, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.2 }}
            >
              <div
                style={{
                  padding: '12px 14px',
                  background: turn.role === 'user' ? colors.surface.s2 : colors.surface.s1,
                  border: `1px solid ${turn.role === 'user' ? colors.line.soft : colors.line.default}`,
                  borderRadius: radius.lg,
                  borderLeft: turn.correction?.hasError
                    ? `3px solid ${turn.correction.type === 'vocabulary' ? colors.semantic.success : colors.semantic.attention}`
                    : undefined,
                }}
              >
                <div style={{
                  fontFamily: fonts.mono, fontSize: 10,
                  color: turn.role === 'user' ? colors.text.quaternary : character.color,
                  textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4,
                }}>
                  {turn.role === 'user' ? 'Du' : character.name}
                </div>
                <Body style={{ color: colors.text.primary, fontSize: 14 }}>
                  {turn.text}
                </Body>

                {/* Inline correction */}
                {turn.correction?.hasError && (
                  <div style={{
                    marginTop: 8, padding: '6px 10px',
                    background: turn.correction.type === 'vocabulary'
                      ? `${colors.semantic.success}12`
                      : `${colors.semantic.attention}12`,
                    borderRadius: radius.md,
                  }}>
                    <span style={{
                      fontFamily: fonts.mono, fontSize: 10,
                      color: turn.correction.type === 'vocabulary' ? colors.semantic.success : colors.semantic.attention,
                      textTransform: 'uppercase', letterSpacing: '0.06em',
                      marginRight: 8,
                    }}>
                      {turn.correction.type}
                    </span>
                    <span style={{ color: colors.semantic.error, fontFamily: fonts.body, fontSize: 13, textDecoration: 'line-through' }}>
                      {turn.correction.original}
                    </span>
                    <span style={{ color: colors.text.secondary, fontFamily: fonts.body, fontSize: 13 }}>{' → '}</span>
                    <span style={{ color: colors.semantic.success, fontFamily: fonts.body, fontSize: 13, fontWeight: 600 }}>
                      {turn.correction.corrected}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 8 }}>
        <button
          onClick={onRestart}
          style={{
            width: '100%', padding: '14px',
            background: colors.brand.coral, border: 'none', borderRadius: radius['2xl'],
            fontFamily: fonts.body, fontSize: 15, fontWeight: 700, color: '#fff',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          <RotateCcw size={16} />
          Nochmal spielen
        </button>

        <button
          onClick={onDone}
          style={{
            width: '100%', padding: '12px',
            background: 'none', border: `1px solid ${colors.line.default}`,
            borderRadius: radius['2xl'],
            fontFamily: fonts.body, fontSize: 14, color: colors.text.secondary,
            cursor: 'pointer',
          }}
        >
          Zurück
        </button>
      </div>
    </div>
  );
}
