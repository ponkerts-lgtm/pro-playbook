import { Router, type RequestHandler } from 'express';
import type { DatabaseClient } from '../db/types.js';
import { UnauthorizedError } from '../lib/errors.js';
import {
  bulkImportSchema,
  paginationQuerySchema,
  upsertCounterSchema,
  upsertPlaySchema,
} from '../schemas/playbook.schemas.js';
import { parseWithSchema } from '../schemas/validate.js';
import {
  deleteOrganizationCounter,
  updateOrganizationCounter,
  upsertOrganizationCounter,
} from '../services/counter.service.js';
import {
  bulkImportOrganizationData,
  deleteOrganizationPlay,
  listOrganizationPlays,
  updateOrganizationPlay,
  upsertOrganizationPlay,
} from '../services/playbook.service.js';

export function createPlaybookRouter(db: DatabaseClient, requireAuth: RequestHandler): Router {
  const router = Router();
  router.use(requireAuth);

  router.get('/:orgId/plays', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const query = parseWithSchema(paginationQuerySchema, req.query);
    const page = await listOrganizationPlays(
      db,
      orgId,
      req.auth.user.id,
      query.limit,
      query.cursor
    );
    res.json(page);
  });

  router.post('/:orgId/plays', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const input = parseWithSchema(upsertPlaySchema, req.body);
    const idempotencyKey = req.header('idempotency-key')?.trim() || undefined;
    const play = await upsertOrganizationPlay(db, orgId, req.auth.user.id, input, idempotencyKey);
    res.status(201).json({ play });
  });

  router.put('/:orgId/plays/:playId', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const playId = String(req.params.playId);
    const input = parseWithSchema(upsertPlaySchema, req.body);
    const play = await updateOrganizationPlay(db, orgId, req.auth.user.id, playId, input);
    res.json({ play });
  });

  router.delete('/:orgId/plays/:playId', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const playId = String(req.params.playId);
    await deleteOrganizationPlay(db, orgId, req.auth.user.id, playId);
    res.status(204).send();
  });

  router.post('/:orgId/counters', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const input = parseWithSchema(upsertCounterSchema, req.body);
    const idempotencyKey = req.header('idempotency-key')?.trim() || undefined;
    const counter = await upsertOrganizationCounter(
      db,
      orgId,
      req.auth.user.id,
      input,
      idempotencyKey
    );
    res.status(201).json({ counter });
  });

  router.put('/:orgId/counters/:counterId', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const counterId = String(req.params.counterId);
    const input = parseWithSchema(upsertCounterSchema, req.body);
    const counter = await updateOrganizationCounter(
      db,
      orgId,
      req.auth.user.id,
      counterId,
      input
    );
    res.json({ counter });
  });

  router.delete('/:orgId/counters/:counterId', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const counterId = String(req.params.counterId);
    await deleteOrganizationCounter(db, orgId, req.auth.user.id, counterId);
    res.status(204).send();
  });

  router.post('/:orgId/import', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const input = parseWithSchema(bulkImportSchema, req.body);
    const summary = await bulkImportOrganizationData(db, orgId, req.auth.user.id, input);
    res.status(201).json(summary);
  });

  return router;
}
