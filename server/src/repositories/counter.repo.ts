import type { SqlExecutor } from '../db/types.js';

export interface CounterPlayRow {
  id: string;
  organization_id: string;
  play_ref_id: string;
  client_key: string | null;
  name: string;
  perspective: 'offense' | 'defense';
  trigger_note: string;
  why_it_works: string;
  steps_json: string;
  created_by: string | null;
  version: number;
  created_at: string;
  updated_at: string;
}

export async function listCountersByOrg(
  db: SqlExecutor,
  organizationId: string
): Promise<CounterPlayRow[]> {
  const res = await db.query<CounterPlayRow>(
    `SELECT * FROM counter_plays
     WHERE organization_id = $1
     ORDER BY created_at ASC`,
    [organizationId]
  );
  return res.rows;
}

export async function upsertCounterRow(
  db: SqlExecutor,
  params: {
    id: string;
    organizationId: string;
    playRefId: string;
    clientKey: string | null;
    name: string;
    perspective: 'offense' | 'defense';
    triggerNote: string;
    whyItWorks: string;
    stepsJson: string;
    createdBy: string;
  }
): Promise<CounterPlayRow> {
  const now = new Date().toISOString();
  if (params.clientKey) {
    const row = await db.queryOne<CounterPlayRow>(
      `INSERT INTO counter_plays
        (id, organization_id, play_ref_id, client_key, name, perspective, trigger_note, why_it_works, steps_json, created_by, version, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 1, $11, $11)
       ON CONFLICT (organization_id, play_ref_id, client_key)
       DO UPDATE SET
         name = EXCLUDED.name,
         perspective = EXCLUDED.perspective,
         trigger_note = EXCLUDED.trigger_note,
         why_it_works = EXCLUDED.why_it_works,
         steps_json = EXCLUDED.steps_json,
         version = counter_plays.version + 1,
         updated_at = EXCLUDED.updated_at
       RETURNING *`,
      [
        params.id,
        params.organizationId,
        params.playRefId,
        params.clientKey,
        params.name,
        params.perspective,
        params.triggerNote,
        params.whyItWorks,
        params.stepsJson,
        params.createdBy,
        now,
      ]
    );
    if (!row) throw new Error('Failed to upsert counter play');
    return row;
  }

  const row = await db.queryOne<CounterPlayRow>(
    `INSERT INTO counter_plays
      (id, organization_id, play_ref_id, client_key, name, perspective, trigger_note, why_it_works, steps_json, created_by, version, created_at, updated_at)
     VALUES ($1, $2, $3, NULL, $4, $5, $6, $7, $8, $9, 1, $10, $10)
     RETURNING *`,
    [
      params.id,
      params.organizationId,
      params.playRefId,
      params.name,
      params.perspective,
      params.triggerNote,
      params.whyItWorks,
      params.stepsJson,
      params.createdBy,
      now,
    ]
  );
  if (!row) throw new Error('Failed to insert counter play');
  return row;
}

export async function updateCounterRowById(
  db: SqlExecutor,
  params: {
    id: string;
    organizationId: string;
    name: string;
    perspective: 'offense' | 'defense';
    triggerNote: string;
    whyItWorks: string;
    stepsJson: string;
    expectedVersion?: number;
  }
): Promise<CounterPlayRow | null> {
  const now = new Date().toISOString();
  if (params.expectedVersion !== undefined) {
    return db.queryOne<CounterPlayRow>(
      `UPDATE counter_plays
       SET name = $1, perspective = $2, trigger_note = $3, why_it_works = $4, steps_json = $5,
           version = version + 1, updated_at = $6
       WHERE id = $7 AND organization_id = $8 AND version = $9
       RETURNING *`,
      [
        params.name,
        params.perspective,
        params.triggerNote,
        params.whyItWorks,
        params.stepsJson,
        now,
        params.id,
        params.organizationId,
        params.expectedVersion,
      ]
    );
  }

  return db.queryOne<CounterPlayRow>(
    `UPDATE counter_plays
     SET name = $1, perspective = $2, trigger_note = $3, why_it_works = $4, steps_json = $5,
         version = version + 1, updated_at = $6
     WHERE id = $7 AND organization_id = $8
     RETURNING *`,
    [
      params.name,
      params.perspective,
      params.triggerNote,
      params.whyItWorks,
      params.stepsJson,
      now,
      params.id,
      params.organizationId,
    ]
  );
}

export async function deleteCounterRowById(
  db: SqlExecutor,
  organizationId: string,
  counterId: string
): Promise<boolean> {
  const res = await db.execute(
    'DELETE FROM counter_plays WHERE id = $1 AND organization_id = $2',
    [counterId, organizationId]
  );
  return res.rowCount > 0;
}
