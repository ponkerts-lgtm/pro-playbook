import { DRY_ERASE_INKS } from '../../constants/court';
import { TrashIcon, UndoIcon } from '../ui';

export interface DryEraseToolbarProps {
  drawMode: boolean;
  strokeCount: number;
  inkColor: string;
  onSelectInk: (color: string) => void;
  onUndo: () => void;
  onClear: () => void;
}

export function DryEraseToolbar({
  drawMode,
  strokeCount,
  inkColor,
  onSelectInk,
  onUndo,
  onClear,
}: DryEraseToolbarProps) {
  if (!drawMode && strokeCount === 0) return null;

  return (
    <div
      role="toolbar"
      aria-label="Dry erase marker controls"
      className="surface-popover bg-panel border border-strong shadow-floating rounded-2xl sm:rounded-full px-3.5 py-1.5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-full"
    >
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink whitespace-nowrap">
        <span
          className={`w-2 h-2 rounded-full ${
            drawMode ? 'bg-accent animate-soft-pulse' : 'bg-ink-muted'
          }`}
        />
        <span>{drawMode ? 'Marker on' : 'Ink overlay'}</span>
      </span>

      <span className="w-px h-4 bg-hairline" aria-hidden="true" />

      <div className="flex items-center gap-2" role="group" aria-label="Dry erase ink color">
        {DRY_ERASE_INKS.map((ink) => {
          const selected = inkColor === ink.color;
          return (
            <button
              key={ink.color}
              type="button"
              title={ink.label}
              aria-label={ink.label}
              aria-pressed={selected}
              onClick={() => onSelectInk(ink.color)}
              className={`w-6 h-6 rounded-full ${ink.swatchClass} border-2 transition-all duration-150 ${
                selected
                  ? 'border-panel ring-2 ring-offset-2 ring-offset-panel ring-accent scale-110 shadow-panel'
                  : 'border-strong hover:border-ink-secondary hover:scale-105'
              }`}
            />
          );
        })}
      </div>

      <span className="w-px h-4 bg-hairline" aria-hidden="true" />

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onUndo}
          disabled={strokeCount === 0}
          title="Undo last stroke"
          aria-label="Undo last stroke"
          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-subtle disabled:opacity-35 disabled:pointer-events-none transition-colors"
        >
          <UndoIcon className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onClear}
          disabled={strokeCount === 0}
          title="Wipe dry-erase strokes"
          aria-label="Wipe dry-erase strokes"
          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-ink-secondary hover:text-defense-ink hover:bg-defense-soft disabled:opacity-35 disabled:pointer-events-none transition-colors"
        >
          <TrashIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
