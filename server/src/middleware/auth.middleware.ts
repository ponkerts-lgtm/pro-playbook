import type { NextFunction, Request, Response } from 'express';
import type { DatabaseClient } from '../db/types.js';
import type { AppConfig } from '../lib/config.js';
import { AppError, UnauthorizedError } from '../lib/errors.js';
import {
  authenticateSessionToken,
  type PublicUser,
  type SessionMetadata,
} from '../services/auth.service.js';

export const SESSION_COOKIE_NAME = 'pcp_session';

export interface AuthContext {
  user: PublicUser;
  sessionId: string;
  activeOrganizationId: string | null;
  session: SessionMetadata;
}

declare module 'express-serve-static-core' {
  interface Request {
    auth?: AuthContext;
  }
}

function extractSessionToken(req: Request): string | null {
  const cookieToken = req.cookies?.[SESSION_COOKIE_NAME];
  if (typeof cookieToken === 'string' && cookieToken.length > 0) {
    return cookieToken;
  }

  const authHeader = req.header('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    if (bearer.length > 0) return bearer;
  }
  return null;
}

export function createRequireAuth(
  db: DatabaseClient,
  config: Pick<AppConfig, 'SESSION_IDLE_TIMEOUT_MINUTES'>
) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const token = extractSessionToken(req);
    if (!token) {
      next(new UnauthorizedError('Authentication required'));
      return;
    }

    const result = await authenticateSessionToken(
      db,
      token,
      config.SESSION_IDLE_TIMEOUT_MINUTES
    );
    if (!result) {
      next(new UnauthorizedError('Session expired or invalid'));
      return;
    }

    if (result.expired) {
      res.clearCookie(SESSION_COOKIE_NAME, { path: '/' });
      next(
        new AppError(
          401,
          'SESSION_EXPIRED',
          'Your session timed out due to inactivity. Please sign in again.'
        )
      );
      return;
    }

    req.auth = {
      user: result.user,
      sessionId: result.sessionId,
      activeOrganizationId: result.activeOrganizationId,
      session: result.session,
    };
    next();
  };
}
