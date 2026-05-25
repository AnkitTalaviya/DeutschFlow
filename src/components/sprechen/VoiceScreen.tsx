import { Mic, MicOff, Square } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { Body } from '../ui/Text';
import type { CharacterDisplay } from '../../data/characters';
import type { ConversationPhase, ConversationTurn } from '../../hooks/useConversation';

interface Props {
  character:       CharacterDisplay;
  phase:           ConversationPhase;
  turns:           ConversationTurn[];
  turnCount:       number;
  maxTurns:        number;
  lastUserText:    string;
  errorMessage:    string | null;
  sttSupported:    boolean;
  onStartListening: () => void;
  onStopListening:  () => void;
  onEnd:            () => void;
  onResetError:     () => void;
}

function OrbAnimation({ phase, color }: { phase: ConversationPhase; color: string }) {
  const isActive = phase === 'speaking' || phase === 'processing';
  const isListening = phase === 'listening';

  return (
    <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto' }}>
      {/* Pulse rings */}
      <AnimatePresence>
        {(isActive || isListening) && (
          <>
            {[0, 1].map(i => (
              <motion.div
                key={i}
                initial={{ scale: 1, opacity: 0.4 }}
                animate={{ scale: 1.8 + i * 0.4, opacity: 0 }}
                transition={{ duration: 1.5, delay: i * 0.5, repeat: Infinity, ease: 'easeOut' }}
                style={{
                  position: 'absolute', inset: 0,
                  borderRadius: '50%',
                  border: `2px solid ${isListening ? colors.semantic.error : color}`,
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Core orb */}
      <motion.div
        animate={isActive ? { scale: [1, 1.06, 1] } : isListening ? { scale: [1, 1.04, 1] } : { scale: 1 }}
        transition={{ duration: isActive ? 0.8 : 1.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: 0,
          borderRadius: '50%',
          background: `radial-gradient(circle at 35% 35%, ${color}, ${colors.background.base} 130%)`,
          boxShadow: isActive
            ? `0 0 48px ${color}60, 0 0 96px ${color}25`
            : isListening
            ? `0 0 32px ${colors.semantic.error}50`
            : `0 0 24px ${color}30`,
        }}
      />
    </div>
  );
}

function PhaseLabel({ phase, characterName }: { phase: ConversationPhase; characterName: string }) {
  const labels: Record<ConversationPhase, string> = {
    idle:       'Tap the mic to speak',
    listening:  'Listening…',
    processing: `${characterName} is thinking…`,
    speaking:   `${characterName} is speaking…`,
    result:     'Conversation ended',
    error:      'Something went wrong',
  };
  return (
    <div style={{
      fontFamily: fonts.body, fontSize: 14, color: colors.text.secondary,
      textAlign: 'center', minHeight: 20,
    }}>
      {labels[phase]}
    </div>
  );
}

export function VoiceScreen({
  character, phase, turns, turnCount, maxTurns,
  lastUserText, errorMessage, sttSupported,
  onStartListening, onStopListening, onEnd, onResetError,
}: Props) {
  const lastCharTurn = [...turns].reverse().find(t => t.role === 'character');
  const progressPct  = maxTurns > 0 ? (turnCount / maxTurns) * 100 : 0;
  const canSpeak     = phase === 'idle' || phase === 'error';

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24,
      paddingTop: 16, paddingBottom: 8,
    }}>
      {/* Turn progress */}
      <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          flex: 1, height: 4, background: colors.surface.s3,
          borderRadius: radius.full, overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', width: `${progressPct}%`,
            background: progressPct > 80 ? colors.semantic.error : colors.brand.coral,
            borderRadius: radius.full,
            transition: 'width 400ms ease',
          }} />
        </div>
        <span style={{
          fontFamily: fonts.mono, fontSize: 11, color: colors.text.tertiary, flexShrink: 0,
        }}>
          {turnCount}/{maxTurns}
        </span>
      </div>

      {/* Orb */}
      <OrbAnimation phase={phase} color={character.color} />

      {/* Phase label */}
      <PhaseLabel phase={phase} characterName={character.name} />

      {/* Character reply bubble */}
      <AnimatePresence mode="wait">
        {lastCharTurn && (
          <motion.div
            key={lastCharTurn.text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            style={{
              width: '100%',
              background: colors.surface.s1,
              border: `1px solid ${colors.line.default}`,
              borderRadius: radius.lg,
              padding: '14px 16px',
            }}
          >
            <div style={{
              fontFamily: fonts.mono, fontSize: 10, color: character.color,
              marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em',
            }}>
              {character.name}
            </div>
            <Body style={{ color: colors.text.primary, fontSize: 15 }}>
              {lastCharTurn.text}
            </Body>
            {/* Correction note */}
            {lastCharTurn.correction?.hasError && (
              <div style={{
                marginTop: 10, padding: '8px 12px',
                background: `${colors.semantic.attention}12`,
                border: `1px solid ${colors.semantic.attention}30`,
                borderRadius: radius.md,
              }}>
                <div style={{
                  fontFamily: fonts.mono, fontSize: 10, color: colors.semantic.attention,
                  marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em',
                }}>
                  Correction
                </div>
                <Body style={{ color: colors.text.mid, fontSize: 13 }}>
                  <span style={{ color: colors.semantic.error, textDecoration: 'line-through' }}>
                    {lastCharTurn.correction.original}
                  </span>
                  {' → '}
                  <span style={{ color: colors.semantic.success }}>
                    {lastCharTurn.correction.corrected}
                  </span>
                </Body>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* User's last spoken text */}
      {lastUserText && (phase === 'processing' || phase === 'speaking' || phase === 'idle') && (
        <div style={{
          width: '100%',
          background: colors.surface.s2,
          border: `1px solid ${colors.line.soft}`,
          borderRadius: radius.lg,
          padding: '10px 16px',
          display: 'flex', alignItems: 'flex-start', gap: 10,
        }}>
          <div style={{
            fontFamily: fonts.mono, fontSize: 10, color: colors.text.quaternary,
            textTransform: 'uppercase', letterSpacing: '0.08em', flexShrink: 0, paddingTop: 2,
          }}>
            Du
          </div>
          <Body style={{ color: colors.text.secondary, fontSize: 14 }}>{lastUserText}</Body>
        </div>
      )}

      {/* Error */}
      {errorMessage && phase === 'error' && (
        <div style={{
          width: '100%',
          background: `${colors.semantic.error}10`,
          border: `1px solid ${colors.semantic.error}30`,
          borderRadius: radius.lg,
          padding: '12px 16px',
        }}>
          <Body style={{ color: colors.semantic.error, fontSize: 13, marginBottom: 8 }}>
            {errorMessage}
          </Body>
          <button
            onClick={onResetError}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: fonts.body, fontSize: 13, color: colors.brand.coral,
              padding: 0, textDecoration: 'underline',
            }}
          >
            Try again
          </button>
        </div>
      )}

      {/* STT not supported */}
      {!sttSupported && (
        <Body style={{ color: colors.semantic.attention, fontSize: 13, textAlign: 'center' }}>
          Speech recognition is not supported in this browser. Use the app for voice conversations.
        </Body>
      )}

      {/* Mic button */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 8 }}>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={phase === 'listening' ? onStopListening : onStartListening}
          disabled={!canSpeak && phase !== 'listening'}
          style={{
            width: 72, height: 72,
            borderRadius: '50%',
            background: phase === 'listening'
              ? colors.semantic.error
              : canSpeak
              ? colors.brand.coral
              : colors.surface.s3,
            border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: canSpeak || phase === 'listening' ? 'pointer' : 'default',
            boxShadow: phase === 'listening'
              ? `0 0 0 8px ${colors.semantic.error}25`
              : canSpeak
              ? `0 0 24px ${colors.brand.coral}40`
              : 'none',
            transition: 'background 200ms ease, box-shadow 200ms ease',
          }}
        >
          {phase === 'listening'
            ? <MicOff size={28} color="#fff" />
            : <Mic size={28} color={canSpeak ? '#fff' : colors.text.quaternary} />
          }
        </motion.button>

        {/* End conversation */}
        <button
          onClick={onEnd}
          disabled={phase === 'processing' || phase === 'speaking'}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: fonts.body, fontSize: 13,
            color: phase === 'processing' || phase === 'speaking' ? colors.text.quaternary : colors.semantic.error,
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 12px',
            borderRadius: radius.full,
            transition: 'color 150ms ease',
          }}
        >
          <Square size={12} />
          Gespräch beenden
        </button>
      </div>
    </div>
  );
}
