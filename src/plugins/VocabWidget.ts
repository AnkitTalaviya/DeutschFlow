import { registerPlugin } from '@capacitor/core';

export interface VocabWidgetPlugin {
  setWords(options: { wordsJson: string }): Promise<void>;
}

// On web/iOS this is a no-op stub; the real implementation lives in
// android/app/src/main/java/com/deutschflow/ai/VocabWidgetPlugin.java
export const VocabWidget = registerPlugin<VocabWidgetPlugin>('VocabWidget', {
  web: {
    setWords: async () => { /* no-op outside Android */ },
  },
});
