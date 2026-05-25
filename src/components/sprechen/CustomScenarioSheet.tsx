import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, RefreshCw, ArrowRight } from 'lucide-react';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { Body, Eyebrow } from '../ui/Text';
import { conversationApi } from '../../lib/api/index.js';
import { ApiError } from '../../lib/api/client.js';
import type { CharacterDisplay, ScenarioDisplay } from '../../data/characters';

interface Props {
  character: CharacterDisplay;
  onGenerated: (scenario: ScenarioDisplay) => void;
  onClose:     () => void;
}

const MAX_CHARS = 300;
const MIN_CHARS = 10;

export function CustomScenarioSheet({ character, onGenerated, onClose }: Props) {
  const [situation, setSituation]   = useState('');
  const [loading,   setLoading]     = useState(false);
  const [error,     setError]       = useState<string | null>(null);
  const [generated, setGenerated]   = useState<{ id: string; title: string; description: string } | null>(null);

  const canGenerate = situation.trim().length >= MIN_CHARS && !loading;

  const handleGenerate = useCallback(async () => {
    if (!canGenerate) return;
    setLoading(true);
    setError(null);
    setGenerated(null);
    try {
      const result = await conversationApi.generate(character.id, situation.trim());
      setGenerated({ id: result.generatedScenarioId, title: result.title, description: result.description });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [character.id, situation, canGenerate]);

  const handleUse = useCallback(() => {
    if (!generated) return;
    onGenerated({
      id:                  generated.id,
      characterId:         character.id,
      title:               generated.title,
      titleDe:             generated.title,
      description:         generated.description,
      durationMin:         7,
      level:               'custom',
      targetPhrases:       [],
      available:           true,
      generatedScenarioId: generated.id,
    });
  }, [generated, character.id, onGenerated]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'flex-end',
      background: 'rgba(0,0,0,0.6)',
    }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%', maxWidth: 480, margin: '0 auto',
          background: colors.surface.s1,
          borderRadius: `${radius.xl}px ${radius.xl}px 0 0`,
          padding: '24px 20px 40px',
          border: `1px solid ${colors.line.default}`,
          borderBottom: 'none',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <Eyebrow style={{ color: colors.semantic.ai }}>Custom scenario</Eyebrow>
            <div style={{ fontFamily: fonts.display, fontSize: 18, fontWeight: 600, color: colors.text.primary, marginTop: 2 }}>
              Your situation, your practice
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
              borderRadius: radius.full, width: 32, height: 32,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={14} style={{ color: colors.text.secondary }} />
          </button>
        </div>

        {/* Input */}
        <div style={{ marginBottom: 16 }}>
          <Body style={{ color: colors.text.secondary, marginBottom: 8, fontSize: 13 }}>
            Describe the real situation you want to practise — e.g. "I have a job interview at a tech startup" or "I need to ask my landlord to fix the heating."
          </Body>
          <div style={{ position: 'relative' }}>
            <textarea
              value={situation}
              onChange={(e) => setSituation(e.target.value.slice(0, MAX_CHARS))}
              placeholder={`e.g. I'm visiting my German friend's family for the first time and meeting his parents.`}
              rows={4}
              style={{
                width: '100%', boxSizing: 'border-box',
                background: colors.surface.s2,
                border: `1px solid ${colors.line.default}`,
                borderRadius: radius.md,
                padding: '12px 14px',
                fontFamily: fonts.body, fontSize: 14,
                color: colors.text.primary,
                resize: 'none', outline: 'none',
                lineHeight: 1.5,
              }}
            />
            <div style={{
              position: 'absolute', bottom: 8, right: 10,
              fontFamily: fonts.mono, fontSize: 10,
              color: situation.length > MAX_CHARS * 0.9 ? colors.semantic.attention : colors.text.quaternary,
            }}>
              {situation.length}/{MAX_CHARS}
            </div>
          </div>
        </div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                marginBottom: 12, padding: '10px 14px',
                background: `${colors.semantic.error}10`,
                border: `1px solid ${colors.semantic.error}30`,
                borderRadius: radius.md,
                color: colors.semantic.error,
                fontSize: 13, fontFamily: fonts.body,
              }}
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Generated result */}
        <AnimatePresence>
          {generated && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                marginBottom: 16, padding: '14px 16px',
                background: `${colors.semantic.ai}08`,
                border: `1px solid ${colors.semantic.ai}25`,
                borderRadius: radius.lg,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Sparkles size={12} style={{ color: colors.semantic.ai }} />
                <span style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.semantic.ai, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Generated scenario
                </span>
              </div>
              <div style={{ fontFamily: fonts.display, fontSize: 15, fontWeight: 600, color: colors.text.primary, marginBottom: 4 }}>
                {generated.title}
              </div>
              <Body style={{ fontSize: 13, color: colors.text.secondary }}>
                {generated.description}
              </Body>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {generated ? (
            <>
              <button
                onClick={handleUse}
                style={{
                  width: '100%', padding: '14px',
                  background: colors.brand.coral,
                  border: 'none', borderRadius: radius.md,
                  fontFamily: fonts.display, fontSize: 15, fontWeight: 600,
                  color: '#fff', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}
              >
                Use this scenario
                <ArrowRight size={16} />
              </button>
              <button
                onClick={handleGenerate}
                disabled={loading || !canGenerate}
                style={{
                  width: '100%', padding: '12px',
                  background: colors.surface.s2,
                  border: `1px solid ${colors.line.default}`, borderRadius: radius.md,
                  fontFamily: fonts.body, fontSize: 14,
                  color: colors.text.secondary, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  opacity: loading ? 0.6 : 1,
                }}
              >
                <RefreshCw size={14} style={{ animation: loading ? 'spin 1s linear infinite' : undefined }} />
                Regenerate (free)
              </button>
            </>
          ) : (
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              style={{
                width: '100%', padding: '14px',
                background: canGenerate ? colors.semantic.ai : colors.surface.s3,
                border: 'none', borderRadius: radius.md,
                fontFamily: fonts.display, fontSize: 15, fontWeight: 600,
                color: canGenerate ? '#fff' : colors.text.quaternary,
                cursor: canGenerate ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 150ms ease',
              }}
            >
              {loading ? (
                <>
                  <RefreshCw size={15} style={{ animation: 'spin 1s linear infinite' }} />
                  Generating…
                </>
              ) : (
                <>
                  <Sparkles size={15} />
                  Generate scenario
                </>
              )}
            </button>
          )}
        </div>

        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </motion.div>
    </div>
  );
}
