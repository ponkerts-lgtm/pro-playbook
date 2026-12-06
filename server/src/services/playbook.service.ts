import type { DatabaseClient, SqlExecutor } from '../db/types.js';
import { ConflictError, NotFoundError } from '../lib/errors.js';
import { createUuidV7 } from '../lib/ids.js';
import { upsertCounterRow } from '../repositories/counter.repo.js';
import {
  findOrganizationSettings,
  insertDefaultSettings,
  updateOrganizationSettings,
} from '../repositories/org.repo.js';
import {
  deletePlayRowById,
  listPlaysByOrg,
  updatePlayRowById,
  upsertPlayRow,
  type PlayRow,
} from '../repositories/playbook.repo.js';
import type { BulkImportInput, UpsertPlayInput } from '../schemas/playbook.schemas.js';
import { DEFAULT_ORG_COURT_APPEARANCE } from './defaults.js';
import { requireOrgMembership } from './org.service.js';

export interface PlayDto {
  id: string;
  clientKey: string | null;
  group: 'custom';
  isCustom: true;
  playName: string;
  subtitle: string;
  coach: string;
  team: string;
  category: string;
  courtMode: 'half' | 'full' | 'blob' | 'slob';
  whyItWorks: string;
  steps: unknown[];
  version: number;
  createdAt: string;
  updatedAt: string;
}

export function mapPlayRowToDto(row: PlayRow): PlayDto {
  return {
    id: row.id,
    clientKey: row.client_key,
    group: 'custom',
    isCustom: true,
    playName: row.play_name,
    subtitle: row.subtitle,
    coach: row.coach,
    team: row.team,
    category: row.category,
    courtMode: row.court_mode,
    whyItWorks: row.why_it_works,
    steps: JSON.parse(row.steps_json) as unknown[],
    version: row.version,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listOrganizationPlays(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  limit: number,
  cursor?: string
): Promise<{ items: PlayDto[]; nextCursor: string | null }> {
  await requireOrgMembership(db, organizationId, userId);
  const rows = await listPlaysByOrg(db, organizationId, limit + 1, cursor);
  const hasMore = rows.length > limit;
  const pageRows = hasMore ? rows.slice(0, limit) : rows;
  const nextCursor = hasMore ? pageRows[pageRows.length - 1]?.id ?? null : null;

  return {
    items: pageRows.map(mapPlayRowToDto),
    nextCursor,
  };
}

export async function upsertOrganizationPlay(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  input: UpsertPlayInput,
  idempotencyKey?: string
): Promise<PlayDto> {
  await requireOrgMembership(db, organizationId, userId, ['owner', 'coach']);
  const clientKey = input.clientKey || idempotencyKey || null;

  const row = await upsertPlayRow(db, {
    id: createUuidV7(),
    organizationId,
    clientKey,
    playName: input.playName,
    subtitle: input.subtitle,
    coach: input.coach,
    team: input.team,
    category: input.category,
    courtMode: input.courtMode,
    whyItWorks: input.whyItWorks,
    stepsJson: JSON.stringify(input.steps),
    createdBy: userId,
  });

  return mapPlayRowToDto(row);
}

export async function updateOrganizationPlay(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  playId: string,
  input: UpsertPlayInput
): Promise<PlayDto> {
  await requireOrgMembership(db, organizationId, userId, ['owner', 'coach']);

  const row = await updatePlayRowById(db, {
    id: playId,
    organizationId,
    playName: input.playName,
    subtitle: input.subtitle,
    coach: input.coach,
    team: input.team,
    category: input.category,
    courtMode: input.courtMode,
    whyItWorks: input.whyItWorks,
    stepsJson: JSON.stringify(input.steps),
    expectedVersion: input.expectedVersion,
  });

  if (!row && input.expectedVersion !== undefined) {
    throw new ConflictError('Play was modified elsewhere or no longer exists');
  }
  if (!row) {
    throw new NotFoundError('Play not found');
  }
  return mapPlayRowToDto(row);
}

export async function deleteOrganizationPlay(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  playId: string
): Promise<void> {
  await requireOrgMembership(db, organizationId, userId, ['owner', 'coach']);
  const deleted = await deletePlayRowById(db, organizationId, playId);
  if (!deleted) {
    throw new NotFoundError('Play not found');
  }
}

async function importRosterLabels(
  tx: SqlExecutor,
  organizationId: string,
  rosterLabels: Record<string, string>
): Promise<void> {
  const existing = await findOrganizationSettings(tx, organizationId);
  if (!existing) {
    await insertDefaultSettings(tx, {
      organizationId,
      courtTheme: 'whiteboard',
      courtAppearanceJson: JSON.stringify(DEFAULT_ORG_COURT_APPEARANCE),
      rosterLabelsJson: JSON.stringify(rosterLabels),
    });
    return;
  }

  await updateOrganizationSettings(tx, {
    organizationId,
    courtTheme: existing.court_theme,
    courtAppearanceJson: existing.court_appearance_json,
    rosterLabelsJson: JSON.stringify(rosterLabels),
  });
}

export async function bulkImportOrganizationData(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  input: BulkImportInput
): Promise<{ importedPlays: number; importedCounters: number }> {
  await requireOrgMembership(db, organizationId, userId, ['owner', 'coach']);

  return db.transaction(async (tx) => {
    let importedPlays = 0;
    let importedCounters = 0;

    for (const play of input.customPlays) {
      await upsertPlayRow(tx, {
        id: createUuidV7(),
        organizationId,
        clientKey: play.clientKey || play.id || null,
        playName: play.playName,
        subtitle: play.subtitle,
        coach: play.coach,
        team: play.team,
        category: play.category,
        courtMode: play.courtMode,
        whyItWorks: play.whyItWorks,
        stepsJson: JSON.stringify(play.steps),
        createdBy: userId,
      });
      importedPlays += 1;
    }

    for (const [playRefId, counters] of Object.entries(input.customCountersByPlay)) {
      for (const counter of counters) {
        await upsertCounterRow(tx, {
          id: createUuidV7(),
          organizationId,
          playRefId,
          clientKey: counter.id || null,
          name: counter.name,
          perspective: counter.perspective,
          triggerNote: counter.trigger || '',
          whyItWorks: counter.whyItWorks || '',
          stepsJson: JSON.stringify(counter.steps),
          createdBy: userId,
        });
        importedCounters += 1;
      }
    }

    if (input.rosterLabels) {
      await importRosterLabels(tx, organizationId, input.rosterLabels);
    }

    return { importedPlays, importedCounters };
  });
}
