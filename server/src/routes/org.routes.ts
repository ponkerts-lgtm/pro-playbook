import { Router, type RequestHandler } from 'express';
import type { DatabaseClient } from '../db/types.js';
import { UnauthorizedError } from '../lib/errors.js';
import {
  createOrgSchema,
  updateOrgSettingsSchema,
  upsertMemberSchema,
} from '../schemas/org.schemas.js';
import { parseWithSchema } from '../schemas/validate.js';
import {
  addOrUpdateOrganizationMember,
  createOrganizationForUser,
  getStudioBootstrap,
  listOrganizationMembers,
  listUserOrganizations,
  removeOrganizationMember,
  saveOrganizationSettings,
  switchUserActiveOrganization,
} from '../services/org.service.js';

export function createOrgRouter(db: DatabaseClient, requireAuth: RequestHandler): Router {
  const router = Router();
  router.use(requireAuth);

  router.get('/', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const organizations = await listUserOrganizations(db, req.auth.user.id);
    res.json({ organizations });
  });

  router.post('/', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const input = parseWithSchema(createOrgSchema, req.body);
    const organization = await createOrganizationForUser(
      db,
      req.auth.user.id,
      req.auth.sessionId,
      input
    );
    res.status(201).json({ organization });
  });

  router.post('/:orgId/switch', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const result = await switchUserActiveOrganization(
      db,
      req.auth.user.id,
      req.auth.sessionId,
      orgId
    );
    res.json(result);
  });

  router.get('/:orgId/members', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const members = await listOrganizationMembers(db, orgId, req.auth.user.id);
    res.json({ members });
  });

  router.post('/:orgId/members', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const input = parseWithSchema(upsertMemberSchema, req.body);
    const members = await addOrUpdateOrganizationMember(db, orgId, req.auth.user.id, input);
    res.status(201).json({ members });
  });

  router.delete('/:orgId/members/:userId', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const userId = String(req.params.userId);
    const members = await removeOrganizationMember(db, orgId, req.auth.user.id, userId);
    res.json({ members });
  });

  router.get('/:orgId/studio', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const studio = await getStudioBootstrap(db, orgId, req.auth.user.id);
    res.json(studio);
  });

  router.put('/:orgId/settings', async (req, res) => {
    if (!req.auth) throw new UnauthorizedError();
    const orgId = String(req.params.orgId);
    const input = parseWithSchema(updateOrgSettingsSchema, req.body);
    const settings = await saveOrganizationSettings(db, orgId, req.auth.user.id, input);
    res.json({ settings });
  });

  return router;
}
