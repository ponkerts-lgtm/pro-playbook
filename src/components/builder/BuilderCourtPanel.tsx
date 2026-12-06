import type {
  BuilderToolMode,
  CourtMode,
  DiagramItem,
  DiagramType,
  PlayerId,
  PlayStep,
  Point,
  RosterLabels,
  TeamSide,
} from '../../types/playbook';
import { ARROW_TYPES, PLAYER_IDS } from '../../constants/court';
import { Button, SegmentedControl, UndoIcon } from '../ui';
import { BuilderMiniCourt } from './BuilderMiniCourt';

const MODE_OPTIONS: ReadonlyArray<{ value: BuilderToolMode; label: string }> = [
  { value: 'move', label: 'Move Players' },
  { value: 'arrow', label: 'Draw Arrow' },
];

export interface BuilderCourtPanelProps {
  step: PlayStep;
  courtMode: CourtMode;
  rosterLabels: RosterLabels | null;
  mode: BuilderToolMode;
  arrowType: DiagramType;
  onModeChange: (mode: BuilderToolMode) => void;
  onArrowTypeChange: (type: DiagramType) => void;
  onAutoArrows: () => void;
  onUndoArrow: () => void;
  onMovePlayer: (team: TeamSide, id: PlayerId, coords: Point) => void;
  onAddArrow: (arrow: DiagramItem) => void;
  onSelectBallHolder: (id: PlayerId) => void;
}

export function BuilderCourtPanel({
  step,
  courtMode,
  rosterLabels,
  mode,
  arrowType,
  onModeChange,
  onArrowTypeChange,
  onAutoArrows,
  onUndoArrow,
  onMovePlayer,
  onAddArrow,
  onSelectBallHolder,
}: BuilderCourtPanelProps) {
  return (
    <div className="lg:col-span-6 min-w-0 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-subtle border border-hairline rounded-xl p-2">
        <SegmentedControl
          options={MODE_OPTIONS}
          value={mode}
          onChange={onModeChange}
          ariaLabel="Builder tool mode"
        />

        <div className="flex flex-wrap items-center gap-1.5">
          <select
            value={arrowType}
            onChange={(e) => {
              onArrowTypeChange(e.target.value as DiagramType);
              onModeChange('arrow');
            }}
            aria-label="Diagram arrow type"
            className="min-w-0 max-w-full bg-panel border border-strong rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-medium text-ink focus:border-accent"
          >
            {ARROW_TYPES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <Button
            variant="offenseSubtle"
            size="xs"
            title="Auto-draw movement arrows from previous step"
            onClick={onAutoArrows}
          >
            Auto-Arrows
          </Button>

          <Button
            variant="secondary"
            size="xs"
            onClick={onUndoArrow}
            disabled={!step.diagrams.length}
            title="Undo last arrow"
          >
            <UndoIcon className="w-3.5 h-3.5" />
            <span>Undo</span>
          </Button>
        </div>
      </div>

      <BuilderMiniCourt
        step={step}
        courtMode={courtMode}
        rosterLabels={rosterLabels}
        mode={mode}
        arrowType={arrowType}
        onMovePlayer={onMovePlayer}
        onAddArrow={onAddArrow}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 bg-subtle border border-hairline rounded-xl px-2.5 sm:px-3.5 py-2 min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="text-xs font-medium text-ink-muted shrink-0">Ball</span>
          <div className="flex items-center gap-1">
            {PLAYER_IDS.map((id) => {
              const active = step.ballHolder === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectBallHolder(id)}
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg text-xs font-semibold tabular-nums transition-all duration-150 ${
                    active
                      ? 'bg-accent text-white shadow-panel'
                      : 'bg-panel text-ink-secondary border border-hairline hover:bg-subtle hover:border-strong hover:text-ink'
                  }`}
                >
                  {id}
                </button>
              );
            })}
          </div>
        </div>
        <span className="text-xs text-ink-muted">
          {mode === 'move' ? 'Drag any player token' : 'Click and drag to draw arrow'}
        </span>
      </div>
    </div>
  );
}
