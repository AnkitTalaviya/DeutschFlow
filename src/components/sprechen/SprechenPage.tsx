import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CharacterSelectScreen }  from './CharacterSelectScreen';
import { ScenarioSelectScreen }   from './ScenarioSelectScreen';
import { CustomScenarioSheet }    from './CustomScenarioSheet';
import { BriefingScreen }         from './BriefingScreen';
import { VoiceScreen }            from './VoiceScreen';
import { TranscriptScreen }       from './TranscriptScreen';
import { useConversation }        from '../../hooks/useConversation';
import { useCredits }             from '../../hooks/useCredits';
import { conversationApi }        from '../../lib/api/index.js';
import { ApiError }               from '../../lib/api/client.js';
import type { CharacterDisplay, ScenarioDisplay } from '../../data/characters';
import { colors } from '../../lib/theme/tokens';

type SprechenView =
  | 'character-select'
  | 'scenario-select'
  | 'briefing'
  | 'voice'
  | 'transcript';

const CONVERSATION_COST = 15; // credits shown in briefing; server enforces actual cost

export function SprechenPage() {
  const [sprechenView, setSprechenView] = useState<SprechenView>('character-select');
  const [character,    setCharacter]    = useState<CharacterDisplay | null>(null);
  const [scenario,     setScenario]     = useState<ScenarioDisplay  | null>(null);
  const [sessionId,    setSessionId]    = useState<string | null>(null);
  const [starting,       setStarting]       = useState(false);
  const [startError,     setStartError]     = useState<string | null>(null);
  const [showCustomSheet, setShowCustomSheet] = useState(false);

  const { balance: creditBalance } = useCredits();
  const conv = useConversation(sessionId);

  // ── Character select ──────────────────────────────────────────────────────────

  const handleSelectCharacter = useCallback((char: CharacterDisplay) => {
    setCharacter(char);
    setSprechenView('scenario-select');
  }, []);

  // ── Scenario select ───────────────────────────────────────────────────────────

  const handleSelectScenario = useCallback((sc: ScenarioDisplay) => {
    setScenario(sc);
    setSprechenView('briefing');
  }, []);

  // ── Start conversation ────────────────────────────────────────────────────────

  const handleStart = useCallback(async () => {
    if (!character || !scenario || starting) return;
    setStarting(true);
    setStartError(null);
    try {
      const res = await conversationApi.start(
        character.id,
        scenario.generatedScenarioId ? undefined : scenario.id,
        scenario.generatedScenarioId,
      );
      setSessionId(res.sessionId);
      setSprechenView('voice');
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Could not start conversation. Please try again.';
      setStartError(msg);
    } finally {
      setStarting(false);
    }
  }, [character, scenario, starting]);

  // ── End conversation (from voice screen) ──────────────────────────────────────

  const handleEndFromVoice = useCallback(async () => {
    await conv.endConversation();
    // phase transitions to 'result' inside useConversation
  }, [conv]);

  // conv.phase === 'result' → show transcript screen
  const showTranscript = conv.phase === 'result' && sprechenView === 'voice';

  // ── Restart ───────────────────────────────────────────────────────────────────

  const handleRestart = useCallback(() => {
    setSessionId(null);
    setSprechenView('briefing');
  }, []);

  const handleDone = useCallback(() => {
    setSessionId(null);
    setCharacter(null);
    setScenario(null);
    setShowCustomSheet(false);
    setSprechenView('character-select');
  }, []);

  // ── Render ────────────────────────────────────────────────────────────────────

  const renderContent = () => {
    // Transcript overlays the voice screen when conversation ends
    if (showTranscript && character && scenario && conv.result) {
      return (
        <TranscriptScreen
          key="transcript"
          character={character}
          scenario={scenario}
          turns={conv.turns}
          result={conv.result}
          onDone={handleDone}
          onRestart={handleRestart}
        />
      );
    }

    switch (sprechenView) {
      case 'character-select':
        return <CharacterSelectScreen key="char-select" onSelect={handleSelectCharacter} />;

      case 'scenario-select':
        return character ? (
          <ScenarioSelectScreen
            key="scenario-select"
            character={character}
            onSelect={handleSelectScenario}
            onCustom={() => setShowCustomSheet(true)}
            onBack={() => setSprechenView('character-select')}
          />
        ) : null;

      case 'briefing':
        return character && scenario ? (
          <div key="briefing">
            <BriefingScreen
              character={character}
              scenario={scenario}
              creditsRequired={CONVERSATION_COST}
              creditBalance={creditBalance ?? 999}
              onStart={handleStart}
              onBack={() => setSprechenView('scenario-select')}
              starting={starting}
            />
            {startError && (
              <div style={{
                marginTop: 12, padding: '10px 14px',
                background: `${colors.semantic.error}10`,
                border: `1px solid ${colors.semantic.error}30`,
                borderRadius: 12,
                color: colors.semantic.error,
                fontSize: 13,
                fontFamily: 'var(--font-body)',
              }}>
                {startError}
              </div>
            )}
          </div>
        ) : null;

      case 'voice':
        return character ? (
          <VoiceScreen
            key="voice"
            character={character}
            phase={conv.phase}
            turns={conv.turns}
            turnCount={conv.turnCount}
            maxTurns={conv.maxTurns}
            lastUserText={conv.lastUserText}
            errorMessage={conv.errorMessage}
            sttSupported={conv.sttSupported}
            onStartListening={conv.startListening}
            onStopListening={conv.stopListening}
            onEnd={handleEndFromVoice}
            onResetError={conv.resetError}
          />
        ) : null;

      default:
        return null;
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', paddingTop: 8, paddingBottom: 24 }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={showTranscript ? 'transcript' : sprechenView}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showCustomSheet && character && (
          <CustomScenarioSheet
            character={character}
            onGenerated={(sc) => {
              setShowCustomSheet(false);
              handleSelectScenario(sc);
            }}
            onClose={() => setShowCustomSheet(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
