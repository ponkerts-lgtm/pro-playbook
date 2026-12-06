import React from 'react';

export interface SegmentedOption<T extends string | number> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface SegmentedControlProps<T extends string | number> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  fullWidth?: boolean;
  mono?: boolean;
  className?: string;
}

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
  fullWidth = false,
  mono = false,
  className = '',
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`${
        fullWidth ? 'flex w-full flex-wrap' : 'inline-flex items-center'
      } min-w-0 max-w-full p-1 rounded-xl bg-subtle border border-hairline gap-0.5 ${className}`}
    >
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.value)}
            className={`${
              fullWidth ? 'flex-auto' : ''
            } px-2 sm:px-2.5 py-1.5 rounded-lg text-xs transition-all duration-150 flex items-center justify-center gap-1 whitespace-nowrap border active:scale-[0.98] ${
              mono ? 'font-mono tabular-nums' : ''
            } ${
              isActive
                ? 'bg-panel text-ink font-semibold border-hairline shadow-panel'
                : 'bg-transparent border-transparent font-medium text-ink-secondary hover:text-ink hover:bg-panel'
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
