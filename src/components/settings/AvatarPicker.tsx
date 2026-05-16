import { useMemo, useState } from 'react';
import { Check, Palette, Shuffle, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { cn } from '../../lib/utils';

type AvatarSectionId = 'male' | 'female' | 'neutral' | 'fun';
type PickerMode = 'presets' | 'studio';
type StudioPresentation = 'masculine' | 'feminine' | 'neutral';
type AvatarParamValue = string | number | boolean | string[];

interface AvatarSection {
  id: AvatarSectionId;
  label: string;
  options: string[];
}

interface AvatarPreset {
  style: string;
  seed: string;
  params?: Record<string, AvatarParamValue>;
}

interface AvatarSectionConfig {
  id: AvatarSectionId;
  label: string;
  presets: AvatarPreset[];
}

interface SelectOption {
  value: string;
  label: string;
}

interface ColorOption {
  value: string;
  label: string;
}

interface AvatarStudioConfig {
  seed: string;
  presentation: StudioPresentation;
  top: string;
  hairColor: string;
  skinColor: string;
  clothing: string;
  clothesColor: string;
  eyes: string;
  mouth: string;
  facialHair: string;
  accessories: string;
  backgroundColor: string;
}

const DICEBEAR_VERSION = '9.x';

const AVATAAARS_MALE_BASE = {
  accessoriesProbability: 0,
  facialHairProbability: 100,
  clothing: ['blazerAndShirt', 'collarAndSweater', 'hoodie', 'shirtCrewNeck'],
};

const AVATAAARS_FEMALE_BASE = {
  accessoriesProbability: 0,
  facialHairProbability: 0,
  clothing: ['overall', 'shirtScoopNeck', 'shirtVNeck', 'blazerAndSweater'],
};

const ADVENTURER_MALE_BASE = {
  earringsProbability: 0,
  features: 'mustache',
  featuresProbability: 100,
  glassesProbability: 0,
};

const ADVENTURER_FEMALE_BASE = {
  earringsProbability: 80,
  features: ['blush', 'freckles'],
  featuresProbability: 50,
  glassesProbability: 0,
};

const AVATAR_SECTIONS: AvatarSectionConfig[] = [
  {
    id: 'male',
    label: 'Male',
    presets: [
      { style: 'avataaars', seed: 'm-avataaars-01', params: { ...AVATAAARS_MALE_BASE, top: 'shortFlat', facialHair: 'beardLight' } },
      { style: 'avataaars', seed: 'm-avataaars-02', params: { ...AVATAAARS_MALE_BASE, top: 'shortRound', facialHair: 'beardMedium' } },
      { style: 'avataaars', seed: 'm-avataaars-03', params: { ...AVATAAARS_MALE_BASE, top: 'shortWaved', facialHair: 'moustacheMagnum' } },
      { style: 'avataaars', seed: 'm-avataaars-04', params: { ...AVATAAARS_MALE_BASE, top: 'theCaesar', facialHair: 'beardLight' } },
      { style: 'avataaars', seed: 'm-avataaars-05', params: { ...AVATAAARS_MALE_BASE, top: 'theCaesarAndSidePart', facialHair: 'moustacheFancy' } },
      { style: 'avataaars', seed: 'm-avataaars-06', params: { ...AVATAAARS_MALE_BASE, top: 'sides', facialHair: 'beardMajestic' } },
      { style: 'adventurer', seed: 'm-adventurer-01', params: { ...ADVENTURER_MALE_BASE, hair: 'short01' } },
      { style: 'adventurer', seed: 'm-adventurer-02', params: { ...ADVENTURER_MALE_BASE, hair: 'short04' } },
      { style: 'adventurer', seed: 'm-adventurer-03', params: { ...ADVENTURER_MALE_BASE, hair: 'short07' } },
      { style: 'adventurer', seed: 'm-adventurer-04', params: { ...ADVENTURER_MALE_BASE, hair: 'short10' } },
      { style: 'adventurer', seed: 'm-adventurer-05', params: { ...ADVENTURER_MALE_BASE, hair: 'short14' } },
      { style: 'adventurer', seed: 'm-adventurer-06', params: { ...ADVENTURER_MALE_BASE, hair: 'short18' } },
    ],
  },
  {
    id: 'female',
    label: 'Female',
    presets: [
      { style: 'avataaars', seed: 'f-avataaars-01', params: { ...AVATAAARS_FEMALE_BASE, top: 'bigHair' } },
      { style: 'avataaars', seed: 'f-avataaars-02', params: { ...AVATAAARS_FEMALE_BASE, top: 'bob' } },
      { style: 'avataaars', seed: 'f-avataaars-03', params: { ...AVATAAARS_FEMALE_BASE, top: 'bun' } },
      { style: 'avataaars', seed: 'f-avataaars-04', params: { ...AVATAAARS_FEMALE_BASE, top: 'curvy' } },
      { style: 'avataaars', seed: 'f-avataaars-05', params: { ...AVATAAARS_FEMALE_BASE, top: 'straight01' } },
      { style: 'avataaars', seed: 'f-avataaars-06', params: { ...AVATAAARS_FEMALE_BASE, top: 'straightAndStrand' } },
      { style: 'adventurer', seed: 'f-adventurer-01', params: { ...ADVENTURER_FEMALE_BASE, hair: 'long01' } },
      { style: 'adventurer', seed: 'f-adventurer-02', params: { ...ADVENTURER_FEMALE_BASE, hair: 'long04' } },
      { style: 'adventurer', seed: 'f-adventurer-03', params: { ...ADVENTURER_FEMALE_BASE, hair: 'long08' } },
      { style: 'adventurer', seed: 'f-adventurer-04', params: { ...ADVENTURER_FEMALE_BASE, hair: 'long12' } },
      { style: 'adventurer', seed: 'f-adventurer-05', params: { ...ADVENTURER_FEMALE_BASE, hair: 'long18' } },
      { style: 'adventurer', seed: 'f-adventurer-06', params: { ...ADVENTURER_FEMALE_BASE, hair: 'long24' } },
    ],
  },
  {
    id: 'neutral',
    label: 'Neutral',
    presets: [
      { style: 'lorelei-neutral', seed: 'n-lorelei-01' },
      { style: 'lorelei-neutral', seed: 'n-lorelei-02' },
      { style: 'adventurer-neutral', seed: 'n-adventurer-01' },
      { style: 'adventurer-neutral', seed: 'n-adventurer-02' },
      { style: 'avataaars-neutral', seed: 'n-avataaars-01' },
      { style: 'avataaars-neutral', seed: 'n-avataaars-02' },
      { style: 'croodles-neutral', seed: 'n-croodles-01' },
      { style: 'croodles-neutral', seed: 'n-croodles-02' },
      { style: 'pixel-art-neutral', seed: 'n-pixel-01' },
      { style: 'pixel-art-neutral', seed: 'n-pixel-02' },
      { style: 'notionists-neutral', seed: 'n-notionists-01' },
      { style: 'notionists-neutral', seed: 'n-notionists-02' },
    ],
  },
  {
    id: 'fun',
    label: 'Fun',
    presets: [
      { style: 'bottts', seed: 'fun-bottts-01' },
      { style: 'bottts-neutral', seed: 'fun-bottts-02' },
      { style: 'fun-emoji', seed: 'fun-emoji-01' },
      { style: 'fun-emoji', seed: 'fun-emoji-02' },
      { style: 'pixel-art', seed: 'fun-pixel-01' },
      { style: 'pixel-art', seed: 'fun-pixel-02' },
      { style: 'croodles', seed: 'fun-croodles-01' },
      { style: 'croodles', seed: 'fun-croodles-02' },
      { style: 'big-smile', seed: 'fun-big-smile-01' },
      { style: 'big-smile', seed: 'fun-big-smile-02' },
      { style: 'thumbs', seed: 'fun-thumbs-01' },
      { style: 'thumbs', seed: 'fun-thumbs-02' },
    ],
  },
];

const PRESENTATION_OPTIONS: Array<{ id: StudioPresentation; label: string }> = [
  { id: 'masculine', label: 'Masculine' },
  { id: 'feminine', label: 'Feminine' },
  { id: 'neutral', label: 'Neutral' },
];

const TOP_OPTIONS_BY_PRESENTATION: Record<StudioPresentation, SelectOption[]> = {
  masculine: [
    { value: 'shortFlat', label: 'Short flat' },
    { value: 'shortRound', label: 'Short round' },
    { value: 'shortWaved', label: 'Short waves' },
    { value: 'shortCurly', label: 'Short curls' },
    { value: 'sides', label: 'Sides' },
    { value: 'theCaesar', label: 'Caesar' },
    { value: 'theCaesarAndSidePart', label: 'Caesar side part' },
    { value: 'shavedSides', label: 'Shaved sides' },
  ],
  feminine: [
    { value: 'bigHair', label: 'Big hair' },
    { value: 'bob', label: 'Bob' },
    { value: 'bun', label: 'Bun' },
    { value: 'curvy', label: 'Curvy' },
    { value: 'longButNotTooLong', label: 'Long' },
    { value: 'straight01', label: 'Straight 1' },
    { value: 'straight02', label: 'Straight 2' },
    { value: 'straightAndStrand', label: 'Straight strand' },
  ],
  neutral: [
    { value: 'curly', label: 'Curly' },
    { value: 'dreads', label: 'Dreads' },
    { value: 'fro', label: 'Fro' },
    { value: 'froBand', label: 'Fro band' },
    { value: 'shaggy', label: 'Shaggy' },
    { value: 'shaggyMullet', label: 'Shaggy mullet' },
    { value: 'winterHat1', label: 'Beanie 1' },
    { value: 'winterHat02', label: 'Beanie 2' },
  ],
};

const ALL_TOP_OPTIONS = Object.values(TOP_OPTIONS_BY_PRESENTATION).flat();

const HAIR_COLORS: ColorOption[] = [
  { value: '2c1b18', label: 'Black' },
  { value: '4a312c', label: 'Brown' },
  { value: '724133', label: 'Auburn' },
  { value: 'a55728', label: 'Copper' },
  { value: 'b58143', label: 'Blonde' },
  { value: 'e8e1e1', label: 'Silver' },
  { value: 'f59797', label: 'Pink' },
];

const SKIN_COLORS: ColorOption[] = [
  { value: '614335', label: 'Deep' },
  { value: 'ae5d29', label: 'Warm deep' },
  { value: 'd08b5b', label: 'Tan' },
  { value: 'edb98a', label: 'Medium' },
  { value: 'f8d25c', label: 'Golden' },
  { value: 'fd9841', label: 'Warm' },
  { value: 'ffdbb4', label: 'Light' },
];

const CLOTHES_COLORS: ColorOption[] = [
  { value: '262e33', label: 'Charcoal' },
  { value: '25557c', label: 'Navy' },
  { value: '5199e4', label: 'Blue' },
  { value: '65c9ff', label: 'Sky' },
  { value: 'a7ffc4', label: 'Mint' },
  { value: 'ff5c5c', label: 'Coral' },
  { value: 'ff488e', label: 'Rose' },
  { value: 'ffffb1', label: 'Yellow' },
];

const BACKGROUND_COLORS: ColorOption[] = [
  { value: 'b6e3f4', label: 'Blue' },
  { value: 'c0aede', label: 'Lavender' },
  { value: 'd1d4f9', label: 'Indigo' },
  { value: 'ffd5dc', label: 'Pink' },
  { value: 'ffdfbf', label: 'Peach' },
  { value: 'd1fae5', label: 'Green' },
];

const CLOTHING_OPTIONS: SelectOption[] = [
  { value: 'blazerAndShirt', label: 'Blazer shirt' },
  { value: 'blazerAndSweater', label: 'Blazer sweater' },
  { value: 'collarAndSweater', label: 'Collar sweater' },
  { value: 'graphicShirt', label: 'Graphic shirt' },
  { value: 'hoodie', label: 'Hoodie' },
  { value: 'overall', label: 'Overall' },
  { value: 'shirtCrewNeck', label: 'Crew neck' },
  { value: 'shirtScoopNeck', label: 'Scoop neck' },
  { value: 'shirtVNeck', label: 'V neck' },
];

const EYE_OPTIONS: SelectOption[] = [
  { value: 'default', label: 'Default' },
  { value: 'happy', label: 'Happy' },
  { value: 'side', label: 'Side' },
  { value: 'squint', label: 'Squint' },
  { value: 'surprised', label: 'Surprised' },
  { value: 'wink', label: 'Wink' },
];

const MOUTH_OPTIONS: SelectOption[] = [
  { value: 'default', label: 'Default' },
  { value: 'smile', label: 'Smile' },
  { value: 'twinkle', label: 'Twinkle' },
  { value: 'serious', label: 'Serious' },
  { value: 'grimace', label: 'Grimace' },
  { value: 'tongue', label: 'Playful' },
];

const FACIAL_HAIR_OPTIONS: SelectOption[] = [
  { value: 'none', label: 'None' },
  { value: 'beardLight', label: 'Light beard' },
  { value: 'beardMedium', label: 'Medium beard' },
  { value: 'beardMajestic', label: 'Full beard' },
  { value: 'moustacheFancy', label: 'Moustache' },
  { value: 'moustacheMagnum', label: 'Magnum moustache' },
];

const ACCESSORY_OPTIONS: SelectOption[] = [
  { value: 'none', label: 'None' },
  { value: 'round', label: 'Round glasses' },
  { value: 'prescription01', label: 'Glasses 1' },
  { value: 'prescription02', label: 'Glasses 2' },
  { value: 'wayfarers', label: 'Wayfarers' },
  { value: 'sunglasses', label: 'Sunglasses' },
];

function buildAvatarUrl(style: string, seed: string, params: Record<string, AvatarParamValue> = {}) {
  const searchParams = new URLSearchParams({ seed });

  Object.entries(params).forEach(([key, value]) => {
    searchParams.set(key, Array.isArray(value) ? value.join(',') : String(value));
  });

  return `https://api.dicebear.com/${DICEBEAR_VERSION}/${style}/svg?${searchParams.toString()}`;
}

function buildAvatarSections(uid: string): AvatarSection[] {
  return AVATAR_SECTIONS.map((section) => ({
    id: section.id,
    label: section.label,
    options: section.presets.map((preset) => buildAvatarUrl(preset.style, `${uid}_${preset.seed}`, preset.params)),
  }));
}

export function buildAvatarOptions(uid: string): string[] {
  return buildAvatarSections(uid).flatMap((section) => section.options);
}

function defaultStudioConfig(uid: string): AvatarStudioConfig {
  return {
    seed: `${uid}_studio`,
    presentation: 'neutral',
    top: 'curly',
    hairColor: '2c1b18',
    skinColor: 'edb98a',
    clothing: 'hoodie',
    clothesColor: '5199e4',
    eyes: 'default',
    mouth: 'smile',
    facialHair: 'none',
    accessories: 'none',
    backgroundColor: 'b6e3f4',
  };
}

function isKnownValue(value: string | null, options: SelectOption[]) {
  return Boolean(value && options.some((option) => option.value === value));
}

function isKnownColor(value: string | null, options: ColorOption[]) {
  return Boolean(value && options.some((option) => option.value === value));
}

function inferPresentation(top: string | null, facialHair: string): StudioPresentation {
  if (isKnownValue(top, TOP_OPTIONS_BY_PRESENTATION.feminine)) return 'feminine';
  if (isKnownValue(top, TOP_OPTIONS_BY_PRESENTATION.masculine)) return 'masculine';
  if (facialHair !== 'none') return 'masculine';
  return 'neutral';
}

function parseStudioConfigFromUrl(uid: string, photoURL: string): AvatarStudioConfig {
  const fallback = defaultStudioConfig(uid);

  try {
    const url = new URL(photoURL);
    if (!url.hostname.includes('dicebear.com') || !url.pathname.includes('/avataaars/')) {
      return fallback;
    }

    const top = url.searchParams.get('top');
    const facialHair =
      url.searchParams.get('facialHairProbability') === '0'
        ? 'none'
        : url.searchParams.get('facialHair') || fallback.facialHair;
    const accessories =
      url.searchParams.get('accessoriesProbability') === '0'
        ? 'none'
        : url.searchParams.get('accessories') || fallback.accessories;

    return {
      seed: url.searchParams.get('seed') || fallback.seed,
      presentation: inferPresentation(top, facialHair),
      top: isKnownValue(top, ALL_TOP_OPTIONS) ? top as string : fallback.top,
      hairColor: isKnownColor(url.searchParams.get('hairColor'), HAIR_COLORS) ? url.searchParams.get('hairColor') as string : fallback.hairColor,
      skinColor: isKnownColor(url.searchParams.get('skinColor'), SKIN_COLORS) ? url.searchParams.get('skinColor') as string : fallback.skinColor,
      clothing: isKnownValue(url.searchParams.get('clothing'), CLOTHING_OPTIONS) ? url.searchParams.get('clothing') as string : fallback.clothing,
      clothesColor: isKnownColor(url.searchParams.get('clothesColor'), CLOTHES_COLORS) ? url.searchParams.get('clothesColor') as string : fallback.clothesColor,
      eyes: isKnownValue(url.searchParams.get('eyes'), EYE_OPTIONS) ? url.searchParams.get('eyes') as string : fallback.eyes,
      mouth: isKnownValue(url.searchParams.get('mouth'), MOUTH_OPTIONS) ? url.searchParams.get('mouth') as string : fallback.mouth,
      facialHair: isKnownValue(facialHair, FACIAL_HAIR_OPTIONS) ? facialHair : fallback.facialHair,
      accessories: isKnownValue(accessories, ACCESSORY_OPTIONS) ? accessories : fallback.accessories,
      backgroundColor: isKnownColor(url.searchParams.get('backgroundColor'), BACKGROUND_COLORS)
        ? url.searchParams.get('backgroundColor') as string
        : fallback.backgroundColor,
    };
  } catch {
    return fallback;
  }
}

function buildStudioUrl(config: AvatarStudioConfig, extraParams: Record<string, AvatarParamValue> = {}) {
  return buildAvatarUrl('avataaars', config.seed, {
    backgroundColor: config.backgroundColor,
    top: config.top,
    hairColor: config.hairColor,
    skinColor: config.skinColor,
    clothing: config.clothing,
    clothesColor: config.clothesColor,
    eyes: config.eyes,
    mouth: config.mouth,
    facialHair: config.facialHair === 'none' ? 'beardLight' : config.facialHair,
    facialHairProbability: config.facialHair === 'none' ? 0 : 100,
    accessories: config.accessories === 'none' ? 'round' : config.accessories,
    accessoriesProbability: config.accessories === 'none' ? 0 : 100,
    ...extraParams,
  });
}

function VisualOptionPicker({
  label,
  value,
  options,
  getPreviewUrl,
  onChange,
}: {
  label: string;
  value: string;
  options: SelectOption[];
  getPreviewUrl: (value: string) => string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">{label}</p>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-label={option.label}
            aria-pressed={value === option.value}
            title={option.label}
            className={cn(
              'relative aspect-square overflow-hidden rounded-xl border-2 bg-[#FAF6EC] transition-all hover:-translate-y-0.5 dark:bg-[rgba(250,246,236,0.04)]',
              value === option.value
                ? 'border-[#C9A24E] shadow-lg shadow-[#C9A24E]/20'
                : 'border-[rgba(14,37,71,0.10)] hover:border-[rgba(14,37,71,0.30)] dark:border-[rgba(250,246,236,0.10)] dark:hover:border-[rgba(250,246,236,0.30)]',
            )}
          >
            <img
              src={getPreviewUrl(option.value)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="sr-only">{option.label}</span>
            {value === option.value && (
              <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A24E] text-[#0E2547] shadow-sm">
                <Check size={12} />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ColorPicker({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: ColorOption[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-label={option.label}
            className={cn(
              'h-8 w-8 rounded-xl border-2 shadow-sm transition-transform hover:scale-105',
              value === option.value
                ? 'border-[#C9A24E] ring-2 ring-[#C9A24E]/30'
                : 'border-white dark:border-[rgba(250,246,236,0.15)]',
            )}
            style={{ backgroundColor: `#${option.value}` }}
          />
        ))}
      </div>
    </div>
  );
}

interface Props {
  uid: string;
  currentPhotoURL: string;
  onSelect: (url: string) => Promise<void>;
  onClose: () => void;
}

export function AvatarPicker({ uid, currentPhotoURL, onSelect, onClose }: Props) {
  useBodyScrollLock(true);

  const avatarSections = useMemo(() => buildAvatarSections(uid), [uid]);
  const defaultSection = avatarSections.find((section) => section.options.includes(currentPhotoURL))?.id ?? avatarSections[0].id;
  const [mode, setMode] = useState<PickerMode>('presets');
  const [activeSection, setActiveSection] = useState<AvatarSectionId>(defaultSection);
  const [selected, setSelected] = useState(currentPhotoURL);
  const [studioConfig, setStudioConfig] = useState(() => parseStudioConfigFromUrl(uid, currentPhotoURL));
  const [saving, setSaving] = useState(false);

  const activeAvatars = avatarSections.find((section) => section.id === activeSection)?.options ?? avatarSections[0].options;
  const topOptions = TOP_OPTIONS_BY_PRESENTATION[studioConfig.presentation];
  const studioUrl = buildStudioUrl(studioConfig);
  const urlToSave = mode === 'studio' ? studioUrl : selected;
  const optionPreviewUrl = (fields: Partial<AvatarStudioConfig>, focus: 'face' | 'body' = 'face') =>
    buildStudioUrl(
      { ...studioConfig, ...fields },
      focus === 'body'
        ? { size: 96, scale: 92, translateY: -4 }
        : { size: 96, scale: 126, translateY: 10 },
    );

  const updateStudio = (fields: Partial<AvatarStudioConfig>) => {
    setStudioConfig((current) => ({ ...current, ...fields }));
  };

  const setPresentation = (presentation: StudioPresentation) => {
    const nextTop = TOP_OPTIONS_BY_PRESENTATION[presentation][0].value;
    setStudioConfig((current) => ({
      ...current,
      presentation,
      top: nextTop,
      facialHair: presentation === 'masculine' ? 'beardLight' : 'none',
      accessories: presentation === 'feminine' ? 'round' : current.accessories,
    }));
  };

  const openStudio = () => {
    setStudioConfig(parseStudioConfigFromUrl(uid, selected || currentPhotoURL));
    setMode('studio');
  };

  const shuffleStudio = () => {
    setStudioConfig((current) => ({
      ...current,
      seed: `${uid}_studio_${Date.now()}`,
    }));
  };

  const handleConfirm = async () => {
    if (!urlToSave || urlToSave === currentPhotoURL) { onClose(); return; }
    setSaving(true);
    await onSelect(urlToSave);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[55] flex items-end justify-center overscroll-none bg-black/50 px-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-[calc(3.25rem+env(safe-area-inset-top))] backdrop-blur-sm sm:items-center sm:p-4"
        onClick={(e) => { if (e.target === e.currentTarget && !saving) onClose(); }}
        onTouchMove={(e) => { if (e.target === e.currentTarget) e.preventDefault(); }}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ duration: 0.18 }}
          className="flex h-[min(72dvh,42rem)] w-full max-w-3xl flex-col gap-3 overflow-hidden rounded-3xl border border-[rgba(14,37,71,0.10)] bg-white p-4 shadow-2xl dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] sm:h-[min(88dvh,760px)] sm:p-5"
        >
          <div className="flex shrink-0 items-center justify-between gap-3">
            <h2 className="font-serif text-base font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Choose avatar</h2>
            {!saving && (
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
                aria-label="Close avatar picker"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-1 rounded-xl bg-[rgba(14,37,71,0.05)] p-1 dark:bg-[rgba(250,246,236,0.05)]">
            <button
              type="button"
              onClick={() => setMode('presets')}
              disabled={saving}
              className={cn(
                'flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-[10px] font-bold uppercase tracking-widest transition-colors disabled:opacity-60',
                mode === 'presets'
                  ? 'bg-white text-[#0E2547] shadow-sm dark:bg-[#0E2547] dark:text-[#C9A24E]'
                  : 'text-[rgba(14,37,71,0.55)] hover:bg-white/70 dark:text-[rgba(250,246,236,0.55)] dark:hover:bg-[rgba(250,246,236,0.08)]',
              )}
            >
              <Palette size={14} />
              Presets
            </button>
            <button
              type="button"
              onClick={openStudio}
              disabled={saving}
              className={cn(
                'flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-[10px] font-bold uppercase tracking-widest transition-colors disabled:opacity-60',
                mode === 'studio'
                  ? 'bg-white text-[#0E2547] shadow-sm dark:bg-[#0E2547] dark:text-[#C9A24E]'
                  : 'text-[rgba(14,37,71,0.55)] hover:bg-white/70 dark:text-[rgba(250,246,236,0.55)] dark:hover:bg-[rgba(250,246,236,0.08)]',
              )}
            >
              <SlidersHorizontal size={14} />
              Studio
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden">
            {mode === 'presets' ? (
              <div className="flex h-full min-h-0 flex-col gap-3">
                <div className="grid shrink-0 grid-cols-4 gap-1 rounded-xl bg-[rgba(14,37,71,0.05)] p-1 dark:bg-[rgba(250,246,236,0.05)]">
                  {avatarSections.map((section) => (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => setActiveSection(section.id)}
                      disabled={saving}
                      className={cn(
                        'min-h-10 rounded-xl px-2 text-[10px] font-bold uppercase tracking-widest transition-colors disabled:opacity-60',
                        activeSection === section.id
                          ? 'bg-white text-[#0E2547] shadow-sm dark:bg-[#0E2547] dark:text-[#C9A24E]'
                          : 'text-[rgba(14,37,71,0.55)] hover:bg-white/70 dark:text-[rgba(250,246,236,0.55)] dark:hover:bg-[rgba(250,246,236,0.08)]',
                      )}
                    >
                      {section.label}
                    </button>
                  ))}
                </div>

                <div className="grid min-h-0 flex-1 grid-cols-4 content-start gap-2 overflow-y-auto pr-1 sm:grid-cols-6">
                  {activeAvatars.map((url, index) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setSelected(url)}
                      aria-label={`Choose avatar ${index + 1}`}
                      aria-pressed={selected === url}
                      className={cn(
                        'relative aspect-square overflow-hidden rounded-xl border-2 transition-all',
                        selected === url
                          ? 'border-[#C9A24E] shadow-lg shadow-[#C9A24E]/20'
                          : 'border-[rgba(14,37,71,0.10)] hover:border-[rgba(14,37,71,0.30)] dark:border-[rgba(250,246,236,0.10)] dark:hover:border-[rgba(250,246,236,0.30)]',
                      )}
                    >
                      <img src={url} alt="" className="h-full w-full object-cover" />
                      {selected === url && (
                        <span className="absolute inset-0 flex items-center justify-center bg-[#C9A24E]/20">
                          <Check size={16} className="text-[#C9A24E] drop-shadow-sm" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid h-full min-h-0 gap-4 overflow-y-auto pr-1 lg:grid-cols-[0.78fr_1.22fr]">
                <div className="mx-auto w-full max-w-[13rem] space-y-3 sm:max-w-[15rem] lg:sticky lg:top-0 lg:max-w-none lg:self-start">
                  <div className="overflow-hidden rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]">
                    <img src={studioUrl} alt="Avatar preview" className="aspect-square w-full object-cover" />
                  </div>
                  <button
                    type="button"
                    onClick={shuffleStudio}
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0E2547] px-4 text-[10px] font-bold uppercase tracking-widest text-[#FAF6EC] transition-colors hover:opacity-90 dark:bg-[#C9A24E] dark:text-[#0E2547]"
                  >
                    <Shuffle size={14} />
                    Shuffle
                  </button>
                </div>

                <div className="space-y-5 pb-1">
                  <div className="grid grid-cols-3 gap-2">
                    {PRESENTATION_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPresentation(option.id)}
                        className={cn(
                          'min-h-11 rounded-full border px-2 text-[10px] font-bold uppercase tracking-widest transition-colors',
                          studioConfig.presentation === option.id
                            ? 'border-[#C9A24E] bg-[#C9A24E] text-[#0E2547]'
                            : 'border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] text-[rgba(14,37,71,0.55)] hover:border-[rgba(14,37,71,0.20)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.55)]',
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <VisualOptionPicker
                      label="Hair"
                      value={studioConfig.top}
                      options={topOptions}
                      getPreviewUrl={(top) => optionPreviewUrl({ top })}
                      onChange={(top) => updateStudio({ top })}
                    />
                    <VisualOptionPicker
                      label="Clothes"
                      value={studioConfig.clothing}
                      options={CLOTHING_OPTIONS}
                      getPreviewUrl={(clothing) => optionPreviewUrl({ clothing }, 'body')}
                      onChange={(clothing) => updateStudio({ clothing })}
                    />
                    <VisualOptionPicker
                      label="Eyes"
                      value={studioConfig.eyes}
                      options={EYE_OPTIONS}
                      getPreviewUrl={(eyes) => optionPreviewUrl({ eyes })}
                      onChange={(eyes) => updateStudio({ eyes })}
                    />
                    <VisualOptionPicker
                      label="Mouth"
                      value={studioConfig.mouth}
                      options={MOUTH_OPTIONS}
                      getPreviewUrl={(mouth) => optionPreviewUrl({ mouth })}
                      onChange={(mouth) => updateStudio({ mouth })}
                    />
                    <VisualOptionPicker
                      label="Facial hair"
                      value={studioConfig.facialHair}
                      options={FACIAL_HAIR_OPTIONS}
                      getPreviewUrl={(facialHair) => optionPreviewUrl({ facialHair })}
                      onChange={(facialHair) => updateStudio({ facialHair })}
                    />
                    <VisualOptionPicker
                      label="Accessory"
                      value={studioConfig.accessories}
                      options={ACCESSORY_OPTIONS}
                      getPreviewUrl={(accessories) => optionPreviewUrl({ accessories })}
                      onChange={(accessories) => updateStudio({ accessories })}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <ColorPicker label="Skin" value={studioConfig.skinColor} options={SKIN_COLORS} onChange={(skinColor) => updateStudio({ skinColor })} />
                    <ColorPicker label="Hair color" value={studioConfig.hairColor} options={HAIR_COLORS} onChange={(hairColor) => updateStudio({ hairColor })} />
                    <ColorPicker label="Clothes color" value={studioConfig.clothesColor} options={CLOTHES_COLORS} onChange={(clothesColor) => updateStudio({ clothesColor })} />
                    <ColorPicker label="Background" value={studioConfig.backgroundColor} options={BACKGROUND_COLORS} onChange={(backgroundColor) => updateStudio({ backgroundColor })} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[rgba(14,37,71,0.10)] pt-3 dark:border-[rgba(250,246,236,0.10)]">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 rounded-full border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] py-3 text-sm font-bold text-[rgba(14,37,71,0.70)] transition-colors hover:bg-white disabled:opacity-50 dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.70)]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => void handleConfirm()}
              disabled={saving || !urlToSave}
              className="flex-1 rounded-full bg-[#0E2547] py-3 text-sm font-bold text-[#FAF6EC] transition-colors hover:opacity-90 disabled:opacity-70 active:scale-95 dark:bg-[#C9A24E] dark:text-[#0E2547]"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
