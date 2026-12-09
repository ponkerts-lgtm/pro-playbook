import React, { useState } from 'react';
import {
  extractApiErrors,
  validateEmailField,
  validateNewPassword,
  validatePasswordConfirmation,
  validateRequiredText,
} from '../../helpers/formValidation';
import {
  Button,
  FieldError,
  getFieldInputClass,
  PasswordInput,
  PasswordStrengthMeter,
  SegmentedControl,
} from '../ui';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { ConfirmPasswordField, RegisterProfileFields } from './RegisterFields';

type AuthMode = 'login' | 'register';

const AUTH_MODE_OPTIONS: ReadonlyArray<{ value: AuthMode; label: string }> = [
  { value: 'login', label: 'Sign in' },
  { value: 'register', label: 'Create account' },
];

export interface AuthFormProps {
  loading: boolean;
  onLogin: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  onRegister: (params: {
    email: string;
    password: string;
    displayName: string;
    teamName?: string;
    rememberMe: boolean;
  }) => Promise<void>;
  onSuccess?: () => void;
}

export function AuthForm({ loading, onLogin, onRegister, onSuccess }: AuthFormProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const isRegister = mode === 'register';
  const email = isRegister ? registerEmail : loginEmail;
  const password = isRegister ? registerPassword : loginPassword;
  const setEmail = isRegister ? setRegisterEmail : setLoginEmail;
  const setPassword = isRegister ? setRegisterPassword : setLoginPassword;

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  if (forgotOpen) {
    return (
      <ForgotPasswordForm
        initialEmail={loginEmail}
        onBackToSignIn={() => setForgotOpen(false)}
        onResetComplete={(recoveredEmail, message) => {
          setLoginEmail(recoveredEmail);
          setLoginPassword('');
          setMode('login');
          setForgotOpen(false);
          setFormError(null);
          setFieldErrors({});
          setSuccessNotice(message);
        }}
      />
    );
  }

  const validateClientFields = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    const emailErr = validateEmailField(email);
    if (emailErr) errors.email = emailErr;

    if (!isRegister) {
      if (!loginPassword) errors.password = 'Enter your password.';
      return errors;
    }

    const nameErr = validateRequiredText(displayName, 'Your name');
    if (nameErr) errors.displayName = nameErr;
    const pwdErr = validateNewPassword(registerPassword);
    if (pwdErr) errors.password = pwdErr;
    const confirmErr = validatePasswordConfirmation(registerPassword, confirmPassword);
    if (confirmErr) errors.confirmPassword = confirmErr;
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessNotice(null);
    const clientErrors = validateClientFields();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormError(null);
      return;
    }

    setFormError(null);
    setFieldErrors({});
    try {
      if (mode === 'login') {
        await onLogin(loginEmail.trim(), loginPassword, rememberMe);
      } else {
        await onRegister({
          email: registerEmail.trim(),
          password: registerPassword,
          displayName: displayName.trim(),
          teamName: teamName.trim() || undefined,
          rememberMe,
        });
      }
      onSuccess?.();
    } catch (err) {
      const parsed = extractApiErrors(err, 'Unable to authenticate. Please try again.');
      setFormError(parsed.formError || null);
      setFieldErrors(parsed.fieldErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <SegmentedControl
        options={AUTH_MODE_OPTIONS}
        value={mode}
        onChange={(next) => {
          setMode(next);
          setFormError(null);
          setSuccessNotice(null);
          setFieldErrors({});
        }}
        ariaLabel="Authentication mode"
        fullWidth
      />

      {successNotice && (
        <div
          role="status"
          className="px-3 py-2.5 rounded-xl bg-success-soft border border-success/30 text-xs font-medium text-ink"
        >
          {successNotice}
        </div>
      )}

      {formError && (
        <div
          role="alert"
          className="px-3 py-2.5 rounded-xl bg-defense-soft border border-defense/30 text-xs font-medium text-defense-ink"
        >
          {formError}
        </div>
      )}

      {isRegister && (
        <RegisterProfileFields
          displayName={displayName}
          teamName={teamName}
          fieldErrors={fieldErrors}
          onChangeDisplayName={(val) => {
            setDisplayName(val);
            clearFieldError('displayName');
          }}
          onChangeTeamName={(val) => {
            setTeamName(val);
            clearFieldError('teamName');
          }}
        />
      )}

      <div>
        <label htmlFor={`${mode}-email-input`} className="block text-xs font-semibold text-ink-muted mb-1.5">
          Email
        </label>
        <input
          key={`${mode}-email`}
          id={`${mode}-email-input`}
          name={`${mode}-email`}
          type="email"
          autoComplete={isRegister ? 'off' : 'email'}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearFieldError('email');
          }}
          placeholder="coach@club.org"
          aria-invalid={Boolean(fieldErrors.email) || undefined}
          aria-describedby={fieldErrors.email ? `${mode}-email-err` : undefined}
          className={getFieldInputClass(Boolean(fieldErrors.email))}
        />
        <FieldError id={`${mode}-email-err`} message={fieldErrors.email} />
      </div>

      <div>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <label htmlFor={`${mode}-password-input`} className="text-xs font-semibold text-ink-muted">
            Password
          </label>
          {!isRegister && (
            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setFieldErrors({});
                setForgotOpen(true);
              }}
              className="text-xs font-medium text-accent-ink hover:underline cursor-pointer"
            >
              Forgot password?
            </button>
          )}
        </div>
        <PasswordInput
          key={`${mode}-password`}
          id={`${mode}-password-input`}
          name={`${mode}-password`}
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          value={password}
          onChange={(val) => {
            setPassword(val);
            clearFieldError('password');
          }}
          placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'}
          hasError={Boolean(fieldErrors.password)}
          ariaDescribedBy={fieldErrors.password ? `${mode}-password-err` : undefined}
        />
        {isRegister && <PasswordStrengthMeter password={registerPassword} />}
        <FieldError id={`${mode}-password-err`} message={fieldErrors.password} />
      </div>

      {isRegister && (
        <ConfirmPasswordField
          value={confirmPassword}
          error={fieldErrors.confirmPassword}
          onChange={(val) => {
            setConfirmPassword(val);
            clearFieldError('confirmPassword');
          }}
        />
      )}

      <label className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl bg-subtle border border-hairline hover:border-strong transition-colors cursor-pointer">
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded border-strong accent-[var(--accent)] cursor-pointer shrink-0"
        />
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-ink">
            Keep me signed in (30 days)
          </span>
          <span className="block text-xs text-ink-muted mt-0.5 leading-snug">
            Leave unchecked on shared devices (30-minute inactivity timeout).
          </span>
        </span>
      </label>

      <div className="pt-1">
        <Button type="submit" variant="primary" size="md" disabled={loading} className="w-full">
          {loading
            ? 'Connecting...'
            : isRegister
              ? 'Create team workspace'
              : 'Sign in to studio'}
        </Button>
      </div>
    </form>
  );
}
