import React, { useRef } from 'react';
import type { CourtLogoConfig } from '../../types/playbook';
import { COURT_EMBLEMS, LOGO_MODE_OPTIONS, LOGO_SHAPE_OPTIONS } from '../../constants/courtAppearance';
import { SegmentedControl } from '../ui';

export interface CenterLogoEditorProps {
  logo: CourtLogoConfig;
  onUpdateLogo: (patch: Partial<CourtLogoConfig>) => void;
  onUploadLogoImage: (file: File) => void;
  onClearLogoImage: () => void;
}

export function CenterLogoEditor({
  logo,
  onUpdateLogo,
  onUploadLogoImage,
  onClearLogoImage,
}: CenterLogoEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    onUploadLogoImage(file);
  };

  return (
    <div className="pt-2.5 border-t border-hairline space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink-muted">Center court logo</span>
        {logo.mode !== 'none' && (
          <button
            type="button"
            onClick={() => onUpdateLogo({ mode: 'none' })}
            className="text-xs font-medium text-ink-muted hover:text-ink hover:underline cursor-pointer"
          >
            Hide
          </button>
        )}
      </div>

      <SegmentedControl
        options={LOGO_MODE_OPTIONS}
        value={logo.mode}
        onChange={(mode) => onUpdateLogo({ mode })}
        ariaLabel="Center court logo style"
        fullWidth
      />

      {logo.mode === 'monogram' && (
        <div className="flex items-center gap-2 min-w-0">
          <label className="flex-1 min-w-0">
            <span className="sr-only">Team initials</span>
            <input
              type="text"
              maxLength={4}
              value={logo.text}
              onChange={(e) => onUpdateLogo({ text: e.target.value.toUpperCase() })}
              placeholder="PRO"
              className="w-full min-w-0 px-2.5 py-1.5 rounded-lg bg-subtle border border-hairline text-xs font-bold tracking-wider uppercase text-ink placeholder:text-ink-muted hover:border-strong focus:bg-panel focus:border-accent transition-colors"
            />
          </label>
          <label className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-subtle border border-hairline hover:border-strong cursor-pointer shrink-0">
            <span className="text-xs text-ink-muted">Ink</span>
            <input
              type="color"
              value={logo.color}
              onChange={(e) => onUpdateLogo({ color: e.target.value })}
              aria-label="Logo ink color"
              className="w-5 h-5 p-0 rounded border-2 border-strong bg-transparent cursor-pointer"
            />
          </label>
        </div>
      )}

      {logo.mode === 'emblem' && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {COURT_EMBLEMS.map((item) => {
              const active = logo.emblem === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdateLogo({ emblem: item.id })}
                  className={`flex-auto px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer active:scale-[0.98] ${
                    active
                      ? 'bg-accent-soft border-accent text-accent-ink font-semibold'
                      : 'bg-subtle border-hairline text-ink hover:border-strong hover:bg-active'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <label className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-subtle border border-hairline hover:border-strong cursor-pointer">
            <span className="text-xs font-medium text-ink">Crest color</span>
            <input
              type="color"
              value={logo.color}
              onChange={(e) => onUpdateLogo({ color: e.target.value })}
              aria-label="Crest color"
              className="w-6 h-6 p-0 rounded-md border-2 border-strong bg-transparent cursor-pointer"
            />
          </label>
        </div>
      )}

      {logo.mode === 'image' && (
        <div className="space-y-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-subtle border border-hairline hover:border-strong hover:bg-active text-xs font-semibold text-ink transition-all cursor-pointer active:scale-[0.98] truncate"
            >
              {logo.imageDataUrl ? 'Replace logo image...' : 'Upload PNG / JPG / SVG...'}
            </button>
            {logo.imageDataUrl && (
              <>
                <img
                  src={logo.imageDataUrl}
                  alt="Center court logo preview"
                  className="w-8 h-8 rounded-lg object-contain bg-subtle border border-hairline shrink-0 p-0.5"
                />
                <button
                  type="button"
                  onClick={onClearLogoImage}
                  className="px-2 py-1.5 rounded-lg text-xs font-medium text-defense-ink hover:bg-defense-soft transition-colors cursor-pointer shrink-0"
                >
                  Remove
                </button>
              </>
            )}
          </div>

          {logo.imageDataUrl && (
            <div className="space-y-1">
              <span className="block text-xs text-ink-muted">Logo shape</span>
              <SegmentedControl
                options={LOGO_SHAPE_OPTIONS}
                value={logo.imageShape}
                onChange={(imageShape) => onUpdateLogo({ imageShape })}
                ariaLabel="Uploaded logo shape"
                fullWidth
              />
            </div>
          )}
        </div>
      )}

      {logo.mode !== 'none' && (
        <div className="grid grid-cols-2 gap-2.5 pt-1 min-w-0">
          <label className="space-y-1 min-w-0">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>Opacity</span>
              <span className="tabular-nums font-medium text-ink">
                {Math.round(logo.opacity * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.12}
              max={0.75}
              step={0.02}
              value={logo.opacity}
              onChange={(e) => onUpdateLogo({ opacity: parseFloat(e.target.value) })}
              className="w-full accent-[var(--accent)] cursor-pointer"
            />
          </label>

          <label className="space-y-1 min-w-0">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>Size</span>
              <span className="tabular-nums font-medium text-ink">
                {Math.round(logo.scale * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.65}
              max={1.4}
              step={0.05}
              value={logo.scale}
              onChange={(e) => onUpdateLogo({ scale: parseFloat(e.target.value) })}
              className="w-full accent-[var(--accent)] cursor-pointer"
            />
          </label>
        </div>
      )}
    </div>
  );
}
