import type { CourtAppearance, CourtColors, CourtLogoConfig } from '../../types/playbook';
import { COURT_PALETTE_PRESETS } from '../../constants/courtAppearance';
import { isDefaultCourtAppearance } from '../../helpers/courtAppearance';
import { CenterLogoEditor } from './CenterLogoEditor';

export interface CourtAppearancePanelProps {
  appearance: CourtAppearance;
  onApplyPreset: (presetId: string) => void;
  onUpdateColor: (key: keyof CourtColors, value: string) => void;
  onUpdateLogo: (patch: Partial<CourtLogoConfig>) => void;
  onUploadLogoImage: (file: File) => void;
  onClearLogoImage: () => void;
  onResetAppearance: () => void;
}

const COLOR_SLOTS: ReadonlyArray<{ key: keyof CourtColors; label: string }> = [
  { key: 'floor', label: 'Floor' },
  { key: 'paint', label: 'Paint' },
  { key: 'line', label: 'Lines' },
  { key: 'apron', label: 'Apron' },
];

export function CourtAppearancePanel({
  appearance,
  onApplyPreset,
  onUpdateColor,
  onUpdateLogo,
  onUploadLogoImage,
  onClearLogoImage,
  onResetAppearance,
}: CourtAppearancePanelProps) {
  const { colors, logo, presetId } = appearance;
  const isDefault = isDefaultCourtAppearance(appearance);

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink-muted">Court palette</span>
          {!isDefault && (
            <button
              type="button"
              onClick={onResetAppearance}
              className="text-xs font-medium text-accent-ink hover:underline cursor-pointer"
            >
              Reset all
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-1.5 min-w-0">
          {COURT_PALETTE_PRESETS.map((preset) => {
            const active = presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => onApplyPreset(preset.id)}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border text-left transition-all cursor-pointer active:scale-[0.98] min-w-0 ${
                  active
                    ? 'bg-accent-soft border-accent text-accent-ink font-semibold shadow-sm'
                    : 'bg-subtle border-hairline text-ink hover:border-strong hover:bg-active'
                }`}
              >
                <span
                  className="relative w-5 h-5 rounded-md border-2 border-strong shrink-0 overflow-hidden"
                  style={{ backgroundColor: preset.colors.floor }}
                  aria-hidden="true"
                >
                  <span
                    className="absolute inset-x-1 top-0 h-2.5"
                    style={{ backgroundColor: preset.colors.paint }}
                  />
                  <span
                    className="absolute inset-x-0 bottom-0.5 h-0.5"
                    style={{ backgroundColor: preset.colors.line }}
                  />
                </span>
                <span className="text-xs truncate">{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-2.5 border-t border-hairline space-y-2">
        <span className="block text-xs font-semibold text-ink-muted">Custom colors</span>
        <div className="grid grid-cols-2 gap-1.5 min-w-0">
          {COLOR_SLOTS.map(({ key, label }) => (
            <label
              key={key}
              className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-subtle border border-hairline hover:border-strong transition-colors cursor-pointer min-w-0"
            >
              <span className="text-xs font-medium text-ink truncate">{label}</span>
              <input
                type="color"
                value={colors[key]}
                onChange={(e) => onUpdateColor(key, e.target.value)}
                aria-label={`${label} color`}
                className="w-6 h-6 p-0 rounded-md border-2 border-strong bg-transparent cursor-pointer shrink-0"
              />
            </label>
          ))}
        </div>
      </div>

      <CenterLogoEditor
        logo={logo}
        onUpdateLogo={onUpdateLogo}
        onUploadLogoImage={onUploadLogoImage}
        onClearLogoImage={onClearLogoImage}
      />
    </div>
  );
}
