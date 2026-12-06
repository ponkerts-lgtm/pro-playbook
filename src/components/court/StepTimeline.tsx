import type { PlayStep } from '../../types/playbook';

export interface StepTimelineProps {
  steps: PlayStep[];
  stepIndex: number;
  onSelectStep: (idx: number) => void;
}

export function StepTimeline({ steps, stepIndex, onSelectStep }: StepTimelineProps) {
  const totalTransitions = Math.max(1, steps.length - 1);
  const progressPercent = Math.min(100, Math.max(0, (stepIndex / totalTransitions) * 100));

  return (
    <div className="w-full min-w-0 space-y-2">
      {/* Unified Continuous Progress Track */}
      <div className="w-full h-1 rounded-full bg-subtle overflow-hidden" aria-hidden="true">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Segmented Step Selector */}
      <div
        role="tablist"
        aria-label="Play steps"
        className="w-full min-w-0 grid p-1 rounded-xl bg-subtle border border-hairline gap-1"
        style={{ gridTemplateColumns: `repeat(${Math.max(1, steps.length)}, minmax(0, 1fr))` }}
      >
        {steps.map((step, idx) => {
          const isActive = idx === stepIndex;
          const isCompleted = idx < stepIndex;

          return (
            <button
              key={`${step.label}-${idx}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              title={`${step.label}: ${step.title}`}
              onClick={() => onSelectStep(idx)}
              className={`min-w-0 h-8 px-1 sm:px-2 rounded-lg text-xs flex items-center justify-center gap-1.5 border transition-all duration-150 active:scale-[0.98] ${
                isActive
                  ? 'bg-panel text-ink font-semibold border-hairline shadow-panel'
                  : isCompleted
                    ? 'bg-transparent border-transparent font-medium text-ink-secondary hover:bg-panel hover:text-ink'
                    : 'bg-transparent border-transparent font-medium text-ink-muted hover:bg-panel hover:text-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className={`hidden sm:inline-block w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                  isActive
                    ? 'bg-accent'
                    : isCompleted
                      ? 'bg-accent/45'
                      : 'bg-strong'
                }`}
              />
              <span className="truncate leading-none">
                <span className="hidden sm:inline">{step.label}</span>
                <span className="sm:hidden tabular-nums">{idx === 0 ? 'Set' : idx}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
