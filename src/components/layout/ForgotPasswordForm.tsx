import React, { useState } from 'react';
import { apiClient, type PasswordResetRequestResponse } from '../../services/apiClient';
import {
  extractApiErrors,
  validateEmailField,
  validateNewPassword,
  validatePasswordConfirmation,
  validateRequiredText,
} from '../../helpers/formValidation';
import {
  Button,
  ChevronLeftIcon,
  FieldError,
  getFieldInputClass,
  PasswordInput,
  PasswordStrengthMeter,
} from '../ui';

export interface ForgotPasswordFormProps {
  initialEmail: string;
  onBackToSignIn: () => void;
  onResetComplete: (email: string, message: string) => void;
}

export function ForgotPasswordForm({
  initialEmail,
  onBackToSignIn,
  onResetComplete,
}: ForgotPasswordFormProps) {
  const [step, setStep] = useState<'request' | 'confirm'>('request');
  const [email, setEmail] = useState(initialEmail);
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [requestInfo, setRequestInfo] = useState<PasswordResetRequestResponse | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmailField(email);
    if (emailErr) {
      setFieldErrors({ email: emailErr });
      setFormError(null);
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});
    try {
      const res = await apiClient.forgotPassword(email.trim());
      setRequestInfo(res);
      setStep('confirm');
    } catch (err) {
      const parsed = extractApiErrors(err, 'Unable to start password recovery right now.');
      setFormError(parsed.formError || null);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const tokenErr = validateRequiredText(token, 'Recovery code', 6);
    const pwdErr = validateNewPassword(newPassword);
    const confirmErr = validatePasswordConfirmation(newPassword, confirmPassword);
    if (tokenErr) nextErrors.token = tokenErr;
    if (pwdErr) nextErrors.newPassword = pwdErr;
    if (confirmErr) nextErrors.confirmPassword = confirmErr;

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError(null);
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});
    try {
      const res = await apiClient.resetPassword({ token: token.trim(), newPassword });
      onResetComplete(email.trim(), res.message);
    } catch (err) {
      const parsed = extractApiErrors(err, 'Unable to reset password.');
      setFormError(parsed.formError || null);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 animate-content-in">
      <div className="space-y-1">
        <button
          type="button"
          onClick={onBackToSignIn}
          className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
        >
          <ChevronLeftIcon className="w-3.5 h-3.5" />
          <span>Back to sign in</span>
        </button>
        <h2 className="font-display text-base font-bold text-ink pt-1">
          {step === 'request' ? 'Reset your password' : 'Enter your recovery code'}
        </h2>
        <p className="text-xs text-ink-muted leading-relaxed">
          {step === 'request'
            ? 'Enter the email associated with your coaching workspace to generate a short-lived recovery code.'
            : 'Enter your recovery code and choose a new password. All existing sessions will be signed out.'}
        </p>
      </div>

      {formError && (
        <div
          role="alert"
          className="px-3 py-2.5 rounded-xl bg-defense-soft border border-defense/30 text-xs font-medium text-defense-ink"
        >
          {formError}
        </div>
      )}

      {step === 'request' ? (
        <form onSubmit={handleRequestCode} noValidate className="space-y-3.5">
          <div>
            <label htmlFor="reset-email-input" className="block text-xs font-semibold text-ink-muted mb-1.5">
              Account email
            </label>
            <input
              id="reset-email-input"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError('email');
              }}
              placeholder="coach@club.org"
              aria-invalid={Boolean(fieldErrors.email) || undefined}
              aria-describedby={fieldErrors.email ? 'reset-email-err' : undefined}
              className={getFieldInputClass(Boolean(fieldErrors.email))}
            />
            <FieldError id="reset-email-err" message={fieldErrors.email} />
          </div>

          <Button type="submit" variant="primary" size="md" disabled={submitting} className="w-full">
            {submitting ? 'Generating code...' : 'Send recovery code'}
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setFieldErrors({});
                setStep('confirm');
              }}
              className="text-xs font-medium text-accent-ink hover:underline cursor-pointer"
            >
              Already have a recovery code?
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleConfirmReset} noValidate className="space-y-3.5">
          {requestInfo && (
            <div className="px-3 py-2.5 rounded-xl bg-subtle border border-hairline text-xs text-ink-secondary space-y-2">
              <p className="leading-relaxed">{requestInfo.message}</p>
              {requestInfo.devResetCode && (
                <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-accent-soft border border-accent/30">
                  <div className="min-w-0">
                    <span className="block text-xs text-ink-muted">Local dev recovery code</span>
                    <code className="font-mono text-sm font-bold text-accent-ink tracking-wider">
                      {requestInfo.devResetCode}
                    </code>
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="xs"
                    onClick={() => {
                      setToken(requestInfo.devResetCode || '');
                      clearFieldError('token');
                    }}
                  >
                    Fill code
                  </Button>
                </div>
              )}
            </div>
          )}

          <div>
            <label htmlFor="reset-code-input" className="block text-xs font-semibold text-ink-muted mb-1.5">
              Recovery code
            </label>
            <input
              id="reset-code-input"
              type="text"
              autoComplete="one-time-code"
              value={token}
              onChange={(e) => {
                setToken(e.target.value.toUpperCase());
                clearFieldError('token');
              }}
              placeholder="XXXXX-XXXXX"
              aria-invalid={Boolean(fieldErrors.token) || undefined}
              aria-describedby={fieldErrors.token ? 'reset-code-err' : undefined}
              className={getFieldInputClass(Boolean(fieldErrors.token), 'font-mono tracking-wider uppercase')}
            />
            <FieldError id="reset-code-err" message={fieldErrors.token} />
          </div>

          <div>
            <label htmlFor="reset-new-password" className="block text-xs font-semibold text-ink-muted mb-1.5">
              New password
            </label>
            <PasswordInput
              id="reset-new-password"
              name="new-password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(val) => {
                setNewPassword(val);
                clearFieldError('newPassword');
              }}
              placeholder="At least 8 characters"
              hasError={Boolean(fieldErrors.newPassword)}
              ariaDescribedBy={fieldErrors.newPassword ? 'reset-new-pwd-err' : undefined}
            />
            <PasswordStrengthMeter password={newPassword} />
            <FieldError id="reset-new-pwd-err" message={fieldErrors.newPassword} />
          </div>

          <div>
            <label htmlFor="reset-confirm-password" className="block text-xs font-semibold text-ink-muted mb-1.5">
              Confirm new password
            </label>
            <PasswordInput
              id="reset-confirm-password"
              name="confirm-new-password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(val) => {
                setConfirmPassword(val);
                clearFieldError('confirmPassword');
              }}
              placeholder="Re-enter your new password"
              hasError={Boolean(fieldErrors.confirmPassword)}
              ariaDescribedBy={fieldErrors.confirmPassword ? 'reset-confirm-pwd-err' : undefined}
            />
            <FieldError id="reset-confirm-pwd-err" message={fieldErrors.confirmPassword} />
          </div>

          <Button type="submit" variant="primary" size="md" disabled={submitting} className="w-full">
            {submitting ? 'Updating password...' : 'Update password'}
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setStep('request');
                setFormError(null);
                setFieldErrors({});
              }}
              className="text-xs font-medium text-ink-muted hover:text-ink hover:underline cursor-pointer"
            >
              Request a different code
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
