import type { DatabaseClient, SqlExecutor } from '../db/types.js';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from '../lib/errors.js';
import { createUuidV7, slugifyOrgName } from '../lib/ids.js';
import {
  clearActiveOrgOnUserSessions,
  findUserByEmail,
  updateSessionActiveOrg,
} from '../repositories/auth.repo.js';
import { listCountersByOrg } from '../repositories/counter.repo.js';
import {
  countOrganizationOwners,
  deleteOrganizationMember,
  findMemberRole,
  findOrganizationSettings,
  insertDefaultSettings,
  insertOrganization,
  listMembersForOrganization,
  listOrganizationsForUser,
  updateOrganizationSettings,
  upsertOrganizationMember,
  type OrganizationMemberRow,
  type OrganizationSettingsRow,
  type OrganizationWithRoleRow,
  type OrgRole,
} from '../repositories/org.repo.js';
import { listPlaysByOrg } from '../repositories/playbook.repo.js';
import type {
  CreateOrgInput,
  UpdateOrgSettingsInput,
  UpsertMemberInput,
} from '../schemas/org.schemas.js';
import { DEFAULT_ORG_COURT_APPEARANCE, DEFAULT_ORG_ROSTER_LABELS } from './defaults.js';
import { mapCounterRowToDto, type CounterDto } from './counter.service.js';
import { mapPlayRowToDto, type PlayDto } from './playbook.service.js';

export interface OrgSettingsDto {
  organizationId: string;
  courtTheme: 'whiteboard' | 'hardwood';
  courtAppearance: unknown;
  rosterLabels: Record<string, string>;
  version: number;
  updatedAt: string;
}

export function mapSettingsRowToDto(row: OrganizationSettingsRow): OrgSettingsDto {
  return {
    organizationId: row.organization_id,
    courtTheme: row.court_theme,
    courtAppearance: JSON.parse(row.court_appearance_json) as unknown,
    rosterLabels: JSON.parse(row.roster_labels_json) as Record<string, string>,
    version: row.version,
    updatedAt: row.updated_at,
  };
}

export async function requireOrgMembership(
  db: SqlExecutor,
  organizationId: string,
  userId: string,
  allowedRoles?: readonly OrgRole[]
): Promise<OrgRole> {
  const role = await findMemberRole(db, organizationId, userId);
  if (!role) {
    throw new ForbiddenError('You are not a member of this team workspace');
  }
  if (allowedRoles && !allowedRoles.includes(role)) {
    throw new ForbiddenError('Insufficient team permissions for this action');
  }
  return role;
}

export async function listUserOrganizations(
  db: DatabaseClient,
  userId: string
): Promise<OrganizationWithRoleRow[]> {
  return listOrganizationsForUser(db, userId);
}

export async function createOrganizationForUser(
  db: DatabaseClient,
  userId: string,
  sessionId: string,
  input: CreateOrgInput
): Promise<OrganizationWithRoleRow> {
  const orgId = createUuidV7();
  const slug = slugifyOrgName(input.name);

  await db.transaction(async (tx) => {
    await insertOrganization(tx, {
      id: orgId,
      name: input.name,
      slug,
      createdBy: userId,
    });

    await upsertOrganizationMember(tx, {
      organizationId: orgId,
      userId,
      role: 'owner',
    });

    await insertDefaultSettings(tx, {
      organizationId: orgId,
      courtTheme: 'whiteboard',
      courtAppearanceJson: JSON.stringify(DEFAULT_ORG_COURT_APPEARANCE),
      rosterLabelsJson: JSON.stringify(DEFAULT_ORG_ROSTER_LABELS),
    });

    await updateSessionActiveOrg(tx, sessionId, orgId);
  });

  const orgs = await listOrganizationsForUser(db, userId);
  const created = orgs.find((o) => o.id === orgId);
  if (!created) throw new NotFoundError('Organization not found after creation');
  return created;
}

export async function switchUserActiveOrganization(
  db: DatabaseClient,
  userId: string,
  sessionId: string,
  organizationId: string
): Promise<{ activeOrganizationId: string; role: OrgRole }> {
  const role = await requireOrgMembership(db, organizationId, userId);
  await updateSessionActiveOrg(db, sessionId, organizationId);
  return { activeOrganizationId: organizationId, role };
}

export async function listOrganizationMembers(
  db: DatabaseClient,
  organizationId: string,
  actorUserId: string
): Promise<OrganizationMemberRow[]> {
  await requireOrgMembership(db, organizationId, actorUserId);
  return listMembersForOrganization(db, organizationId);
}

export async function addOrUpdateOrganizationMember(
  db: DatabaseClient,
  organizationId: string,
  actorUserId: string,
  input: UpsertMemberInput
): Promise<OrganizationMemberRow[]> {
  await requireOrgMembership(db, organizationId, actorUserId, ['owner']);

  const targetUser = await findUserByEmail(db, input.email);
  if (!targetUser) {
    throw new NotFoundError('No registered account found for that email address');
  }

  await upsertOrganizationMember(db, {
    organizationId,
    userId: targetUser.id,
    role: input.role,
  });

  return listMembersForOrganization(db, organizationId);
}

export async function removeOrganizationMember(
  db: DatabaseClient,
  organizationId: string,
  actorUserId: string,
  targetUserId: string
): Promise<OrganizationMemberRow[]> {
  await requireOrgMembership(db, organizationId, actorUserId, ['owner']);

  const targetRole = await findMemberRole(db, organizationId, targetUserId);
  if (!targetRole) {
    throw new NotFoundError('Team member not found');
  }

  await db.transaction(async (tx) => {
    const ownerCount =
      targetRole === 'owner' ? await countOrganizationOwners(tx, organizationId) : 2;
    if (ownerCount <= 1) {
      throw new BadRequestError('Cannot remove the last owner of a team workspace');
    }

    await deleteOrganizationMember(tx, organizationId, targetUserId);
    await clearActiveOrgOnUserSessions(tx, targetUserId, organizationId);
  });

  return listMembersForOrganization(db, organizationId);
}

export async function getStudioBootstrap(
  db: DatabaseClient,
  organizationId: string,
  userId: string
): Promise<{
  organization: OrganizationWithRoleRow;
  settings: OrgSettingsDto;
  plays: PlayDto[];
  countersByPlay: Record<string, CounterDto[]>;
}> {
  await requireOrgMembership(db, organizationId, userId);
  const orgs = await listOrganizationsForUser(db, userId);
  const organization = orgs.find((o) => o.id === organizationId);
  if (!organization) throw new NotFoundError('Team workspace not found');

  let settingsRow = await findOrganizationSettings(db, organizationId);
  if (!settingsRow) {
    settingsRow = await insertDefaultSettings(db, {
      organizationId,
      courtTheme: 'whiteboard',
      courtAppearanceJson: JSON.stringify(DEFAULT_ORG_COURT_APPEARANCE),
      rosterLabelsJson: JSON.stringify(DEFAULT_ORG_ROSTER_LABELS),
    });
  }

  const [playRows, counterRows] = await Promise.all([
    listPlaysByOrg(db, organizationId, 200),
    listCountersByOrg(db, organizationId),
  ]);

  const countersByPlay: Record<string, CounterDto[]> = {};
  for (const row of counterRows) {
    const dto = mapCounterRowToDto(row);
    if (!countersByPlay[dto.playRefId]) {
      countersByPlay[dto.playRefId] = [];
    }
    countersByPlay[dto.playRefId].push(dto);
  }

  return {
    organization,
    settings: mapSettingsRowToDto(settingsRow),
    plays: playRows.map(mapPlayRowToDto),
    countersByPlay,
  };
}

export async function saveOrganizationSettings(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  input: UpdateOrgSettingsInput
): Promise<OrgSettingsDto> {
  await requireOrgMembership(db, organizationId, userId, ['owner', 'coach']);

  const existing = await findOrganizationSettings(db, organizationId);
  if (!existing) {
    const created = await insertDefaultSettings(db, {
      organizationId,
      courtTheme: input.courtTheme,
      courtAppearanceJson: JSON.stringify(input.courtAppearance),
      rosterLabelsJson: JSON.stringify(input.rosterLabels),
    });
    return mapSettingsRowToDto(created);
  }

  const updated = await updateOrganizationSettings(db, {
    organizationId,
    courtTheme: input.courtTheme,
    courtAppearanceJson: JSON.stringify(input.courtAppearance),
    rosterLabelsJson: JSON.stringify(input.rosterLabels),
    expectedVersion: input.expectedVersion,
  });

  if (!updated) {
    throw new ConflictError('Settings were updated by another session; refresh and retry');
  }
  return mapSettingsRowToDto(updated);
}
