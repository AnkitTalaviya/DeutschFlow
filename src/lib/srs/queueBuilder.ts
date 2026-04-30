import type { SRSItem } from '../../types';
import {
  collectGenderDrillCards,
  collectWeakCards,
  isCardAvailable,
  isCardDue,
  sortDeckForStudy,
} from './filters';

export type SessionMode = 'due' | 'new' | 'weak' | 'gender' | 'cram';

export interface SessionModeConfig {
  mode: SessionMode;
  label: string;
  description: string;
  limit: number;
}

export const SESSION_MODES: SessionModeConfig[] = [
  {
    mode: 'due',
    label: 'Due cards',
    description: 'Cards scheduled for review today',
    limit: 30,
  },
  {
    mode: 'new',
    label: 'New cards',
    description: 'Learn words you haven\'t studied yet',
    limit: 20,
  },
  {
    mode: 'weak',
    label: 'Weak words',
    description: 'Cards you struggle with most',
    limit: 20,
  },
  {
    mode: 'gender',
    label: 'Gender drill',
    description: 'Practice der / die / das for nouns',
    limit: 20,
  },
  {
    mode: 'cram',
    label: 'Cram all',
    description: 'Review everything regardless of schedule',
    limit: 50,
  },
];

export function buildSessionQueue(items: SRSItem[], mode: SessionMode, now = new Date()): SRSItem[] {
  switch (mode) {
    case 'due':
      return sortDeckForStudy(
        items.filter((item) => isCardAvailable(item, now) && isCardDue(item, now)),
      ).slice(0, 30);

    case 'new':
      return items
        .filter((item) => isCardAvailable(item, now) && item.status === 'new')
        .slice(0, 20);

    case 'weak':
      return collectWeakCards(items, 20);

    case 'gender':
      return collectGenderDrillCards(items, 20);

    case 'cram':
      return sortDeckForStudy(items.filter((item) => isCardAvailable(item, now))).slice(0, 50);
  }
}

export function getSessionModeLabel(mode: SessionMode): string {
  return SESSION_MODES.find((m) => m.mode === mode)?.label ?? mode;
}

export function countByMode(items: SRSItem[], now = new Date()): Record<SessionMode, number> {
  return {
    due: items.filter((item) => isCardAvailable(item, now) && isCardDue(item, now)).length,
    new: items.filter((item) => isCardAvailable(item, now) && item.status === 'new').length,
    weak: collectWeakCards(items).length,
    gender: collectGenderDrillCards(items).length,
    cram: items.filter((item) => isCardAvailable(item, now)).length,
  };
}
