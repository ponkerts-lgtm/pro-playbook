import type { SqlExecutor } from '../db/types.js';
import type { UpdatePreferencesInput } from '../schemas/auth.schemas.js';

export interface UserRow {
  id: string;
  email: string;
  password_hash: string;
  display_name: string;
  ui_theme_preference: 'system' | 'light' | 'dark';
  ui_accent: 'orange' | 'navy' | 'emerald' | 'crimson' | 'gold';
  created_at: string;
  updated_at: string;
}

export interface SessionRow {
  id: string;
  user_id: string;
  token_hash: string;
  active_organization_id: string | null;
  remember_me: boolean | number;
  last_active_at: string | null;
  expires_at: string;
  created_at: string;
}

export async function findUserByEmail(db: SqlExecutor, email: string): Promise<UserRow | null> {
  return db.queryOne<UserRow>('SELECT * FROM users WHERE email = $1', [email]);
}

export async function findUserById(db: SqlExecutor, id: string): Promise<UserRow | null> {
  return db.queryOne<UserRow>('SELECT * FROM users WHERE id = $1', [id]);
}

export async function insertUser(
  db: SqlExecutor,
  params: {
    id: string;
    email: string;
    passwordHash: string;
    displayName: string;
  }
): Promise<UserRow> {
  const now = new Date().toISOString();
  const row = await db.queryOne<UserRow>(
    `INSERT INTO users (id, email, password_hash, display_name, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $5)
     RETURNING *`,
    [params.id, params.email, params.passwordHash, params.displayName, now]
  );
  if (!row) throw new Error('Failed to insert user');
  return row;
}

export async function updateUserPreferences(
  db: SqlExecutor,
  userId: string,
  prefs: UpdatePreferencesInput
): Promise<UserRow | null> {
  const current = await findUserById(db, userId);
  if (!current) return null;

  const nextTheme = prefs.uiThemePreference ?? current.ui_theme_preference;
  const nextAccent = prefs.uiAccent ?? current.ui_accent;
  const now = new Date().toISOString();

  return db.queryOne<UserRow>(
    `UPDATE users
     SET ui_theme_preference = $1, ui_accent = $2, updated_at = $3
     WHERE id = $4
     RETURNING *`,
    [nextTheme, nextAccent, now, userId]
  );
}

export async function insertSession(
  db: SqlExecutor,
  params: {
    id: string;
    userId: string;
    tokenHash: string;
    activeOrganizationId: string | null;
    rememberMe: boolean;
    expiresAt: string;
  }
): Promise<string> {
  const now = new Date().toISOString();
  await db.execute(
    `INSERT INTO sessions (id, user_id, token_hash, active_organization_id, remember_me, last_active_at, expires_at, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $6)`,
    [
      params.id,
      params.userId,
      params.tokenHash,
      params.activeOrganizationId,
      params.rememberMe,
      now,
      params.expiresAt,
    ]
  );
  return now;
}

export async function findSessionById(db: SqlExecutor, sessionId: string): Promise<SessionRow | null> {
  return db.queryOne<SessionRow>('SELECT * FROM sessions WHERE id = $1', [sessionId]);
}

export async function touchSessionActivity(
  db: SqlExecutor,
  sessionId: string,
  nowIso: string
): Promise<void> {
  await db.execute('UPDATE sessions SET last_active_at = $1 WHERE id = $2', [nowIso, sessionId]);
}

export async function findValidSession(
  db: SqlExecutor,
  tokenHash: string
): Promise<SessionRow | null> {
  const now = new Date().toISOString();
  return db.queryOne<SessionRow>(
    'SELECT * FROM sessions WHERE token_hash = $1 AND expires_at > $2',
    [tokenHash, now]
  );
}

export async function updateSessionActiveOrg(
  db: SqlExecutor,
  sessionId: string,
  organizationId: string
): Promise<void> {
  await db.execute('UPDATE sessions SET active_organization_id = $1 WHERE id = $2', [
    organizationId,
    sessionId,
  ]);
}

export async function deleteSessionById(db: SqlExecutor, sessionId: string): Promise<void> {
  await db.execute('DELETE FROM sessions WHERE id = $1', [sessionId]);
}

export async function updateUserPasswordHash(
  db: SqlExecutor,
  userId: string,
  passwordHash: string
): Promise<void> {
  const now = new Date().toISOString();
  await db.execute('UPDATE users SET password_hash = $1, updated_at = $2 WHERE id = $3', [
    passwordHash,
    now,
    userId,
  ]);
}

export async function deleteSessionsByUserId(
  db: SqlExecutor,
  userId: string,
  exceptSessionId?: string
): Promise<void> {
  if (exceptSessionId) {
    await db.execute('DELETE FROM sessions WHERE user_id = $1 AND id != $2', [
      userId,
      exceptSessionId,
    ]);
    return;
  }
  await db.execute('DELETE FROM sessions WHERE user_id = $1', [userId]);
}

export async function clearActiveOrgOnUserSessions(
  db: SqlExecutor,
  userId: string,
  organizationId: string
): Promise<void> {
  await db.execute(
    'UPDATE sessions SET active_organization_id = NULL WHERE user_id = $1 AND active_organization_id = $2',
    [userId, organizationId]
  );
}
