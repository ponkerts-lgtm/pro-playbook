import { ApiClientError } from '../services/apiClient';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmailField(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return 'Email address is required.';
  if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. coach@club.org).';
  return null;
}

export function validateRequiredText(raw: string, label: string, minLength = 1): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return `${label} is required.`;
  if (trimmed.length < minLength) {
    return `${label} must be at least ${minLength} characters.`;
  }
  return null;
}

export function validateNewPassword(password: string): string | null {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Use at least 8 characters.';
  if (password.length > 128) return 'Password must be 128 characters or fewer.';
  return null;
}

export function validatePasswordConfirmation(password: string, confirm: string): string | null {
  if (!confirm) return 'Please confirm your password.';
  if (password !== confirm) return 'Passwords do not match.';
  return null;
}

export interface PasswordStrengthResult {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  checks: {
    minLength: boolean;
    hasLetter: boolean;
    hasNumber: boolean;
    hasExtra: boolean;
  };
}

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const checks = {
    minLength: password.length >= 8,
    hasLetter: /[a-zA-Z]/.test(password),
    hasNumber: /\d/.test(password),
    hasExtra: password.length >= 12 || /[^a-zA-Z0-9]/.test(password),
  };

  if (!password) {
    return { score: 0, label: 'At least 8 characters', checks };
  }

  let score = 0;
  if (checks.minLength) score += 1;
  if (checks.hasLetter && checks.hasNumber) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (checks.hasExtra && checks.minLength) score += 1;

  const clamped = Math.max(1, Math.min(4, score)) as 1 | 2 | 3 | 4;
  const labels: Record<1 | 2 | 3 | 4, string> = {
    1: checks.minLength ? 'Fair password' : 'Too short',
    2: 'Good password',
    3: 'Strong password',
    4: 'Very strong password',
  };

  return { score: clamped, label: labels[clamped], checks };
}

export function extractApiErrors(
  err: unknown,
  fallbackMessage: string
): { formError: string; fieldErrors: Record<string, string> } {
  if (err instanceof ApiClientError) {
    const hasFields = Object.keys(err.fieldErrors).length > 0;
    return {
      formError: hasFields ? '' : err.message || fallbackMessage,
      fieldErrors: err.fieldErrors,
    };
  }
  return {
    formError: err instanceof Error ? err.message : fallbackMessage,
    fieldErrors: {},
  };
}
