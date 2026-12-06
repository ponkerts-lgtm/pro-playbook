import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DatabaseClient } from './types.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const MIGRATION_CANDIDATES = [
  resolve(__dirname, '../../migrations'),
  resolve(__dirname, '../../server/migrations'),
  resolve(process.cwd(), 'server/migrations'),
];
const DEFAULT_MIGRATIONS_ROOT =
  MIGRATION_CANDIDATES.find((dir) => existsSync(dir)) ?? MIGRATION_CANDIDATES[2];

interface MigrationRow {
  version: string;
}

function getMigrationsDir(dialect: 'postgres' | 'sqlite', rootDir = DEFAULT_MIGRATIONS_ROOT): string {
  return join(rootDir, dialect);
}

async function ensureMigrationsTable(db: DatabaseClient): Promise<void> {
  const timestampCol =
    db.dialect === 'postgres'
      ? "TIMESTAMPTZ NOT NULL DEFAULT NOW()"
      : "TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))";

  await db.execScript(`
    CREATE TABLE IF NOT EXISTS _schema_migrations (
      version TEXT PRIMARY KEY,
      applied_at ${timestampCol}
    );
  `);
}

export async function runMigrations(
  db: DatabaseClient,
  rootDir = DEFAULT_MIGRATIONS_ROOT
): Promise<string[]> {
  await ensureMigrationsTable(db);

  const dir = getMigrationsDir(db.dialect, rootDir);
  const upFiles = readdirSync(dir)
    .filter((f) => f.endsWith('.up.sql'))
    .sort();

  const existing = await db.query<MigrationRow>('SELECT version FROM _schema_migrations ORDER BY version ASC');
  const appliedSet = new Set(existing.rows.map((r) => r.version));

  const newlyApplied: string[] = [];

  for (const file of upFiles) {
    const version = file.replace(/\.up\.sql$/, '');
    if (appliedSet.has(version)) continue;

    const sql = readFileSync(join(dir, file), 'utf8');
    await db.transaction(async (tx) => {
      await tx.execScript(sql);
      await tx.execute('INSERT INTO _schema_migrations (version) VALUES ($1)', [version]);
    });
    newlyApplied.push(version);
  }

  return newlyApplied;
}

export async function rollbackLastMigration(
  db: DatabaseClient,
  rootDir = DEFAULT_MIGRATIONS_ROOT
): Promise<string | null> {
  await ensureMigrationsTable(db);

  const latest = await db.queryOne<MigrationRow>(
    'SELECT version FROM _schema_migrations ORDER BY version DESC LIMIT 1'
  );
  if (!latest) return null;

  const dir = getMigrationsDir(db.dialect, rootDir);
  const downSql = readFileSync(join(dir, `${latest.version}.down.sql`), 'utf8');

  await db.transaction(async (tx) => {
    await tx.execScript(downSql);
    await tx.execute('DELETE FROM _schema_migrations WHERE version = $1', [latest.version]);
  });

  return latest.version;
}
