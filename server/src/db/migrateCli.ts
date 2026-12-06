import { loadConfig } from '../lib/config.js';
import { logJson } from '../lib/logger.js';
import { createDatabase } from './createDatabase.js';
import { rollbackLastMigration, runMigrations } from './migrator.js';

async function main(): Promise<void> {
  const command = process.argv[2] ?? 'up';
  const config = loadConfig();
  const db = createDatabase(config);

  try {
    if (command === 'down') {
      const rolledBack = await rollbackLastMigration(db);
      logJson('info', 'Migration rollback complete', {
        dialect: db.dialect,
        rolledBack,
      });
      return;
    }

    const applied = await runMigrations(db);
    logJson('info', 'Migrations complete', {
      dialect: db.dialect,
      applied,
    });
  } finally {
    await db.close();
  }
}

main().catch((err) => {
  logJson('error', 'Migration CLI failed', {
    error: err instanceof Error ? err.message : String(err),
  });
  process.exit(1);
});
