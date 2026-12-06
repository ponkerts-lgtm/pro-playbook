export type DbDialect = 'postgres' | 'sqlite';

export type SqlParam = string | number | boolean | null | Buffer | Uint8Array;

export interface SqlQueryResult<T = Record<string, unknown>> {
  rows: T[];
  rowCount: number;
}

export interface SqlExecutor {
  readonly dialect: DbDialect;
  query<T = Record<string, unknown>>(sql: string, params?: readonly SqlParam[]): Promise<SqlQueryResult<T>>;
  queryOne<T = Record<string, unknown>>(sql: string, params?: readonly SqlParam[]): Promise<T | null>;
  execute(sql: string, params?: readonly SqlParam[]): Promise<{ rowCount: number }>;
  execScript(sql: string): Promise<void>;
}

export interface DatabaseClient extends SqlExecutor {
  transaction<T>(fn: (tx: SqlExecutor) => Promise<T>): Promise<T>;
  healthCheck(): Promise<boolean>;
  close(): Promise<void>;
}
