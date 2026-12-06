import pg from 'pg';
import type { DatabaseClient, SqlExecutor, SqlParam, SqlQueryResult } from './types.js';

const { Pool } = pg;

function createExecutor(client: pg.Pool | pg.PoolClient): SqlExecutor {
  return {
    dialect: 'postgres',
    async query<T = Record<string, unknown>>(
      sql: string,
      params: readonly SqlParam[] = []
    ): Promise<SqlQueryResult<T>> {
      const res = await client.query(sql, [...params]);
      return {
        rows: res.rows as T[],
        rowCount: res.rowCount ?? res.rows.length,
      };
    },
    async queryOne<T = Record<string, unknown>>(
      sql: string,
      params: readonly SqlParam[] = []
    ): Promise<T | null> {
      const res = await client.query(sql, [...params]);
      return (res.rows[0] as T | undefined) ?? null;
    },
    async execute(sql: string, params: readonly SqlParam[] = []): Promise<{ rowCount: number }> {
      const res = await client.query(sql, [...params]);
      return { rowCount: res.rowCount ?? 0 };
    },
    async execScript(sql: string): Promise<void> {
      await client.query(sql);
    },
  };
}

export function createPostgresAdapter(connectionString: string, ssl: boolean): DatabaseClient {
  const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    ssl: ssl ? { rejectUnauthorized: false } : undefined,
  });

  const base = createExecutor(pool);

  return {
    ...base,
    async transaction<T>(fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
      const conn = await pool.connect();
      try {
        await conn.query('BEGIN');
        const txExec = createExecutor(conn);
        const result = await fn(txExec);
        await conn.query('COMMIT');
        return result;
      } catch (err) {
        await conn.query('ROLLBACK');
        throw err;
      } finally {
        conn.release();
      }
    },
    async healthCheck(): Promise<boolean> {
      const res = await pool.query('SELECT 1 AS ok');
      return res.rows.length === 1;
    },
    async close(): Promise<void> {
      await pool.end();
    },
  };
}
