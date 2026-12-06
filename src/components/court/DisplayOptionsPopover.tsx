import { useState } from 'react';
import type { CourtMode, CourtTheme, PlayerId, RosterLabels } from '../../types/playbook';
import { COURT_MODES, COURT_THEMES, PLAYER_IDS } from '../../constants/court';
import { useStudioDisplay } from '../../context/StudioDisplayContext';
import { SegmentedControl, ToggleSwitch } from '../ui';
import { CourtAppearancePanel } from './CourtAppearancePanel';
import { AppThemePanel } from './AppThemePanel';

type DisplayTab = 'board' | 'court' | 'theme';

const DISPLAY_TABS: ReadonlyArray<{ value: DisplayTab; label: string }> = [
  { value: 'board', label: 'Board' },
  { value: 'court', label: 'Court' },
  { value: 'theme', label: 'Theme' },
];

const THEME_OPTIONS: ReadonlyArray<{ value: CourtTheme; label: string }> = [
  { value: COURT_THEMES.WHITEBOARD, label: 'Whiteboard' },
  { value: COURT_THEMES.HARDWOOD, label: 'Hardwood' },
];

export interface DisplayOptionsPopoverProps {
  courtMode: CourtMode;
  onCourtModeChange: (mode: CourtMode) => void;
  mirrored: boolean;
  onToggleMirror: () => void;
  rosterLabels: RosterLabels;
  onUpdateRosterLabel: (id: PlayerId, label: string) => void;
}

export function DisplayOptionsPopover({
  courtMode,
  onCourtModeChange,
  mirrored,
  onToggleMirror,
  rosterLabels,
  onUpdateRosterLabel,
}: DisplayOptionsPopoverProps) {
  const [activeTab, setActiveTab] = useState<DisplayTab>('board');
  const {
    courtTheme,
    setCourtTheme,
    handleCourtThemeChange,
    courtAppearance,
    showDefense,
    setShowDefense,
    showDiagrams,
    setShowDiagrams,
    themePreference,
    setThemePreference,
    uiAccent,
    setUiAccent,
  } = useStudioDisplay();

  const hasRosterNames = PLAYER_IDS.some((id) => Boolean(rosterLabels[id]));

  const handleClearRoster = () => {
    PLAYER_IDS.forEach((id) => {
      if (rosterLabels[id]) onUpdateRosterLabel(id, '');
    });
  };

  return (
    <div
      role="dialog"
      aria-label="Board display options"
      className="surface-popover absolute left-0 right-0 sm:left-auto sm:right-0 top-full mt-2 w-full sm:w-[328px] max-h-[calc(100dvh-8.5rem)] overflow-y-auto overflow-x-hidden bg-panel border border-strong rounded-2xl shadow-floating p-3 sm:p-4 space-y-3.5 z-50 animate-popover-in"
    >
      <SegmentedControl
        options={DISPLAY_TABS}
        value={activeTab}
        onChange={setActiveTab}
        ariaLabel="Display settings section"
        fullWidth
      />

      {activeTab === 'theme' ? (
        <AppThemePanel
          themePreference={themePreference}
          onChangeThemePreference={setThemePreference}
          uiAccent={uiAccent}
          onChangeUiAccent={setUiAccent}
        />
      ) : activeTab === 'court' ? (
        <CourtAppearancePanel
          appearance={courtAppearance.appearance}
          onApplyPreset={(presetId) => courtAppearance.applyPreset(presetId, setCourtTheme)}
          onUpdateColor={courtAppearance.updateColor}
          onUpdateLogo={courtAppearance.updateLogo}
          onUploadLogoImage={courtAppearance.uploadLogoImage}
          onClearLogoImage={courtAppearance.clearLogoImage}
          onResetAppearance={() => courtAppearance.resetAppearance(setCourtTheme)}
        />
      ) : (
        <div className="space-y-3.5 sm:space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-ink-muted">Court surface</div>
            <SegmentedControl
              options={THEME_OPTIONS}
              value={courtTheme}
              onChange={handleCourtThemeChange}
              ariaLabel="Court surface"
              fullWidth
            />
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-ink-muted">Court view</div>
            <SegmentedControl
              options={COURT_MODES}
              value={courtMode}
              onChange={onCourtModeChange}
              ariaLabel="Court view mode"
              fullWidth
            />
          </div>

          <div className="pt-2 border-t border-hairline space-y-1">
            <ToggleSwitch
              checked={showDefense}
              onChange={setShowDefense}
              label="Show defenders"
              signal="defense"
            />
            <ToggleSwitch
              checked={showDiagrams}
              onChange={setShowDiagrams}
              label="Show movement arrows"
              signal="offense"
            />
            <ToggleSwitch
              checked={mirrored}
              onChange={() => onToggleMirror()}
              label="Mirror left / right"
              signal="offense"
            />
          </div>

          <div className="pt-3 border-t border-hairline space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink-muted">Player labels</span>
              {hasRosterNames ? (
                <button
                  type="button"
                  onClick={handleClearRoster}
                  className="text-xs font-medium text-accent-ink hover:underline"
                >
                  Clear
                </button>
              ) : (
                <span className="text-xs text-ink-muted">Optional</span>
              )}
            </div>
            <div className="grid grid-cols-5 gap-1.5 min-w-0">
              {PLAYER_IDS.map((id) => (
                <label key={id} className="block min-w-0 space-y-1 text-center">
                  <span className="block text-xs font-medium text-ink-muted tabular-nums">#{id}</span>
                  <input
                    type="text"
                    maxLength={10}
                    value={rosterLabels[id] || ''}
                    onChange={(e) => onUpdateRosterLabel(id, e.target.value)}
                    placeholder={['PG', 'SG', 'SF', 'PF', 'C'][id - 1]}
                    className="w-full min-w-0 px-1 py-1.5 rounded-lg bg-subtle border border-hairline text-xs text-center font-medium text-ink placeholder:text-ink-muted hover:border-strong focus:bg-panel focus:border-accent transition-colors"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
