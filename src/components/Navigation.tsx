/**
 * Bottom tab bar — Heute · Lernen · Sprechen · Du.
 *
 * Shown below 1024px only; from `lg` the Sidebar takes over and this hides, so
 * exactly one navigation surface is on screen at any width.
 *
 * Which tab owns which view comes from src/lib/navigation/viewRegistry.ts —
 * the same source the Sidebar reads. This file used to keep its own 25-entry
 * VIEW_TO_TAB map, which is how a phone and a laptop ended up disagreeing about
 * where Wiederholen lives.
 */
import { AppView } from '../types';
import { TabBar } from './ui/TabBar';
import { SECTION_ROOT, sectionOf } from '../lib/navigation/viewRegistry';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export function Navigation({ currentView, setView }: NavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[70] lg:hidden">
      <TabBar
        activeTab={sectionOf(currentView)}
        onTabChange={(tab) => setView(SECTION_ROOT[tab])}
      />
    </div>
  );
}
