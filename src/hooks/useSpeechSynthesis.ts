import { useCallback, useMemo, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { QueueStrategy, TextToSpeech } from '@capacitor-community/text-to-speech';
import { getStoredAudioRate } from '../lib/preferences';

export function useSpeechSynthesis() {
  const [error, setError] = useState<string | null>(null);

  const nativeSpeechSupported = Capacitor.isNativePlatform();
  const browserSpeechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';
  const supported = nativeSpeechSupported || browserSpeechSupported;

  const mobileTip = useMemo(() => {
    if (typeof navigator === 'undefined') {
      return '';
    }

    const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    if (nativeSpeechSupported && Capacitor.getPlatform() === 'android') {
      return 'If audio does not play, enable or install a German text-to-speech voice in Android settings.';
    }

    return isMobile
      ? 'If audio is quiet on mobile, raise your media volume and turn off silent or vibrate mode.'
      : '';
  }, [nativeSpeechSupported]);

  const speak = useCallback(
    async (text: string, options?: { lang?: string; rate?: number; pitch?: number; volume?: number }) => {
      const value = text.trim();
      if (!value) {
        return false;
      }

      const lang = options?.lang ?? 'de-DE';
      const rate = options?.rate ?? getStoredAudioRate();
      const pitch = options?.pitch ?? 1;
      const volume = options?.volume ?? 1;
      setError(null);

      if (nativeSpeechSupported) {
        try {
          await TextToSpeech.stop().catch(() => undefined);
          await TextToSpeech.speak({
            text: value,
            lang,
            rate,
            pitch,
            volume,
            category: 'playback',
            queueStrategy: QueueStrategy.Flush,
          });
          return true;
        } catch (nativeSpeechError) {
          console.error('Native speech synthesis failed:', nativeSpeechError);

          if (!browserSpeechSupported) {
            setError('Speech playback could not start. Please enable or install a German text-to-speech voice in Android settings.');
            return false;
          }
        }
      }

      if (!browserSpeechSupported) {
        setError('Speech playback is not available on this device.');
        return false;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(value);
        utterance.lang = lang;
        utterance.rate = rate;
        utterance.pitch = pitch;
        utterance.volume = volume;
        utterance.onend = () => setError(null);
        utterance.onerror = () => setError('Speech playback could not start right now.');
        window.speechSynthesis.speak(utterance);
        return true;
      } catch (speechError) {
        console.error('Speech synthesis failed:', speechError);
        setError('Speech playback could not start right now.');
        return false;
      }
    },
    [browserSpeechSupported, nativeSpeechSupported],
  );

  const stop = useCallback(async () => {
    if (nativeSpeechSupported) {
      await TextToSpeech.stop().catch(() => undefined);
    }

    if (browserSpeechSupported) {
      window.speechSynthesis.cancel();
    }
  }, [browserSpeechSupported, nativeSpeechSupported]);

  return {
    supported,
    error,
    mobileTip,
    speak,
    stop,
  };
}
