import type { PlayStep } from '../../types/playbook';
import { Button, PlusIcon } from '../ui';

export interface BuilderStepEditorProps {
  steps: PlayStep[];
  stepIdx: number;
  currentStep: PlayStep;
  onSelectStep: (idx: number) => void;
  onAddStep: () => void;
  onDeleteStep: () => void;
  onUpdateStep: (updater: (step: PlayStep) => PlayStep) => void;
}

export function BuilderStepEditor({
  steps,
  stepIdx,
  currentStep,
  onSelectStep,
  onAddStep,
  onDeleteStep,
  onUpdateStep,
}: BuilderStepEditorProps) {
  return (
    <div className="bg-subtle border border-hairline rounded-xl p-3.5 flex flex-col gap-3 flex-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {steps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={
                idx === stepIdx
                  ? 'px-2.5 py-1 rounded-lg text-xs font-semibold bg-accent text-white shadow-panel transition-all duration-150'
                  : 'px-2.5 py-1 rounded-lg text-xs font-medium bg-panel text-ink-secondary border border-hairline hover:bg-subtle hover:border-strong hover:text-ink transition-all duration-150'
              }
            >
              {idx === 0 ? 'Setup' : `Step ${idx}`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <Button variant="secondary" size="xs" onClick={onAddStep}>
            <PlusIcon className="w-3.5 h-3.5" />
            <span>Step</span>
          </Button>
          <Button
            variant="danger"
            size="xs"
            disabled={steps.length <= 2 || stepIdx === 0}
            onClick={onDeleteStep}
          >
            Remove
          </Button>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-ink-muted">Step title</label>
        <input
          type="text"
          value={currentStep.title}
          onChange={(e) => onUpdateStep((s) => ({ ...s, title: e.target.value }))}
          placeholder="e.g., Backdoor Cut to Rim"
          className="w-full px-3 py-2 rounded-lg bg-panel border border-hairline text-[13px] text-ink placeholder:text-ink-muted focus:border-accent"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-ink-muted">Description</label>
        <textarea
          rows={2}
          value={currentStep.desc}
          onChange={(e) => onUpdateStep((s) => ({ ...s, desc: e.target.value }))}
          placeholder="Describe player reads and timing..."
          className="w-full px-3 py-2 rounded-lg bg-panel border border-hairline text-[13px] text-ink placeholder:text-ink-muted focus:border-accent leading-relaxed"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-ink-muted">
          Execution cues (one per line)
        </label>
        <textarea
          rows={2}
          value={(currentStep.cues || []).join('\n')}
          onChange={(e) => onUpdateStep((s) => ({ ...s, cues: e.target.value.split('\n') }))}
          placeholder={'Sell the top-side cut first\nDeliver bounce pass on the hip'}
          className="w-full px-3 py-2 rounded-lg bg-panel border border-hairline text-[13px] text-ink placeholder:text-ink-muted focus:border-accent leading-relaxed"
        />
      </div>
    </div>
  );
}
