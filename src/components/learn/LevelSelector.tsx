import { CEFR_LEVELS } from '../../data/cefrLevels';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import type { CEFRLevel } from '../../types';

interface LevelSelectorProps {
  selectedLevel: CEFRLevel;
  onSelect: (level: CEFRLevel) => void;
}

export function LevelSelector({ selectedLevel, onSelect }: LevelSelectorProps) {
  return (
    <div
      style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}
      role="tablist"
      aria-label="CEFR levels"
    >
      {CEFR_LEVELS.map((level) => {
        const active = selectedLevel === level;
        return (
          <button
            key={level}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(level)}
            style={{
              minWidth: 52, flexShrink: 0,
              borderRadius: radius.xl, padding: '7px 14px',
              fontFamily: fonts.mono, fontSize: 12, fontWeight: 600,
              background: active ? colors.brand.coral : colors.surface.s3,
              color: active ? 'white' : colors.text.secondary,
              border: `1px solid ${active ? 'transparent' : colors.line.soft}`,
              cursor: 'pointer',
              transition: 'background 200ms ease, color 200ms ease',
            }}
          >
            {level}
          </button>
        );
      })}
    </div>
  );
}
