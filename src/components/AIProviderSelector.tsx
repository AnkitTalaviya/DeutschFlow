import { Bot, CheckCircle2, KeyRound, ShieldOff } from 'lucide-react';

import { AI_PROVIDERS } from '../lib/ai/providers';
import { cn } from '../lib/utils';
import type { AIProviderId } from '../lib/ai/types';

interface AIProviderSelectorProps {
  selectedProviderId: AIProviderId;
  onSelect: (providerId: AIProviderId) => void;
}

export function AIProviderSelector({ selectedProviderId, onSelect }: AIProviderSelectorProps) {
  return (
    <section className="space-y-4">
      <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
        Choose your AI provider
      </h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {Object.values(AI_PROVIDERS).map((provider) => {
          const isSelected = provider.id === selectedProviderId;

          return (
            <button
              key={provider.id}
              type="button"
              onClick={() => onSelect(provider.id)}
              className={cn(
                'rounded-3xl border p-4 text-left transition-all',
                isSelected
                  ? 'border-indigo-500 bg-indigo-50 shadow-sm dark:border-indigo-400 dark:bg-indigo-900/20'
                  : 'border-slate-100 bg-white hover:border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600',
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                  <Bot size={18} />
                </div>
                <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-300">
                  Available now
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="space-y-1">
                  <p className="text-sm font-black text-slate-900 dark:text-white">{provider.name}</p>
                  <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                    {provider.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    <KeyRound size={12} />
                    <span>API key</span>
                    <CheckCircle2 size={12} className="text-emerald-500" />
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    <ShieldOff size={12} />
                    <span>Provider sign-in unavailable</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
