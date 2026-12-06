import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import type { DatabaseClient, SqlExecutor, SqlParam, SqlQueryResult } from './types.js';

function normalizeSqlitePath(databaseUrl: string): string {
  if (databaseUrl === ':memory:' || databaseUrl === 'file::memory:') {
    return ':memory:';
  }
  const stripped = databaseUrl.startsWith('file:') ? databaseUrl.slice(5) : databaseUrl;
  mkdirSync(dirname(stripped), { recursive: true });
  return stripped;
}

function readSqlStringLiteral(sql: string, startIndex: number): { literal: string; nextIndex: number } {
  let i = startIndex + 1;
  let literal = "'";

  while (i < sql.length) {
    const ch = sql[i];
    literal += ch;
    i += 1;
    if (ch !== "'") continue;
    if (sql[i] === "'") {
      literal += sql[i];
      i += 1;
      continue;
    }
    break;
  }

  return { literal, nextIndex: i };
}

/**
 * Converts PostgreSQL-style numbered placeholders ($1, $2, ...) into SQLite positional `?`
 * placeholders while ignoring string literals (`'...'`) and expanding repeated parameters.
 */
function compileSqliteParams(
  sql: string,
  params: readonly SqlParam[]
): { compiledSql: string; expandedParams: SQLInputValue[] } {
  const expandedParams: SQLInputValue[] = [];
  let compiledSql = '';
  let i = 0;

  while (i < sql.length) {
    const ch = sql[i];

    if (ch === "'") {
      const parsed = readSqlStringLiteral(sql, i);
      compiledSql += parsed.literal;
      i = parsed.nextIndex;
      continue;
    }

    const match = ch === '$' ? /^\$(\d+)/.exec(sql.slice(i)) : null;
    if (match) {
      const index = Number(match[1]) - 1;
      const val = params[index];
      expandedParams.push(typeof val === 'boolean' ? (val ? 1 : 0) : (val ?? null));
      compiledSql += '?';
      i += match[0].length;
      continue;
    }

    compiledSql += ch;
    i += 1;
  }

  return { compiledSql, expandedParams };
}

function isRowReturningSql(sql: string): boolean {
  const trimmed = sql.trimStart().toUpperCase();
  return trimmed.startsWith('SELECT') || trimmed.startsWith('WITH') || /\bRETURNING\b/i.test(trimmed);
}

export function createSqliteAdapter(databaseUrl: string): DatabaseClient {
  const dbPath = normalizeSqlitePath(databaseUrl);
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');
  if (dbPath !== ':memory:') {
    db.exec('PRAGMA journal_mode = WAL;');
  }

  const executor: SqlExecutor = {
    dialect: 'sqlite',
    async query<T = Record<string, unknown>>(
      sql: string,
      params: readonly SqlParam[] = []
    ): Promise<SqlQueryResult<T>> {
      const { compiledSql, expandedParams } = compileSqliteParams(sql, params);
      const stmt = db.prepare(compiledSql);
      if (isRowReturningSql(compiledSql)) {
        const rows = stmt.all(...expandedParams) as T[];
        return { rows, rowCount: rows.length };
      }
      const info = stmt.run(...expandedParams);
      return { rows: [], rowCount: Number(info.changes ?? 0) };
    },
    async queryOne<T = Record<string, unknown>>(
      sql: string,
      params: readonly SqlParam[] = []
    ): Promise<T | null> {
      const { compiledSql, expandedParams } = compileSqliteParams(sql, params);
      const stmt = db.prepare(compiledSql);
      const row = stmt.get(...expandedParams) as T | undefined;
      return row ?? null;
    },
    async execute(sql: string, params: readonly SqlParam[] = []): Promise<{ rowCount: number }> {
      const { compiledSql, expandedParams } = compileSqliteParams(sql, params);
      const stmt = db.prepare(compiledSql);
      const info = stmt.run(...expandedParams);
      return { rowCount: Number(info.changes ?? 0) };
    },
    async execScript(sql: string): Promise<void> {
      db.exec(sql);
    },
  };

  let inTransaction = false;

  return {
    ...executor,
    async transaction<T>(fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
      if (inTransaction) {
        return fn(executor);
      }
      inTransaction = true;
      db.exec('BEGIN IMMEDIATE;');
      try {
        const result = await fn(executor);
        db.exec('COMMIT;');
        return result;
      } catch (err) {
        db.exec('ROLLBACK;');
        throw err;
      } finally {
        inTransaction = false;
      }
    },
    async healthCheck(): Promise<boolean> {
      const row = db.prepare('SELECT 1 AS ok').get() as { ok?: number } | undefined;
      return row?.ok === 1;
    },
    async close(): Promise<void> {
      db.close();
    },
  };
}
