import type { AppConfig } from '../lib/config.js';
import { createPostgresAdapter } from './postgresAdapter.js';
import { createSqliteAdapter } from './sqliteAdapter.js';
import type { DatabaseClient } from './types.js';

export function isPostgresUrl(url: string): boolean {
  return url.startsWith('postgres://') || url.startsWith('postgresql://');
}

export function createDatabase(config: Pick<AppConfig, 'DATABASE_URL' | 'DATABASE_SSL'>): DatabaseClient {
  if (isPostgresUrl(config.DATABASE_URL)) {
    return createPostgresAdapter(config.DATABASE_URL, Boolean(config.DATABASE_SSL));
  }
  return createSqliteAdapter(config.DATABASE_URL);
}
