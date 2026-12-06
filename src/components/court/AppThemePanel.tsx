import type { UiAccent, UiThemePreference } from '../../hooks/useUiTheme';
import { SegmentedControl } from '../ui';

const MODE_OPTIONS: ReadonlyArray<{ value: UiThemePreference; label: string }> = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const ACCENT_THEMES: ReadonlyArray<{ id: UiAccent; label: string; swatch: string }> = [
  { id: 'orange', label: 'Court Orange', swatch: '#c84316' },
  { id: 'navy', label: 'Champ. Blue', swatch: '#1d4ed8' },
  { id: 'emerald', label: 'Arena Emerald', swatch: '#15803d' },
  { id: 'crimson', label: 'Varsity Crimson', swatch: '#b82b3a' },
  { id: 'gold', label: 'Trophy Gold', swatch: '#b45309' },
];

export interface AppThemePanelProps {
  themePreference: UiThemePreference;
  onChangeThemePreference: (pref: UiThemePreference) => void;
  uiAccent: UiAccent;
  onChangeUiAccent: (accent: UiAccent) => void;
}

export function AppThemePanel({
  themePreference,
  onChangeThemePreference,
  uiAccent,
  onChangeUiAccent,
}: AppThemePanelProps) {
  const isDefault = themePreference === 'light' && uiAccent === 'orange';

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink-muted">Appearance mode</span>
          {!isDefault && (
            <button
              type="button"
              onClick={() => {
                onChangeThemePreference('light');
                onChangeUiAccent('orange');
              }}
              className="text-xs font-medium text-accent-ink hover:underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
        <SegmentedControl
          options={MODE_OPTIONS}
          value={themePreference}
          onChange={onChangeThemePreference}
          ariaLabel="App appearance mode"
          fullWidth
        />
      </div>

      <div className="pt-2.5 border-t border-hairline space-y-2">
        <span className="block text-xs font-semibold text-ink-muted">Studio accent theme</span>
        <div className="grid grid-cols-2 gap-1.5 min-w-0">
          {ACCENT_THEMES.map((item) => {
            const active = uiAccent === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeUiAccent(item.id)}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border text-left transition-all cursor-pointer active:scale-[0.98] min-w-0 ${
                  active
                    ? 'bg-accent-soft border-accent text-accent-ink font-semibold shadow-sm'
                    : 'bg-subtle border-hairline text-ink hover:border-strong hover:bg-active'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border-2 border-strong shrink-0"
                  style={{ backgroundColor: item.swatch }}
                  aria-hidden="true"
                />
                <span className="text-xs truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
