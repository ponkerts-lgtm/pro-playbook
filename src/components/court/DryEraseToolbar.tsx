import type { DryEraseTool } from '../../types/playbook';
import { DRY_ERASE_INKS } from '../../constants/court';
import { EraserIcon, PenIcon, TrashIcon, UndoIcon } from '../ui';

export interface DryEraseToolbarProps {
  drawMode: boolean;
  tool: DryEraseTool;
  strokeCount: number;
  inkColor: string;
  onSelectTool: (tool: DryEraseTool) => void;
  onSelectInk: (color: string) => void;
  onUndo: () => void;
  onClear: () => void;
}

export function DryEraseToolbar({
  drawMode,
  tool,
  strokeCount,
  inkColor,
  onSelectTool,
  onSelectInk,
  onUndo,
  onClear,
}: DryEraseToolbarProps) {
  if (!drawMode && strokeCount === 0) return null;

  const isMarkerActive = drawMode && tool === 'marker';
  const isEraserActive = drawMode && tool === 'eraser';

  return (
    <div
      role="toolbar"
      aria-label="Dry erase marker controls"
      className="surface-popover bg-panel border border-strong shadow-floating rounded-2xl sm:rounded-full px-2.5 sm:px-3 py-1.5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-full"
    >
      {/* Marker / Eraser tool switcher */}
      <div
        role="group"
        aria-label="Dry erase tool"
        className="inline-flex items-center gap-1 bg-subtle p-0.5 rounded-full border border-hairline"
      >
        <button
          type="button"
          onClick={() => onSelectTool('marker')}
          aria-pressed={isMarkerActive}
          title="Dry-erase marker (M)"
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs transition-all duration-150 cursor-pointer ${
            isMarkerActive
              ? 'bg-accent-soft text-accent-ink font-semibold border border-accent/40 shadow-panel'
              : 'text-ink-secondary font-medium border border-transparent hover:text-ink hover:bg-panel'
          }`}
        >
          <PenIcon className="w-3.5 h-3.5 shrink-0" />
          <span>Marker</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTool('eraser')}
          aria-pressed={isEraserActive}
          title="Erase ink strokes (E)"
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs transition-all duration-150 cursor-pointer ${
            isEraserActive
              ? 'bg-accent-soft text-accent-ink font-semibold border border-accent/40 shadow-panel'
              : 'text-ink-secondary font-medium border border-transparent hover:text-ink hover:bg-panel'
          }`}
        >
          <EraserIcon className="w-3.5 h-3.5 shrink-0" />
          <span>Eraser</span>
        </button>
      </div>

      <span className="w-px h-4 bg-hairline" aria-hidden="true" />

      {/* Ink color swatches */}
      <div className="flex items-center gap-2" role="group" aria-label="Dry erase ink color">
        {DRY_ERASE_INKS.map((ink) => {
          const selected = isMarkerActive && inkColor === ink.color;
          return (
            <button
              key={ink.color}
              type="button"
              title={ink.label}
              aria-label={ink.label}
              aria-pressed={selected}
              onClick={() => onSelectInk(ink.color)}
              className={`w-6 h-6 rounded-full ${ink.swatchClass} border-2 transition-all duration-150 cursor-pointer ${
                selected
                  ? 'border-panel ring-2 ring-offset-2 ring-offset-panel ring-accent scale-110 shadow-panel'
                  : 'border-strong hover:border-ink-secondary hover:scale-105'
              }`}
            />
          );
        })}
      </div>

      <span className="w-px h-4 bg-hairline" aria-hidden="true" />

      {/* Undo & Clear all */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onUndo}
          disabled={strokeCount === 0}
          title="Undo last stroke or erase"
          aria-label="Undo last stroke or erase"
          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-subtle disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <UndoIcon className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onClear}
          disabled={strokeCount === 0}
          title="Clear all ink"
          aria-label="Clear all ink"
          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-ink-secondary hover:text-defense-ink hover:bg-defense-soft disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <TrashIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
