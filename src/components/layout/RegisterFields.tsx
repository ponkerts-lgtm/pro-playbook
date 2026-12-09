import { FieldError, getFieldInputClass, PasswordInput } from '../ui';

export interface RegisterProfileFieldsProps {
  displayName: string;
  teamName: string;
  fieldErrors: Record<string, string>;
  onChangeDisplayName: (value: string) => void;
  onChangeTeamName: (value: string) => void;
}

export function RegisterProfileFields({
  displayName,
  teamName,
  fieldErrors,
  onChangeDisplayName,
  onChangeTeamName,
}: RegisterProfileFieldsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="min-w-0">
        <label htmlFor="register-name" className="block text-xs font-semibold text-ink-muted mb-1.5">
          Your name
        </label>
        <input
          id="register-name"
          type="text"
          autoComplete="name"
          value={displayName}
          onChange={(e) => onChangeDisplayName(e.target.value)}
          placeholder="Coach Carter"
          aria-invalid={Boolean(fieldErrors.displayName) || undefined}
          aria-describedby={fieldErrors.displayName ? 'register-name-err' : undefined}
          className={getFieldInputClass(Boolean(fieldErrors.displayName))}
        />
        <FieldError id="register-name-err" message={fieldErrors.displayName} />
      </div>
      <div className="min-w-0">
        <label htmlFor="register-team" className="block text-xs font-semibold text-ink-muted mb-1.5">
          Team name <span className="font-normal">(optional)</span>
        </label>
        <input
          id="register-team"
          type="text"
          autoComplete="organization"
          value={teamName}
          onChange={(e) => onChangeTeamName(e.target.value)}
          placeholder="Varsity Squad"
          aria-invalid={Boolean(fieldErrors.teamName) || undefined}
          aria-describedby={fieldErrors.teamName ? 'register-team-err' : undefined}
          className={getFieldInputClass(Boolean(fieldErrors.teamName))}
        />
        <FieldError id="register-team-err" message={fieldErrors.teamName} />
      </div>
    </div>
  );
}

export function ConfirmPasswordField({
  value,
  error,
  onChange,
}: {
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor="register-confirm-password"
        className="block text-xs font-semibold text-ink-muted mb-1.5"
      >
        Confirm password
      </label>
      <PasswordInput
        id="register-confirm-password"
        name="confirm-password"
        autoComplete="new-password"
        value={value}
        onChange={onChange}
        placeholder="Re-enter your password"
        hasError={Boolean(error)}
        ariaDescribedBy={error ? 'register-confirm-err' : undefined}
      />
      <FieldError id="register-confirm-err" message={error} />
    </div>
  );
}
