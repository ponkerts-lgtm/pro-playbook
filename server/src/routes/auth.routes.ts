import { Router, type CookieOptions, type RequestHandler, type Response } from 'express';
import type { DatabaseClient } from '../db/types.js';
import type { AppConfig } from '../lib/config.js';
import { UnauthorizedError } from '../lib/errors.js';
import { SESSION_COOKIE_NAME } from '../middleware/auth.middleware.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import {
  loginSchema,
  registerSchema,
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

  return router;
}
