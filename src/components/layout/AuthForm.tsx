import React, { useState } from 'react';
import { Button, SegmentedControl } from '../ui';

type AuthMode = 'login' | 'register';

const AUTH_MODE_OPTIONS: ReadonlyArray<{ value: AuthMode; label: string }> = [
  { value: 'login', label: 'Sign in' },
  { value: 'register', label: 'Create account' },
];

const INPUT_CLASS =
  'w-full min-w-0 px-3 py-2 rounded-lg bg-subtle border border-hairline text-sm text-ink placeholder:text-ink-muted hover:border-strong focus:bg-panel focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all';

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
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isRegister = mode === 'register';
  const email = isRegister ? registerEmail : loginEmail;
  const password = isRegister ? registerPassword : loginPassword;
  const setEmail = isRegister ? setRegisterEmail : setLoginEmail;
  const setPassword = isRegister ? setRegisterPassword : setLoginPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (mode === 'login') {
        await onLogin(loginEmail, loginPassword, rememberMe);
      } else {
        await onRegister({
          email: registerEmail,
          password: registerPassword,
          displayName,
          teamName: teamName.trim() || undefined,
          rememberMe,
        });
      }
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to authenticate');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SegmentedControl
        options={AUTH_MODE_OPTIONS}
        value={mode}
        onChange={(next) => {
          setMode(next);
          setError(null);
        }}
        ariaLabel="Authentication mode"
        fullWidth
      />

      {error && (
        <div
          role="alert"
          className="px-3 py-2.5 rounded-xl bg-defense-soft border border-defense/30 text-xs font-medium text-defense-ink"
        >
          {error}
        </div>
      )}

      {isRegister && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block space-y-1.5 min-w-0">
            <span className="block text-xs font-semibold text-ink-muted">Your name</span>
            <input
              type="text"
              required
              autoComplete="name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Coach Carter"
              className={INPUT_CLASS}
            />
          </label>
          <label className="block space-y-1.5 min-w-0">
            <span className="block text-xs font-semibold text-ink-muted">Team name</span>
            <input
              type="text"
              autoComplete="organization"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Varsity Squad"
              className={INPUT_CLASS}
            />
          </label>
        </div>
      )}

      <label className="block space-y-1.5">
        <span className="block text-xs font-semibold text-ink-muted">Email</span>
        <input
          key={`${mode}-email`}
          name={`${mode}-email`}
          type="email"
          required
          autoComplete={isRegister ? 'off' : 'email'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="coach@club.org"
          className={INPUT_CLASS}
        />
      </label>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={`${mode}-password-input`} className="text-xs font-semibold text-ink-muted">
            Password
          </label>
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        <input
          key={`${mode}-password`}
          id={`${mode}-password-input`}
          name={`${mode}-password`}
          type={showPassword ? 'text' : 'password'}
          required
          minLength={isRegister ? 8 : 1}
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'}
          className={INPUT_CLASS}
        />
      </div>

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
