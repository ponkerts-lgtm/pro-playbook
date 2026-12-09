import { Router, type CookieOptions, type RequestHandler, type Response } from 'express';
import type { DatabaseClient } from '../db/types.js';
import type { AppConfig } from '../lib/config.js';
import { UnauthorizedError } from '../lib/errors.js';
import { SESSION_COOKIE_NAME } from '../middleware/auth.middleware.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  updatePreferencesSchema,
} from '../schemas/auth.schemas.js';
import { parseWithSchema } from '../schemas/validate.js';
import {
  getUserSessionSummary,
  keepSessionAlive,
  loginUser,
  logoutSession,
  registerUser,
  saveUserPreferences,
  type SessionPolicyConfig,
} from '../services/auth.service.js';
import {
  changeUserPassword,
  requestPasswordReset,
  resetPasswordWithToken,
} from '../services/passwordRecovery.service.js';

function setSessionCookie(
  res: Response,
  token: string,
  expiresAt: Date,
  rememberMe: boolean,
  config: AppConfig
): void {
  const options: CookieOptions = {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.COOKIE_SECURE || config.NODE_ENV === 'production',
    path: '/',
  };
  if (rememberMe) {
    options.expires = expiresAt;
  }
  res.cookie(SESSION_COOKIE_NAME, token, options);
}

export function createAuthRouter(
  db: DatabaseClient,
  config: AppConfig,
  requireAuth: RequestHandler
): Router {
  const router = Router();
  const authRateLimiter = createRateLimiter({
    windowMs: 15 * 60_000,
    maxRequests: 25,
    message: 'Too many authentication attempts. Please try again in a few minutes.',
  });
  const resetRateLimiter = createRateLimiter({
    windowMs: 15 * 60_000,
    maxRequests: 10,
    message: 'Too many password recovery attempts. Please wait a few minutes and try again.',
  });
  const allowInlineResetCode =
    config.ALLOW_INLINE_RESET_CODE !== undefined
      ? config.ALLOW_INLINE_RESET_CODE
      : config.NODE_ENV !== 'production';
  const policy: SessionPolicyConfig = {
    rememberTtlDays: config.SESSION_TTL_DAYS,
    shortTtlHours: config.SESSION_SHORT_TTL_HOURS,
    idleTimeoutMinutes: config.SESSION_IDLE_TIMEOUT_MINUTES,
  };

  router.post('/register', authRateLimiter, async (req, res) => {
    const input = parseWithSchema(registerSchema, req.body);
    const result = await registerUser(db, input, policy);
    setSessionCookie(res, result.sessionToken, result.expiresAt, result.rememberMe, config);
    res.status(201).json({
      user: result.user,
      organizations: result.organizations,
      activeOrganizationId: result.activeOrganizationId,
      session: result.session,
    });
  });

  router.post('/login', authRateLimiter, async (req, res) => {
    const input = parseWithSchema(loginSchema, req.body);
    const result = await loginUser(db, input, policy);
    setSessionCookie(res, result.sessionToken, result.expiresAt, result.rememberMe, config);
    res.json({
      user: result.user,
      organizations: result.organizations,
      activeOrganizationId: result.activeOrganizationId,
      session: result.session,
    });
  });

  router.post('/logout', requireAuth, async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    await logoutSession(db, req.auth.sessionId);
    res.clearCookie(SESSION_COOKIE_NAME, { path: '/' });
    res.status(204).send();
  });

  router.post('/keep-alive', requireAuth, async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const session = await keepSessionAlive(
      db,
      req.auth.sessionId,
      config.SESSION_IDLE_TIMEOUT_MINUTES
    );
    res.json({ session });
  });

  router.get('/me', requireAuth, async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const summary = await getUserSessionSummary(
      db,
      req.auth.user.id,
      req.auth.activeOrganizationId
    );
    res.json({
      ...summary,
      session: req.auth.session,
    });
  });

  router.patch('/preferences', requireAuth, async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const input = parseWithSchema(updatePreferencesSchema, req.body);
    const user = await saveUserPreferences(db, req.auth.user.id, input);
    res.json({ user });
  });

  router.post('/forgot-password', resetRateLimiter, async (req, res) => {
    const input = parseWithSchema(forgotPasswordSchema, req.body);
    const result = await requestPasswordReset(db, input, {
      ttlMinutes: config.PASSWORD_RESET_TTL_MINUTES,
      allowInlineCode: allowInlineResetCode,
    });
    res.json(result);
  });

  router.post('/reset-password', resetRateLimiter, async (req, res) => {
    const input = parseWithSchema(resetPasswordSchema, req.body);
    await resetPasswordWithToken(db, input);
    res.clearCookie(SESSION_COOKIE_NAME, { path: '/' });
    res.json({
      message: 'Your password has been updated. Please sign in with your new password.',
    });
  });

  router.post('/change-password', requireAuth, async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const input = parseWithSchema(changePasswordSchema, req.body);
    await changeUserPassword(db, req.auth.user.id, req.auth.sessionId, input);
    res.json({
      message: 'Password updated. Other active sessions have been signed out.',
    });
  });

  return router;
}
