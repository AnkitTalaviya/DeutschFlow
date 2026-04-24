import type { ReactNode } from 'react';

import { useAIProvider } from '../hooks/useAIProvider';
import { AI_FEATURE_DETAILS } from '../lib/ai/providers';
import { cn } from '../lib/utils';
import type { AIFeatureId } from '../lib/ai/types';
import { AIRestrictedNotice } from './AIRestrictedNotice';

interface AIProviderGateProps {
  feature: AIFeatureId;
  children?: ReactNode;
  mode?: 'replace' | 'overlay';
  className?: string;
  title?: string;
  description?: string;
}

export function AIProviderGate({
  feature,
  children,
  mode = 'replace',
  className,
  title,
  description,
}: AIProviderGateProps) {
  const { getFeatureAvailability, openSetup } = useAIProvider();
  const availability = getFeatureAvailability(feature);
  const copy = AI_FEATURE_DETAILS[feature];

  if (availability.enabled) {
    return children ? <>{children}</> : null;
  }

  const fallback = (
    <AIRestrictedNotice
      className={className}
      title={title ?? copy.title}
      description={description ?? copy.description}
      reason={availability.reason}
      ctaLabel={availability.ctaLabel}
      onCta={() => openSetup(availability.setupMode)}
    />
  );

  if (mode === 'overlay' && children) {
    return (
      <div className={cn('relative', className)}>
        <div className="pointer-events-none select-none opacity-35 blur-[1px]">{children}</div>
        <div className="absolute inset-0 flex items-center justify-center p-4">{fallback}</div>
      </div>
    );
  }

  return fallback;
}
