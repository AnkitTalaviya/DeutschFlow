import { registerPlugin } from '@capacitor/core';

export interface VocabWidgetPlugin {
  /** Push today's vocab to the widget (words JSON array). */
  setWords(options: { wordsJson: string }): Promise<void>;
  /** Fetch words starred directly from the widget to sync to Appwrite. */
  getStarredWords(): Promise<{ starredJson: string }>;
}

export const VocabWidget = registerPlugin<VocabWidgetPlugin>('VocabWidget', {
  web: {
    setWords: async () => { /* no-op outside Android */ },
    getStarredWords: async () => ({ starredJson: '[]' }),
  },
});
