import type React from 'react';
import type { CounterPerspective, CourtMode } from '../../types/playbook';
import { COURT_MODES } from '../../constants/court';
import { FieldError, getFieldInputClass, SegmentedControl } from '../ui';

export interface BuilderMetaFormProps {
  isPlayMode: boolean;
  courtMode: CourtMode;
  onCourtModeChange: (mode: CourtMode) => void;
  perspective: CounterPerspective;
  onPerspectiveChange: (perspective: CounterPerspective) => void;
  name: string;
  nameError?: string | null;
  nameInputRef?: React.RefObject<HTMLInputElement>;
  onNameChange: (val: string) => void;
  secondaryText: string;
  onSecondaryTextChange: (val: string) => void;
  whyItWorks: string;
  onWhyItWorksChange: (val: string) => void;
}

export function BuilderMetaForm({
  isPlayMode,
  courtMode,
  onCourtModeChange,
  perspective,
  onPerspectiveChange,
  name,
  nameError,
  nameInputRef,
  onNameChange,
  secondaryText,
  onSecondaryTextChange,
  whyItWorks,
  onWhyItWorksChange,
}: BuilderMetaFormProps) {
  return (
    <div className="space-y-3.5">
      {isPlayMode ? (
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-ink-muted">Court mode</label>
          <SegmentedControl
            options={COURT_MODES}
            value={courtMode}
            onChange={onCourtModeChange}
            ariaLabel="Play court mode"
            fullWidth
          />
        </div>
      ) : (
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-ink-muted">Counter type</label>
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onPerspectiveChange('offense')}
              aria-pressed={perspective === 'offense'}
              className={`px-3.5 py-2.5 rounded-xl border text-left transition-all duration-150 ${
                perspective === 'offense'
                  ? 'bg-accent-soft border-accent/50 text-ink shadow-panel'
                  : 'bg-subtle border-hairline text-ink-secondary hover:bg-active hover:border-strong hover:text-ink'
              }`}
            >
              <div
                className={`text-[13px] font-semibold ${
                  perspective === 'offense' ? 'text-accent-ink' : 'text-ink'
                }`}
              >
                Offensive Counter
              </div>
              <div className="text-xs text-ink-secondary mt-0.5">Beat defensive adjustment</div>
            </button>

            <button
              type="button"
              onClick={() => onPerspectiveChange('defense')}
              aria-pressed={perspective === 'defense'}
              className={`px-3.5 py-2.5 rounded-xl border text-left transition-all duration-150 ${
                perspective === 'defense'
                  ? 'bg-defense-soft border-defense/50 text-ink shadow-panel'
                  : 'bg-subtle border-hairline text-ink-secondary hover:bg-active hover:border-strong hover:text-ink'
              }`}
            >
              <div
                className={`text-[13px] font-semibold ${
                  perspective === 'defense' ? 'text-defense-ink' : 'text-ink'
                }`}
              >
                Defensive Breaker
              </div>
              <div className="text-xs text-ink-secondary mt-0.5">Disrupt or blow up the set</div>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5 min-w-0">
          <label htmlFor="builder-name-input" className="block text-xs font-semibold text-ink-muted">
            {isPlayMode ? 'Play name' : 'Counter name'}{' '}
            <span className="text-accent-ink" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={nameInputRef}
            id="builder-name-input"
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder={isPlayMode ? 'e.g., Horns Quick Rip' : 'e.g., Backdoor vs. Top-Lock'}
            aria-invalid={Boolean(nameError) || undefined}
            aria-describedby={nameError ? 'builder-name-err' : undefined}
            className={getFieldInputClass(Boolean(nameError), 'text-[13px]')}
          />
          <FieldError id="builder-name-err" message={nameError} />
        </div>

        <div className="space-y-1.5 min-w-0">
          <label htmlFor="builder-secondary-input" className="block text-xs font-semibold text-ink-muted">
            {isPlayMode ? 'Category' : 'Defensive trigger'}
          </label>
          <input
            id="builder-secondary-input"
            type="text"
            value={secondaryText}
            onChange={(e) => onSecondaryTextChange(e.target.value)}
            placeholder={
              isPlayMode ? 'e.g., ATO, BLOB, Motion' : 'e.g., When X2 denies wing entry'
            }
            className={getFieldInputClass(false, 'text-[13px]')}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-ink-muted">
          {isPlayMode ? 'Why it works' : 'Coaching key'}
        </label>
        <textarea
          rows={2}
          value={whyItWorks}
          onChange={(e) => onWhyItWorksChange(e.target.value)}
          placeholder="Explain the spacing advantage or primary read..."
          className="w-full px-3 py-2 rounded-lg bg-subtle border border-hairline text-[13px] text-ink placeholder:text-ink-muted focus:bg-panel focus:border-accent leading-relaxed"
        />
      </div>
    </div>
  );
}
