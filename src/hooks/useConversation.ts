/**
 * State machine for a Sprechen voice conversation session.
 *
 * Phases:
 *   idle       → ready to listen
 *   listening  → browser speech recognition is active
 *   processing → POST /turn in flight
 *   speaking   → TTS is playing character reply
 *   result     → conversation ended, transcript available
 *   error      → recoverable error (user can retry the turn)
 */

import { useCallback, useRef, useState } from 'react';
import {
  createRecognizer,
  isSpeechRecognitionSupported,
  type Recognizer,
} from '../lib/speech/recognition';
import { useSpeechSynthesis } from './useSpeechSynthesis';
import { conversationApi } from '../lib/api/index.js';
import type { CorrectionNote, ConversationTurnRow, ConversationEndResult } from '../lib/api/index.js';
import { ApiError } from '../lib/api/client.js';

export type ConversationPhase =
  | 'idle'
  | 'listening'
  | 'processing'
  | 'speaking'
  | 'result'
  | 'error';

export interface ConversationTurn {
  role:       'user' | 'character';
  text:       string;
  correction: CorrectionNote | null;
}

export interface UseConversationReturn {
  phase:          ConversationPhase;
  turns:          ConversationTurn[];
  turnCount:      number;
  maxTurns:       number;
  lastUserText:   string;
  errorMessage:   string | null;
  result:         ConversationEndResult | null;
  sessionId:      string | null;
  startListening: () => Promise<void>;
  stopListening:  () => Promise<void>;
  endConversation: () => Promise<void>;
  resetError:     () => void;
  sttSupported:   boolean;
}

export function useConversation(sessionId: string | null): UseConversationReturn {
  const [phase,        setPhase]        = useState<ConversationPhase>('idle');
  const [turns,        setTurns]        = useState<ConversationTurn[]>([]);
  const [turnCount,    setTurnCount]    = useState(0);
  const [maxTurns,     setMaxTurns]     = useState(20);
  const [lastUserText, setLastUserText] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result,       setResult]       = useState<ConversationEndResult | null>(null);

  const { speak, stop: stopTTS } = useSpeechSynthesis();
  const isBusy   = useRef(false); // prevent double-tap
  const startMsRef = useRef<number>(0);
  // Held so stopListening() can actually stop the session it started.
  const recognizerRef = useRef<Recognizer | null>(null);

  const handleTranscript = useCallback(async (userText: string) => {
    if (!sessionId || !userText.trim()) {
      setPhase('idle');
      return;
    }

    setLastUserText(userText);
    setPhase('processing');

    try {
      const res = await conversationApi.turn(sessionId, userText.trim());

      // Add both turns to local state
      setTurns(prev => [
        ...prev,
        { role: 'user',      text: userText,    correction: null },
        { role: 'character', text: res.reply,   correction: res.correction?.hasError ? res.correction : null },
      ]);
      setTurnCount(res.turnCount);
      setMaxTurns(res.maxTurns);

      // Auto-end if limit reached
      if (res.turnCount >= res.maxTurns) {
        setPhase('speaking');
        await speak(res.reply, { lang: 'de-DE' });
        setPhase('result');
        return;
      }

      // Speak character reply, then return to idle
      setPhase('speaking');
      await speak(res.reply, { lang: 'de-DE' });
      setPhase('idle');
    } catch (err) {
      const msg = err instanceof ApiError
        ? (err.status === 429 ? 'Conversation turn limit reached.' : err.message)
        : 'Turn failed. Please try again.';
      setErrorMessage(msg);
      setPhase('error');

      if (err instanceof ApiError && err.status === 429) {
        // Auto-trigger end on limit
        setPhase('result');
      }
    }
  }, [sessionId, speak]);

  const startListening = useCallback(async () => {
    if (isBusy.current || !sessionId) return;
    if (phase !== 'idle' && phase !== 'error') return;

    isBusy.current = true;
    setErrorMessage(null);
    startMsRef.current = Date.now();

    const recognizer = createRecognizer({ lang: 'de-DE', maxAlternatives: 1 });
    if (!recognizer) {
      setErrorMessage(
        'Speech recognition is not available in this browser. Chrome, Edge or Safari support voice conversations.',
      );
      setPhase('idle');
      isBusy.current = false;
      return;
    }

    recognizer.onResult = (alternatives) => {
      const text = alternatives[0]?.transcript.trim() ?? '';
      isBusy.current = false;
      if (text) void handleTranscript(text);
    };

    recognizer.onError = (kind) => {
      setErrorMessage(
        kind === 'blocked'
          ? 'Microphone access is blocked. Allow it in your browser’s site settings to speak.'
          : kind === 'no-mic'
            ? 'No microphone was found. Connect one and try again.'
            : 'Could not understand that. Please try again.',
      );
      setPhase('idle');
      isBusy.current = false;
    };

    // Fires on every session end, including a clean stop after a result. The
    // isBusy guard means only an end *without* a transcript resets the phase.
    recognizer.onEnd = () => {
      if (isBusy.current) {
        setPhase('idle');
        isBusy.current = false;
      }
    };

    recognizerRef.current = recognizer;

    try {
      setPhase('listening');
      recognizer.start();
    } catch {
      setErrorMessage('Could not start microphone. Please try again.');
      setPhase('idle');
      isBusy.current = false;
    }
  }, [phase, sessionId, handleTranscript]);

  const stopListening = useCallback(async () => {
    // stop() lets the engine deliver whatever it has already heard; abort()
    // would throw the turn away mid-sentence.
    recognizerRef.current?.stop();
    setPhase('idle');
    isBusy.current = false;
  }, []);

  const endConversation = useCallback(async () => {
    if (!sessionId) return;
    await stopTTS();
    setPhase('processing');
    try {
      const durationSeconds = startMsRef.current
        ? Math.floor((Date.now() - startMsRef.current) / 1000)
        : 0;
      const res = await conversationApi.end(sessionId, durationSeconds);
      setResult(res);
      setPhase('result');
    } catch {
      setResult({ xpAwarded: 0, sessionId: sessionId ?? '', mistakeCount: 0, vocabSavedToReview: 0 });
      setPhase('result');
    }
  }, [sessionId, stopTTS]);

  const resetError = useCallback(() => {
    setErrorMessage(null);
    setPhase('idle');
  }, []);

  return {
    phase,
    turns,
    turnCount,
    maxTurns,
    lastUserText,
    errorMessage,
    result,
    sessionId,
    startListening,
    stopListening,
    endConversation,
    resetError,
    sttSupported: isSpeechRecognitionSupported(),
  };
}

export type { CorrectionNote, ConversationTurnRow };
