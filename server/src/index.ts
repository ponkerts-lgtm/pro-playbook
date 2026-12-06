import { createApp } from './app.js';
import { createDatabase } from './db/createDatabase.js';
import { runMigrations } from './db/migrator.js';
import { loadConfig } from './lib/config.js';
import { logJson } from './lib/logger.js';

async function bootstrap(): Promise<void> {
  const config = loadConfig();
  const db = createDatabase(config);

  if (config.RUN_MIGRATIONS_ON_START) {
    const applied = await runMigrations(db);
    logJson('info', 'db_migrations_checked', { dialect: db.dialect, applied });
  }

  const app = createApp(db, config);
  const server = app.listen(config.PORT, () => {
    logJson('info', 'server_listening', {
      port: config.PORT,
      dialect: db.dialect,
      env: config.NODE_ENV,
    });
  });

  const shutdown = (signal: string) => {
    logJson('info', 'server_shutdown_started', { signal });
    server.close(async () => {
      await db.close();
      logJson('info', 'server_shutdown_complete', { signal });
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

bootstrap().catch((err) => {
  logJson('error', 'server_bootstrap_failed', {
    error: err instanceof Error ? err.message : String(err),
  });
  process.exit(1);
});
