import type {
  CourtMode,
  CourtTheme,
  DiagramType,
  FilterGroup,
  PlayerId,
  RosterLabels,
} from '../types/playbook';

export const COURT_VIEWBOX = {
  width: 560,
  height: 500,
  aspectRatio: '560 / 500',
} as const;

export const COURT_THEMES: Record<'WHITEBOARD' | 'HARDWOOD', CourtTheme> = {
  WHITEBOARD: 'whiteboard',
  HARDWOOD: 'hardwood',
};

export const COURT_MODES: ReadonlyArray<{ value: CourtMode; label: string }> = [
  { value: 'half', label: 'Half' },
  { value: 'full', label: 'Full' },
  { value: 'blob', label: 'BLOB' },
  { value: 'slob', label: 'SLOB' },
];

export const PLAYBACK_SPEEDS: ReadonlyArray<{ value: number; label: string }> = [
  { value: 0.5, label: '0.5x' },
  { value: 1, label: '1.0x' },
  { value: 1.5, label: '1.5x' },
];

export const BASE_ANIMATION_MS = 1250;
export const STEP_DWELL_MS = 950;
export const LOOP_END_DELAY_MS = 1100;
export const LOOP_RESTART_DELAY_MS = 550;

export const DRY_ERASE_INKS: ReadonlyArray<{
  color: string;
  label: string;
  swatchClass: string;
}> = [
  { color: '#16181D', label: 'Charcoal Ink', swatchClass: 'bg-[#16181D]' },
  { color: '#C84316', label: 'Court Orange Ink', swatchClass: 'bg-[#C84316]' },
  { color: '#B82B3A', label: 'Crimson Ink', swatchClass: 'bg-[#B82B3A]' },
];

export const ARROW_TYPES: ReadonlyArray<{ value: DiagramType; label: string }> = [
  { value: 'cut', label: 'Cut / Move' },
  { value: 'pass', label: 'Pass' },
  { value: 'dribble', label: 'Dribble' },
  { value: 'screen', label: 'Screen (T-Bar)' },
  { value: 'counter', label: 'Counter Read' },
  { value: 'defCut', label: 'Def. Breaker' },
];

export const PLAYBOOK_FILTERS: ReadonlyArray<{ value: FilterGroup; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'legendary', label: 'Pro' },
  { value: 'common', label: 'Common' },
  { value: 'custom', label: 'Custom' },
];

export const CUSTOM_COUNTERS_STORAGE_KEY = 'pro_coaches_custom_counters_v1';
export const CUSTOM_PLAYS_STORAGE_KEY = 'pro_coaches_custom_plays_v1';
export const ROSTER_LABELS_STORAGE_KEY = 'pro_coaches_roster_labels_v1';

export const DEFAULT_ROSTER_LABELS: RosterLabels = {
  1: '',
  2: '',
  3: '',
  4: '',
  5: '',
};

export const PLAYER_IDS: readonly PlayerId[] = [1, 2, 3, 4, 5];
export const MAX_CUSTOM_STEPS = 6;
