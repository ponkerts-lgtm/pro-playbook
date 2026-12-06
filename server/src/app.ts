import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type Express } from 'express';
import type { DatabaseClient } from './db/types.js';
import type { AppConfig } from './lib/config.js';
import { createRequireAuth } from './middleware/auth.middleware.js';
import { errorMiddleware, notFoundMiddleware } from './middleware/error.middleware.js';
import { requestContextMiddleware } from './middleware/requestContext.js';
import { createAuthRouter } from './routes/auth.routes.js';
import { createHealthRouter } from './routes/health.routes.js';
import { createOrgRouter } from './routes/org.routes.js';
import { createPlaybookRouter } from './routes/playbook.routes.js';

export function createApp(db: DatabaseClient, config: AppConfig): Express {
  const app = express();
  const allowedOrigins = config.CORS_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.disable('x-powered-by');
  app.use(requestContextMiddleware);
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });
  app.use(
    cors({
      origin: allowedOrigins.length > 0 ? allowedOrigins : config.NODE_ENV !== 'production',
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(cookieParser());

  const requireAuth = createRequireAuth(db, config);

  app.use(createHealthRouter(db));
  app.use('/api/v1/auth', createAuthRouter(db, config, requireAuth));
  app.use('/api/v1/orgs', createOrgRouter(db, requireAuth));
  app.use('/api/v1/orgs', createPlaybookRouter(db, requireAuth));

  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}
