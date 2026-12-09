import type { SqlExecutor } from '../db/types.js';

export type OrgRole = 'owner' | 'coach' | 'player';

export interface OrganizationWithRoleRow {
  id: string;
  name: string;
  slug: string;
  role: OrgRole;
  created_at: string;
  updated_at: string;
}

export interface OrganizationMemberRow {
  user_id: string;
  email: string;
  display_name: string;
  role: OrgRole;
  created_at: string;
}

export interface OrganizationSettingsRow {
  organization_id: string;
  court_theme: 'whiteboard' | 'hardwood';
  court_appearance_json: string;
  roster_labels_json: string;
  version: number;
  updated_at: string;
}

export async function insertOrganization(
  db: SqlExecutor,
  params: { id: string; name: string; slug: string; createdBy: string }
): Promise<void> {
  const now = new Date().toISOString();
  await db.execute(
    `INSERT INTO organizations (id, name, slug, created_by, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $5)`,
    [params.id, params.name, params.slug, params.createdBy, now]
  );
}

export async function upsertOrganizationMember(
  db: SqlExecutor,
  params: { organizationId: string; userId: string; role: OrgRole }
): Promise<void> {
  const now = new Date().toISOString();
  await db.execute(
    `INSERT INTO organization_members (organization_id, user_id, role, created_at)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (organization_id, user_id)
     DO UPDATE SET role = EXCLUDED.role`,
    [params.organizationId, params.userId, params.role, now]
  );
}

export async function findMemberRole(
  db: SqlExecutor,
  organizationId: string,
  userId: string
): Promise<OrgRole | null> {
  const row = await db.queryOne<{ role: OrgRole }>(
    'SELECT role FROM organization_members WHERE organization_id = $1 AND user_id = $2',
    [organizationId, userId]
  );
  return row?.role ?? null;
}

export async function listOrganizationsForUser(
  db: SqlExecutor,
  userId: string
): Promise<OrganizationWithRoleRow[]> {
  const res = await db.query<OrganizationWithRoleRow>(
    `SELECT o.id, o.name, o.slug, m.role, o.created_at, o.updated_at
     FROM organizations o
     INNER JOIN organization_members m ON m.organization_id = o.id
     WHERE m.user_id = $1
     ORDER BY o.created_at ASC`,
    [userId]
  );
  return res.rows;
}

export async function listMembersForOrganization(
  db: SqlExecutor,
  organizationId: string
): Promise<OrganizationMemberRow[]> {
  const res = await db.query<OrganizationMemberRow>(
    `SELECT m.user_id, u.email, u.display_name, m.role, m.created_at
     FROM organization_members m
     INNER JOIN users u ON u.id = m.user_id
     WHERE m.organization_id = $1
     ORDER BY m.created_at ASC`,
    [organizationId]
  );
  return res.rows;
}

export async function countOrganizationOwners(
  db: SqlExecutor,
  organizationId: string
): Promise<number> {
  const row = await db.queryOne<{ count: number | string }>(
    "SELECT COUNT(*) AS count FROM organization_members WHERE organization_id = $1 AND role = 'owner'",
    [organizationId]
  );
  return Number(row?.count ?? 0);
}

export async function deleteOrganizationMember(
  db: SqlExecutor,
  organizationId: string,
  userId: string
): Promise<number> {
  const res = await db.execute(
    'DELETE FROM organization_members WHERE organization_id = $1 AND user_id = $2',
    [organizationId, userId]
  );
  return res.rowCount;
}

export async function insertDefaultSettings(
  db: SqlExecutor,
  params: {
    organizationId: string;
    courtTheme: 'whiteboard' | 'hardwood';
    courtAppearanceJson: string;
    rosterLabelsJson: string;
  }
): Promise<OrganizationSettingsRow> {
  const now = new Date().toISOString();
  const row = await db.queryOne<OrganizationSettingsRow>(
    `INSERT INTO organization_settings
      (organization_id, court_theme, court_appearance_json, roster_labels_json, version, updated_at)
     VALUES ($1, $2, $3, $4, 1, $5)
     RETURNING *`,
    [
      params.organizationId,
      params.courtTheme,
      params.courtAppearanceJson,
      params.rosterLabelsJson,
      now,
    ]
  );
  if (!row) throw new Error('Failed to insert default organization settings');
  return row;
}

export async function findOrganizationSettings(
  db: SqlExecutor,
  organizationId: string
): Promise<OrganizationSettingsRow | null> {
  return db.queryOne<OrganizationSettingsRow>(
    'SELECT * FROM organization_settings WHERE organization_id = $1',
    [organizationId]
  );
}

export async function updateOrganizationSettings(
  db: SqlExecutor,
  params: {
    organizationId: string;
    courtTheme: 'whiteboard' | 'hardwood';
    courtAppearanceJson: string;
    rosterLabelsJson: string;
    expectedVersion?: number;
  }
): Promise<OrganizationSettingsRow | null> {
  const now = new Date().toISOString();
  if (params.expectedVersion !== undefined) {
    return db.queryOne<OrganizationSettingsRow>(
      `UPDATE organization_settings
       SET court_theme = $1, court_appearance_json = $2, roster_labels_json = $3, version = version + 1, updated_at = $4
       WHERE organization_id = $5 AND version = $6
       RETURNING *`,
      [
        params.courtTheme,
        params.courtAppearanceJson,
        params.rosterLabelsJson,
        now,
        params.organizationId,
        params.expectedVersion,
      ]
    );
  }

  return db.queryOne<OrganizationSettingsRow>(
    `UPDATE organization_settings
     SET court_theme = $1, court_appearance_json = $2, roster_labels_json = $3, version = version + 1, updated_at = $4
     WHERE organization_id = $5
     RETURNING *`,
    [
      params.courtTheme,
      params.courtAppearanceJson,
      params.rosterLabelsJson,
      now,
      params.organizationId,
    ]
  );
}
