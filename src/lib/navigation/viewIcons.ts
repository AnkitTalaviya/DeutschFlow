// Icons live apart from viewRegistry.ts on purpose.
//
// routes.ts imports the registry and is pulled in eagerly by App.tsx. If the
// icons sat in the registry, every lazily-loaded screen chunk would drag the
// lucide set along with it. Only the sidebar needs these.

import {
  BookOpen,
  CalendarDays,
  CreditCard,
  Gamepad2,
  GraduationCap,
  Layers,
  LibraryBig,
  Lightbulb,
  MessageCircle,
  Mic,
  Puzzle,
  Search,
  Sparkles,
  Star,
  Target,
  User,
  Wand2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { AppView } from '../../types';

/** Only rail views are ever rendered with an icon; the rest fall back. */
export const VIEW_ICON: Partial<Record<AppView, LucideIcon>> = {
  dashboard: CalendarDays,
  story: Wand2,
  'daily-tips': Lightbulb,
  games: Gamepad2,

  learn: GraduationCap,
  'learn-path': GraduationCap,
  srs: Layers,
  'grammar-browser': BookOpen,
  quizzes: Puzzle,
  dictionary: Search,
  starred: Star,
  phrasebook: LibraryBig,
  training: Target,
  'exam-plan': CalendarDays,
  tutor: Sparkles,

  sprechen: MessageCircle,
  quiz: Mic,

  profile: User,
  credits: CreditCard,
};
