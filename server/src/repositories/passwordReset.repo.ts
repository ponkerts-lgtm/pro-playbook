import type { SqlExecutor } from '../db/types.js';

export interface PasswordResetTokenRow {
  id: string;
  user_id: string;
  token_hash: string;
  expires_at: string;
  used_at: string | null;
  created_at: string;
}

export async function invalidateUnusedResetTokens(
  db: SqlExecutor,
  userId: string,
  nowIso: string
): Promise<void> {
  await db.execute(
    'UPDATE password_reset_tokens SET used_at = $1 WHERE user_id = $2 AND used_at IS NULL',
    [nowIso, userId]
  );
}

export async function insertPasswordResetToken(
  db: SqlExecutor,
  params: {
    id: string;
    userId: string;
    tokenHash: string;
    expiresAt: string;
  }
): Promise<void> {
  const now = new Date().toISOString();
  await db.execute(
    `INSERT INTO password_reset_tokens (id, user_id, token_hash, expires_at, created_at)
     VALUES ($1, $2, $3, $4, $5)`,
    [params.id, params.userId, params.tokenHash, params.expiresAt, now]
  );
}

export async function findActivePasswordResetToken(
  db: SqlExecutor,
  tokenHash: string,
  nowIso: string
): Promise<PasswordResetTokenRow | null> {
  return db.queryOne<PasswordResetTokenRow>(
    `SELECT * FROM password_reset_tokens
     WHERE token_hash = $1 AND used_at IS NULL AND expires_at > $2`,
    [tokenHash, nowIso]
  );
}

export async function consumePasswordResetToken(
  db: SqlExecutor,
  id: string,
  nowIso: string
): Promise<boolean> {
  const res = await db.execute(
    `UPDATE password_reset_tokens
     SET used_at = $1
     WHERE id = $2 AND used_at IS NULL AND expires_at > $1`,
    [nowIso, id]
  );
  return res.rowCount === 1;
}
