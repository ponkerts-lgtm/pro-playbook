import type {
  CourtAppearance,
  CourtEmblemId,
  CourtLogoMode,
  CourtLogoShape,
  CourtTheme,
} from '../types/playbook';

export const COURT_APPEARANCE_STORAGE_KEY = 'pro_coaches_court_appearance_v1';

export interface CourtPalettePreset {
  id: string;
  label: string;
  recommendedTheme: CourtTheme;
  colors: {
    floor: string;
    paint: string;
    line: string;
    apron: string;
  };
  defaultLogoColor: string;
}

export const COURT_PALETTE_PRESETS: readonly CourtPalettePreset[] = [
  {
    id: 'whiteboard',
    label: 'Dry-Erase',
    recommendedTheme: 'whiteboard',
    colors: {
      floor: '#f7f5ef',
      paint: '#eae6dc',
      line: '#232730',
      apron: '#f1eee6',
    },
    defaultLogoColor: '#232730',
  },
  {
    id: 'maple',
    label: 'Classic Maple',
    recommendedTheme: 'hardwood',
    colors: {
      floor: '#c99b63',
      paint: '#1f2937',
      line: '#f8fafc',
      apron: '#14171c',
    },
    defaultLogoColor: '#1f2937',
  },
  {
    id: 'arena-dark',
    label: 'Arena Slate',
    recommendedTheme: 'hardwood',
    colors: {
      floor: '#242933',
      paint: '#c84316',
      line: '#f8fafc',
      apron: '#12151b',
    },
    defaultLogoColor: '#f8fafc',
  },
  {
    id: 'navy-cup',
    label: 'Champlain Navy',
    recommendedTheme: 'hardwood',
    colors: {
      floor: '#1c3557',
      paint: '#d97706',
      line: '#f8fafc',
      apron: '#0f1d32',
    },
    defaultLogoColor: '#f8fafc',
  },
  {
    id: 'crimson-court',
    label: 'Crimson Floor',
    recommendedTheme: 'hardwood',
    colors: {
      floor: '#7f1d27',
      paint: '#18181b',
      line: '#fdf2f2',
      apron: '#160b0d',
    },
    defaultLogoColor: '#fdf2f2',
  },
  {
    id: 'emerald-garden',
    label: 'Garden Green',
    recommendedTheme: 'hardwood',
    colors: {
      floor: '#1a4731',
      paint: '#c99b63',
      line: '#f8fafc',
      apron: '#0d2419',
    },
    defaultLogoColor: '#f8fafc',
  },
  {
    id: 'ice-chalk',
    label: 'Cool Chalk',
    recommendedTheme: 'whiteboard',
    colors: {
      floor: '#eef2f6',
      paint: '#dbe4ee',
      line: '#1e293b',
      apron: '#e2e8f0',
    },
    defaultLogoColor: '#1e293b',
  },
];

export const LOGO_MODE_OPTIONS: ReadonlyArray<{ value: CourtLogoMode; label: string }> = [
  { value: 'none', label: 'Off' },
  { value: 'monogram', label: 'Text' },
  { value: 'emblem', label: 'Crest' },
  { value: 'image', label: 'Upload' },
];

export const LOGO_SHAPE_OPTIONS: ReadonlyArray<{ value: CourtLogoShape; label: string }> = [
  { value: 'auto', label: 'Auto' },
  { value: 'circle', label: 'Circle' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'free', label: 'Original' },
];

export const COURT_EMBLEMS: ReadonlyArray<{ id: CourtEmblemId; label: string }> = [
  { id: 'basketball', label: 'Ball' },
  { id: 'shield', label: 'Shield' },
  { id: 'crown', label: 'Crown' },
  { id: 'star', label: 'Star' },
  { id: 'bolt', label: 'Bolt' },
];

export const DEFAULT_COURT_APPEARANCE: CourtAppearance = {
  presetId: 'whiteboard',
  colors: { ...COURT_PALETTE_PRESETS[0].colors },
  logo: {
    mode: 'none',
    text: 'PRO',
    emblem: 'basketball',
    imageDataUrl: null,
    imageShape: 'auto',
    imageAspectRatio: 1,
    color: '#232730',
    opacity: 0.28,
    scale: 1,
  },
};
