export interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  signal?: 'offense' | 'defense';
  className?: string;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  signal = 'offense',
  className = '',
}: ToggleSwitchProps) {
  const trackActive = signal === 'defense' ? 'bg-defense' : 'bg-accent';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-subtle active:bg-active text-left group select-none transition-colors duration-150 ${className}`}
    >
      <div className="min-w-0">
        <div className="text-[13px] font-medium text-ink transition-colors">{label}</div>
        {description && <div className="text-xs text-ink-muted mt-0.5">{description}</div>}
      </div>

      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-150 ${
          checked ? trackActive : 'bg-active group-hover:bg-ink-muted/35'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-150 ${
            checked ? 'translate-x-[18px]' : 'translate-x-[3px]'
          }`}
        />
      </span>
    </button>
  );
}
