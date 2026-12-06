import type { SqlExecutor } from '../db/types.js';

export interface PlayRow {
  id: string;
  organization_id: string;
  client_key: string | null;
  play_name: string;
  subtitle: string;
  coach: string;
  team: string;
  category: string;
  court_mode: 'half' | 'full' | 'blob' | 'slob';
  why_it_works: string;
  steps_json: string;
  created_by: string | null;
  version: number;
  created_at: string;
  updated_at: string;
}

export async function listPlaysByOrg(
  db: SqlExecutor,
  organizationId: string,
  limit = 100,
  cursor?: string
): Promise<PlayRow[]> {
  if (cursor) {
    const res = await db.query<PlayRow>(
      `SELECT * FROM plays
       WHERE organization_id = $1 AND id < $2
       ORDER BY id DESC
       LIMIT $3`,
      [organizationId, cursor, limit]
    );
    return res.rows;
  }

  const res = await db.query<PlayRow>(
    `SELECT * FROM plays
     WHERE organization_id = $1
     ORDER BY id DESC
     LIMIT $2`,
    [organizationId, limit]
  );
  return res.rows;
}

export async function upsertPlayRow(
  db: SqlExecutor,
  params: {
    id: string;
    organizationId: string;
    clientKey: string | null;
    playName: string;
    subtitle: string;
    coach: string;
    team: string;
    category: string;
    courtMode: 'half' | 'full' | 'blob' | 'slob';
    whyItWorks: string;
    stepsJson: string;
    createdBy: string;
  }
): Promise<PlayRow> {
  const now = new Date().toISOString();
  if (params.clientKey) {
    const row = await db.queryOne<PlayRow>(
      `INSERT INTO plays
        (id, organization_id, client_key, play_name, subtitle, coach, team, category, court_mode, why_it_works, steps_json, created_by, version, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 1, $13, $13)
       ON CONFLICT (organization_id, client_key)
       DO UPDATE SET
         play_name = EXCLUDED.play_name,
         subtitle = EXCLUDED.subtitle,
         coach = EXCLUDED.coach,
         team = EXCLUDED.team,
         category = EXCLUDED.category,
         court_mode = EXCLUDED.court_mode,
         why_it_works = EXCLUDED.why_it_works,
         steps_json = EXCLUDED.steps_json,
         version = plays.version + 1,
         updated_at = EXCLUDED.updated_at
       RETURNING *`,
      [
        params.id,
        params.organizationId,
        params.clientKey,
        params.playName,
        params.subtitle,
        params.coach,
        params.team,
        params.category,
        params.courtMode,
        params.whyItWorks,
        params.stepsJson,
        params.createdBy,
        now,
      ]
    );
    if (!row) throw new Error('Failed to upsert play');
    return row;
  }

  const row = await db.queryOne<PlayRow>(
    `INSERT INTO plays
      (id, organization_id, client_key, play_name, subtitle, coach, team, category, court_mode, why_it_works, steps_json, created_by, version, created_at, updated_at)
     VALUES ($1, $2, NULL, $3, $4, $5, $6, $7, $8, $9, $10, $11, 1, $12, $12)
     RETURNING *`,
    [
      params.id,
      params.organizationId,
      params.playName,
      params.subtitle,
      params.coach,
      params.team,
      params.category,
      params.courtMode,
      params.whyItWorks,
      params.stepsJson,
      params.createdBy,
      now,
    ]
  );
  if (!row) throw new Error('Failed to insert play');
  return row;
}

export async function updatePlayRowById(
  db: SqlExecutor,
  params: {
    id: string;
    organizationId: string;
    playName: string;
    subtitle: string;
    coach: string;
    team: string;
    category: string;
    courtMode: 'half' | 'full' | 'blob' | 'slob';
    whyItWorks: string;
    stepsJson: string;
    expectedVersion?: number;
  }
): Promise<PlayRow | null> {
  const now = new Date().toISOString();
  if (params.expectedVersion !== undefined) {
    return db.queryOne<PlayRow>(
      `UPDATE plays
       SET play_name = $1, subtitle = $2, coach = $3, team = $4, category = $5,
           court_mode = $6, why_it_works = $7, steps_json = $8,
           version = version + 1, updated_at = $9
       WHERE id = $10 AND organization_id = $11 AND version = $12
       RETURNING *`,
      [
        params.playName,
        params.subtitle,
        params.coach,
        params.team,
        params.category,
        params.courtMode,
        params.whyItWorks,
        params.stepsJson,
        now,
        params.id,
        params.organizationId,
        params.expectedVersion,
      ]
    );
  }

  return db.queryOne<PlayRow>(
    `UPDATE plays
     SET play_name = $1, subtitle = $2, coach = $3, team = $4, category = $5,
         court_mode = $6, why_it_works = $7, steps_json = $8,
         version = version + 1, updated_at = $9
     WHERE id = $10 AND organization_id = $11
     RETURNING *`,
    [
      params.playName,
      params.subtitle,
      params.coach,
      params.team,
      params.category,
      params.courtMode,
      params.whyItWorks,
      params.stepsJson,
      now,
      params.id,
      params.organizationId,
    ]
  );
}

export async function deletePlayRowById(
  db: SqlExecutor,
  organizationId: string,
  playId: string
): Promise<boolean> {
  const res = await db.execute(
    'DELETE FROM plays WHERE id = $1 AND organization_id = $2',
    [playId, organizationId]
  );
  return res.rowCount > 0;
}
