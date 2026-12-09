import React, { useState } from 'react';
import type { CloudSessionMeta, CloudUser } from '../../services/apiClient';
import {
  extractApiErrors,
  validateNewPassword,
  validatePasswordConfirmation,
} from '../../helpers/formValidation';
import {
  Button,
  FieldError,
  PasswordInput,
  PasswordStrengthMeter,
  ShieldIcon,
} from '../ui';

export interface AccountSecurityPanelProps {
  user: CloudUser;
  session: CloudSessionMeta | null;
  onChangePassword: (currentPassword: string, newPassword: string) => Promise<string>;
}

export function AccountSecurityPanel({
  user,
  session,
  onChangePassword,
}: AccountSecurityPanelProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    const errors: Record<string, string> = {};
    if (!currentPassword) errors.currentPassword = 'Enter your current password.';
    const newErr = validateNewPassword(newPassword);
    if (newErr) errors.newPassword = newErr;
    if (!newErr && currentPassword && newPassword === currentPassword) {
      errors.newPassword = 'New password must differ from your current password.';
    }
    const confirmErr = validatePasswordConfirmation(newPassword, confirmPassword);
    if (confirmErr) errors.confirmPassword = confirmErr;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError(null);
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});
    try {
      const message = await onChangePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccessMsg(message);
    } catch (err) {
      const parsed = extractApiErrors(err, 'Unable to update password.');
      setFormError(parsed.formError || null);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  };

  const sessionSummary = session?.rememberMe
    ? 'Remembered device (30-day session)'
    : `Auto-lock after ${session?.idleTimeoutMinutes ?? 30} min idle`;

  return (
    <div className="space-y-4 animate-content-in">
      <div className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl bg-subtle border border-hairline">
        <ShieldIcon className="w-4 h-4 text-accent-ink shrink-0 mt-0.5" />
        <div className="min-w-0 text-xs space-y-0.5">
          <div className="font-semibold text-ink">{sessionSummary}</div>
          <div className="text-ink-muted truncate">Signed in as {user.email}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <div className="text-xs font-semibold text-ink-muted">Change password</div>

        {successMsg && (
          <div
            role="status"
            className="px-3 py-2 rounded-lg bg-success-soft border border-success/30 text-xs font-medium text-ink"
          >
            {successMsg}
          </div>
        )}

        {formError && (
          <div
            role="alert"
            className="px-3 py-2 rounded-lg bg-defense-soft border border-defense/30 text-xs font-medium text-defense-ink"
          >
            {formError}
          </div>
        )}

        <div>
          <label htmlFor="sec-current-pwd" className="block text-xs font-medium text-ink-muted mb-1">
            Current password
          </label>
          <PasswordInput
            id="sec-current-pwd"
            name="current-password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(val) => {
              setCurrentPassword(val);
              clearFieldError('currentPassword');
            }}
            placeholder="Enter current password"
            hasError={Boolean(fieldErrors.currentPassword)}
            ariaDescribedBy={fieldErrors.currentPassword ? 'sec-current-err' : undefined}
            inputClassName="text-xs sm:text-sm"
          />
          <FieldError id="sec-current-err" message={fieldErrors.currentPassword} />
        </div>

        <div>
          <label htmlFor="sec-new-pwd" className="block text-xs font-medium text-ink-muted mb-1">
            New password
          </label>
          <PasswordInput
            id="sec-new-pwd"
            name="new-password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(val) => {
              setNewPassword(val);
              clearFieldError('newPassword');
            }}
            placeholder="At least 8 characters"
            hasError={Boolean(fieldErrors.newPassword)}
            ariaDescribedBy={fieldErrors.newPassword ? 'sec-new-err' : undefined}
            inputClassName="text-xs sm:text-sm"
          />
          <PasswordStrengthMeter password={newPassword} />
          <FieldError id="sec-new-err" message={fieldErrors.newPassword} />
        </div>

        <div>
          <label htmlFor="sec-confirm-pwd" className="block text-xs font-medium text-ink-muted mb-1">
            Confirm new password
          </label>
          <PasswordInput
            id="sec-confirm-pwd"
            name="confirm-new-password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(val) => {
              setConfirmPassword(val);
              clearFieldError('confirmPassword');
            }}
            placeholder="Re-enter new password"
            hasError={Boolean(fieldErrors.confirmPassword)}
            ariaDescribedBy={fieldErrors.confirmPassword ? 'sec-confirm-err' : undefined}
            inputClassName="text-xs sm:text-sm"
          />
          <FieldError id="sec-confirm-err" message={fieldErrors.confirmPassword} />
        </div>

        <Button type="submit" variant="primary" size="sm" disabled={submitting} className="w-full">
          {submitting ? 'Updating password...' : 'Update password'}
        </Button>
      </form>
    </div>
  );
}
