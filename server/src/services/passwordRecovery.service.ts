import type { DatabaseClient } from '../db/types.js';
import {
  generateRecoveryCode,
  hashPassword,
  hashRecoveryCode,
  verifyPassword,
} from '../lib/crypto.js';
import { BadRequestError, UnauthorizedError } from '../lib/errors.js';
import { createUuidV7 } from '../lib/ids.js';
import { logJson } from '../lib/logger.js';
import {
  deleteSessionsByUserId,
  findUserByEmail,
  findUserById,
  updateUserPasswordHash,
} from '../repositories/auth.repo.js';
import {
  consumePasswordResetToken,
  findActivePasswordResetToken,
  insertPasswordResetToken,
  invalidateUnusedResetTokens,
} from '../repositories/passwordReset.repo.js';
import type {
  ChangePasswordInput,
  ForgotPasswordInput,
  ResetPasswordInput,
} from '../schemas/auth.schemas.js';

export interface PasswordResetRequestResult {
  message: string;
  expiresInMinutes: number;
  deliveryMode: 'inline' | 'email';
  devResetCode?: string;
}

export async function requestPasswordReset(
  db: DatabaseClient,
  input: ForgotPasswordInput,
  options: { ttlMinutes: number; allowInlineCode: boolean }
): Promise<PasswordResetRequestResult> {
  const baseResponse: PasswordResetRequestResult = {
    message:
      'If an account matches that email, a password recovery code has been prepared and expires shortly.',
    expiresInMinutes: options.ttlMinutes,
    deliveryMode: options.allowInlineCode ? 'inline' : 'email',
  };

  const user = await findUserByEmail(db, input.email);
  if (!user) {
    return baseResponse;
  }

  const now = new Date();
  const nowIso = now.toISOString();
  const expiresAt = new Date(now.getTime() + options.ttlMinutes * 60_000).toISOString();
  const rawCode = generateRecoveryCode();
  const tokenHash = hashRecoveryCode(rawCode);
  const resetId = createUuidV7();

  await db.transaction(async (tx) => {
    await invalidateUnusedResetTokens(tx, user.id, nowIso);
    await insertPasswordResetToken(tx, {
      id: resetId,
      userId: user.id,
      tokenHash,
      expiresAt,
    });
  });

  logJson('info', 'password_reset_issued', {
    user_id: user.id,
    expires_at: expiresAt,
    delivery_mode: baseResponse.deliveryMode,
  });

  if (options.allowInlineCode) {
    return { ...baseResponse, devResetCode: rawCode };
  }
  return baseResponse;
}

export async function resetPasswordWithToken(
  db: DatabaseClient,
  input: ResetPasswordInput
): Promise<void> {
  const nowIso = new Date().toISOString();
  const tokenHash = hashRecoveryCode(input.token);
  const tokenRow = await findActivePasswordResetToken(db, tokenHash, nowIso);
  if (!tokenRow) {
    throw new BadRequestError('Recovery code is invalid or has expired. Please request a new code.');
  }

  const newPasswordHash = hashPassword(input.newPassword);

  await db.transaction(async (tx) => {
    const consumed = await consumePasswordResetToken(tx, tokenRow.id, nowIso);
    if (!consumed) {
      throw new BadRequestError('This recovery code has already been used. Request a new code.');
    }

    await updateUserPasswordHash(tx, tokenRow.user_id, newPasswordHash);
    await deleteSessionsByUserId(tx, tokenRow.user_id);
  });

  logJson('info', 'password_reset_completed', { user_id: tokenRow.user_id });
}

export async function changeUserPassword(
  db: DatabaseClient,
  userId: string,
  currentSessionId: string,
  input: ChangePasswordInput
): Promise<void> {
  const user = await findUserById(db, userId);
  if (!user) {
    throw new UnauthorizedError();
  }

  if (!verifyPassword(input.currentPassword, user.password_hash)) {
    throw new UnauthorizedError('Current password is incorrect');
  }

  const newPasswordHash = hashPassword(input.newPassword);

  await db.transaction(async (tx) => {
    await updateUserPasswordHash(tx, userId, newPasswordHash);
    await deleteSessionsByUserId(tx, userId, currentSessionId);
  });

  logJson('info', 'password_changed', { user_id: userId });
}
