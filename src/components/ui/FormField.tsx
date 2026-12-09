import { useState } from 'react';
import { evaluatePasswordStrength } from '../../helpers/formValidation';
import { AlertCircleIcon, EyeIcon, EyeOffIcon } from './FormIcons';
import { CheckIcon } from './Icons';

export function getFieldInputClass(hasError: boolean, extra = ''): string {
  const base =
    'w-full min-w-0 px-3 py-2 rounded-lg text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 transition-all';
  const tone = hasError
    ? 'bg-panel border border-defense focus:border-defense focus:ring-defense/20'
    : 'bg-subtle border border-hairline hover:border-strong focus:bg-panel focus:border-accent focus:ring-accent/20';
  return `${base} ${tone} ${extra}`.trim();
}

export function FieldError({ id, message }: { id: string; message?: string | null }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="flex items-start gap-1.5 text-xs font-medium text-defense-ink mt-1">
      <AlertCircleIcon className="w-3.5 h-3.5 shrink-0 mt-0.5 text-defense" />
      <span className="leading-snug">{message}</span>
    </p>
  );
}

export interface PasswordInputProps {
  id: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  autoComplete?: string;
  hasError?: boolean;
  ariaDescribedBy?: string;
  disabled?: boolean;
  inputClassName?: string;
}

export function PasswordInput({
  id,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  hasError = false,
  ariaDescribedBy,
  disabled = false,
  inputClassName = '',
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative min-w-0">
      <input
        id={id}
        name={name}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        aria-describedby={ariaDescribedBy}
        className={getFieldInputClass(hasError, `pr-10 ${inputClassName}`)}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        disabled={disabled}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-active transition-colors cursor-pointer disabled:opacity-40"
      >
        {visible ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
      </button>
    </div>
  );
}

const STRENGTH_BAR_TONES: Record<1 | 2 | 3 | 4, string> = {
  1: 'bg-defense',
  2: 'bg-accent',
  3: 'bg-success',
  4: 'bg-success',
};

export function PasswordStrengthMeter({ password }: { password: string }) {
  const { score, label, checks } = evaluatePasswordStrength(password);
  const activeBarClass = score > 0 ? STRENGTH_BAR_TONES[score as 1 | 2 | 3 | 4] : 'bg-subtle';

  return (
    <div className="space-y-1.5 pt-1" aria-live="polite">
      <div className="grid grid-cols-4 gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={`h-1 rounded-full transition-colors duration-200 ${
              score >= segment ? activeBarClass : 'bg-hairline'
            }`}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs">
        <span
          className={`font-medium ${
            score === 1 && !checks.minLength
              ? 'text-defense-ink'
              : score >= 3
                ? 'text-success'
                : 'text-ink-muted'
          }`}
        >
          {label}
        </span>
        <div className="flex items-center gap-2.5 text-xs text-ink-muted">
          <span className={`inline-flex items-center gap-1 ${checks.minLength ? 'text-ink font-medium' : ''}`}>
            {checks.minLength && <CheckIcon className="w-3 h-3 text-success" />}
            <span>8+ chars</span>
          </span>
          <span className={`inline-flex items-center gap-1 ${checks.hasNumber ? 'text-ink font-medium' : ''}`}>
            {checks.hasNumber && <CheckIcon className="w-3 h-3 text-success" />}
            <span>Number</span>
          </span>
        </div>
      </div>
    </div>
  );
}
