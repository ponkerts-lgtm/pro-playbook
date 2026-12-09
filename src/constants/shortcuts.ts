export interface KeyboardShortcutItem {
  label: string;
  keys: string[];
}

export const KEYBOARD_SHORTCUTS: readonly KeyboardShortcutItem[] = [
  { label: 'Play / Pause Animation', keys: ['Space'] },
  { label: 'Previous / Next Step', keys: ['←', '→'] },
  { label: 'Restart Play', keys: ['R'] },
  { label: "Toggle Defense (X's)", keys: ['D'] },
  { label: 'Toggle Dry-Erase Draw Mode', keys: ['M'] },
  { label: 'Toggle Dry-Erase Eraser', keys: ['E'] },
  { label: 'Toggle Huddle / Present Mode', keys: ['F'] },
];
