import { Database, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

interface FlashcardSourceSelectorProps {
  source: 'static' | 'ai';
  onSourceChange: (source: 'static' | 'ai') => void;
  aiConnected: boolean;
  onOpenSetup: () => void;
}

export function FlashcardSourceSelector({ source, onSourceChange, aiConnected, onOpenSetup }: FlashcardSourceSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button
        onClick={() => onSourceChange('static')}
        className={cn(
          'flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all',
          source === 'static'
            ? 'border-[#C9A24E] bg-[rgba(201,162,78,0.08)] dark:border-[#C9A24E] dark:bg-[rgba(201,162,78,0.12)]'
            : 'border-[rgba(14,37,71,0.10)] bg-white hover:border-[rgba(14,37,71,0.20)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]',
        )}
      >
        <div className={cn(
          'flex h-9 w-9 items-center justify-center rounded-full border',
          source === 'static'
            ? 'border-[rgba(201,162,78,0.30)] text-[#C9A24E]'
            : 'border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]',
        )}>
          <Database size={16} />
        </div>
        <div>
          <h4 className={cn(
            'text-sm font-bold',
            source === 'static' ? 'text-[#0E2547] dark:text-[#FAF6EC]' : 'text-[#0E2547] dark:text-[#FAF6EC]',
          )}>
            Pre-generated Deck
          </h4>
          <p className="mt-1 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            Free, instant, and offline-friendly static vocabulary.
          </p>
        </div>
      </button>

      <button
        onClick={() => {
          if (!aiConnected) {
            onOpenSetup();
            return;
          }
          onSourceChange('ai');
        }}
        className={cn(
          'relative flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all overflow-hidden',
          source === 'ai'
            ? 'border-[#C9A24E] bg-[rgba(201,162,78,0.08)] dark:border-[#C9A24E] dark:bg-[rgba(201,162,78,0.12)]'
            : 'border-[rgba(14,37,71,0.10)] bg-white hover:border-[rgba(14,37,71,0.20)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]',
        )}
      >
        {!aiConnected && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#FAF6EC]/60 p-4 text-center backdrop-blur-[1px] dark:bg-[#16315A]/60">
            <p className="text-xs font-bold text-[#0E2547] dark:text-[#FAF6EC] mb-1">AI Locked</p>
            <p className="text-[10px] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Click to add Gemini key</p>
          </div>
        )}
        <div className={cn(
          'flex h-9 w-9 items-center justify-center rounded-full border',
          source === 'ai'
            ? 'border-[rgba(201,162,78,0.30)] text-[#C9A24E]'
            : 'border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]',
        )}>
          <Sparkles size={16} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
            Generate with AI
          </h4>
          <p className="mt-1 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            Fresh, custom AI-generated flashcards using your API key.
          </p>
        </div>
      </button>
    </div>
  );
}
