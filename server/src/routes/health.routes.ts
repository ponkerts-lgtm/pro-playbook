import { Router } from 'express';
import type { DatabaseClient } from '../db/types.js';

export function createHealthRouter(db: DatabaseClient): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'pro-coaches-playbook-api',
      timestamp: new Date().toISOString(),
    });
  });

  router.get('/ready', async (_req, res) => {
    try {
      const ok = await db.healthCheck();
      if (!ok) {
        res.status(503).json({ status: 'not_ready', dialect: db.dialect });
        return;
      }
      res.json({ status: 'ready', dialect: db.dialect });
    } catch {
      res.status(503).json({ status: 'not_ready', dialect: db.dialect });
    }
  });

  return router;
}
