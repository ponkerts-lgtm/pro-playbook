import type { PlayStep } from '../../types/playbook';
import type { UiTheme } from '../../hooks/useUiTheme';
import {
  Button,
  CloseIcon,
  FlipHorizontalIcon,
  MoonIcon,
  PenIcon,
  RestartIcon,
  SunIcon,
} from '../ui';

export interface PresentModeBarProps {
  playWatermark: string;
  uiTheme: UiTheme;
  onToggleUiTheme: () => void;
  mirrored: boolean;
  showDefense: boolean;
  showDiagrams: boolean;
  hasDraggedPositions: boolean;
  drawMode: boolean;
  onExit: () => void;
  onToggleMirror: () => void;
  onToggleDefense: () => void;
  onToggleDiagrams: () => void;
  onResetPositions: () => void;
  onToggleDrawMode: () => void;
}

export function PresentModeBar({
  playWatermark,
  uiTheme,
  onToggleUiTheme,
  mirrored,
  showDefense,
  showDiagrams,
  hasDraggedPositions,
  drawMode,
  onExit,
  onToggleMirror,
  onToggleDefense,
  onToggleDiagrams,
  onResetPositions,
  onToggleDrawMode,
}: PresentModeBarProps) {
  return (
    <header className="min-h-14 bg-panel border-b border-hairline px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-3 shrink-0">
      <div className="flex items-center gap-2.5 min-w-0 flex-1 basis-[200px]">
        <Button variant="secondary" size="xs" onClick={onExit} className="shrink-0">
          <CloseIcon className="w-3.5 h-3.5" />
          <span>Exit</span>
          <kbd className="hidden sm:inline font-mono text-xs text-ink-muted bg-subtle px-1.5 py-0.5 rounded">
            Esc
          </kbd>
        </Button>
        <span className="font-display text-sm sm:text-base font-bold tracking-tight text-ink truncate">
          {playWatermark}
        </span>
      </div>

      <div className="w-full sm:w-auto min-w-0 max-w-full flex flex-wrap items-center justify-between sm:justify-end gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onToggleUiTheme}
          title={uiTheme === 'light' ? 'Switch to Film Room dark mode' : 'Switch to Daylight Studio'}
          aria-label="Toggle theme"
          className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
        >
          {uiTheme === 'light' ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
        </button>

        <Button
          variant={mirrored ? 'offenseSubtle' : 'ghost'}
          size="xs"
          onClick={onToggleMirror}
          title="Mirror play left-to-right"
        >
          <FlipHorizontalIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Mirror</span>
        </Button>

        <Button
          variant={showDefense ? 'secondary' : 'ghost'}
          size="xs"
          onClick={onToggleDefense}
        >
          {showDefense ? 'Defense' : 'No Defense'}
        </Button>

        <Button
          variant={showDiagrams ? 'secondary' : 'ghost'}
          size="xs"
          onClick={onToggleDiagrams}
          className="hidden sm:inline-flex"
        >
          {showDiagrams ? 'Arrows' : 'No Arrows'}
        </Button>

        {hasDraggedPositions && (
          <Button variant="offenseSubtle" size="xs" onClick={onResetPositions}>
            <RestartIcon className="w-3.5 h-3.5" />
            <span>Reset</span>
          </Button>
        )}

        <Button
          variant={drawMode ? 'primary' : 'secondary'}
          size="xs"
          onClick={onToggleDrawMode}
        >
          <PenIcon className="w-3.5 h-3.5" />
          <span>Draw</span>
        </Button>
      </div>
    </header>
  );
}

export function PresentStepCaption({ step }: { step: PlayStep }) {
  return (
    <div className="w-full max-w-[780px] min-w-0 mx-auto px-3.5 sm:px-4 py-2.5 rounded-xl bg-panel border border-hairline shadow-panel flex items-center justify-between gap-3 shrink-0 animate-content-in">
      <div className="flex items-baseline gap-2.5 min-w-0">
        <span className="text-xs font-semibold text-accent-ink shrink-0">{step.label}</span>
        <span className="font-display text-sm sm:text-[15px] font-bold text-ink truncate">
          {step.title}
        </span>
      </div>
      <span className="text-xs text-ink-muted hidden sm:inline shrink-0">
        Drag players to explore what-if spacing
      </span>
    </div>
  );
}
