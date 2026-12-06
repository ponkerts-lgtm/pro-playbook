import type { DatabaseClient } from '../db/types.js';
import { hashSessionToken } from '../lib/crypto.js';
import { UnauthorizedError } from '../lib/errors.js';
import {
  deleteSessionById,
  findSessionById,
  findUserById,
  findValidSession,
  touchSessionActivity,
  type UserRow,
} from '../repositories/auth.repo.js';

export interface PublicUser {
  id: string;
  email: string;
  displayName: string;
  uiThemePreference: 'system' | 'light' | 'dark';
  uiAccent: 'orange' | 'navy' | 'emerald' | 'crimson' | 'gold';
  createdAt: string;
}

export interface SessionPolicyConfig {
  rememberTtlDays: number;
  shortTtlHours: number;
  idleTimeoutMinutes: number;
}

export interface SessionMetadata {
  expiresAt: string;
  rememberMe: boolean;
  idleTimeoutMinutes: number;
  lastActiveAt: string;
}

export type AuthenticateSessionResult =
  | { expired: true }
  | {
      expired: false;
      user: PublicUser;
      sessionId: string;
      activeOrganizationId: string | null;
      session: SessionMetadata;
    }
  | null;

export function toPublicUser(row: UserRow): PublicUser {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    uiThemePreference: row.ui_theme_preference,
    uiAccent: row.ui_accent,
    createdAt: row.created_at,
  };
}

export function buildSessionExpiry(rememberMe: boolean, policy: SessionPolicyConfig): Date {
  const expires = new Date();
  if (rememberMe) {
    expires.setUTCDate(expires.getUTCDate() + policy.rememberTtlDays);
    return expires;
  }
  expires.setUTCHours(expires.getUTCHours() + policy.shortTtlHours);
  return expires;
}

function isIdleExpired(
  rememberMe: boolean,
  lastActiveMs: number,
  nowMs: number,
  idleTimeoutMinutes: number
): boolean {
  if (rememberMe || !Number.isFinite(lastActiveMs)) return false;
  return nowMs - lastActiveMs > idleTimeoutMinutes * 60_000;
}

export async function authenticateSessionToken(
  db: DatabaseClient,
  rawToken: string,
  idleTimeoutMinutes: number
): Promise<AuthenticateSessionResult> {
  const tokenHash = hashSessionToken(rawToken);
  const session = await findValidSession(db, tokenHash);
  if (!session) return null;

  const rememberMe = Boolean(session.remember_me);
  const lastActiveRaw = session.last_active_at || session.created_at;
  const lastActiveMs = Date.parse(lastActiveRaw);
  const nowMs = Date.now();

  if (isIdleExpired(rememberMe, lastActiveMs, nowMs, idleTimeoutMinutes)) {
    await deleteSessionById(db, session.id);
    return { expired: true };
  }

  const userRow = await findUserById(db, session.user_id);
  if (!userRow) return null;

  let resolvedLastActive = lastActiveRaw;
  if (!Number.isFinite(lastActiveMs) || nowMs - lastActiveMs > 60_000) {
    resolvedLastActive = new Date(nowMs).toISOString();
    await touchSessionActivity(db, session.id, resolvedLastActive);
  }

  return {
    expired: false,
    user: toPublicUser(userRow),
    sessionId: session.id,
    activeOrganizationId: session.active_organization_id,
    session: {
      expiresAt: session.expires_at,
      rememberMe,
      idleTimeoutMinutes,
      lastActiveAt: resolvedLastActive,
    },
  };
}

export async function keepSessionAlive(
  db: DatabaseClient,
  sessionId: string,
  idleTimeoutMinutes: number
): Promise<SessionMetadata> {
  const session = await findSessionById(db, sessionId);
  const nowIso = new Date().toISOString();
  if (!session || session.expires_at <= nowIso) {
    throw new UnauthorizedError('Session expired or invalid');
  }

  await touchSessionActivity(db, sessionId, nowIso);
  return {
    expiresAt: session.expires_at,
    rememberMe: Boolean(session.remember_me),
    idleTimeoutMinutes,
    lastActiveAt: nowIso,
  };
}

export async function logoutSession(db: DatabaseClient, sessionId: string): Promise<void> {
  await deleteSessionById(db, sessionId);
}
