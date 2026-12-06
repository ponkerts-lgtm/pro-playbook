import type { DatabaseClient } from '../db/types.js';
import { ConflictError, NotFoundError } from '../lib/errors.js';
import { createUuidV7 } from '../lib/ids.js';
import {
  deleteCounterRowById,
  updateCounterRowById,
  upsertCounterRow,
  type CounterPlayRow,
} from '../repositories/counter.repo.js';
import type { UpsertCounterInput } from '../schemas/playbook.schemas.js';
import { requireOrgMembership } from './org.service.js';

export interface CounterDto {
  id: string;
  playRefId: string;
  clientKey: string | null;
  isCustom: true;
  name: string;
  perspective: 'offense' | 'defense';
  trigger: string;
  whyItWorks: string;
  steps: unknown[];
  version: number;
  createdAt: string;
  updatedAt: string;
}

export function mapCounterRowToDto(row: CounterPlayRow): CounterDto {
  return {
    id: row.id,
    playRefId: row.play_ref_id,
    clientKey: row.client_key,
    isCustom: true,
    name: row.name,
    perspective: row.perspective,
    trigger: row.trigger_note,
    whyItWorks: row.why_it_works,
    steps: JSON.parse(row.steps_json) as unknown[],
    version: row.version,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function upsertOrganizationCounter(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  input: UpsertCounterInput,
  idempotencyKey?: string
): Promise<CounterDto> {
  await requireOrgMembership(db, organizationId, userId, ['owner', 'coach']);
  const clientKey = input.clientKey || idempotencyKey || null;

  const row = await upsertCounterRow(db, {
    id: createUuidV7(),
    organizationId,
    playRefId: input.playRefId,
    clientKey,
    name: input.name,
    perspective: input.perspective,
    triggerNote: input.trigger,
    whyItWorks: input.whyItWorks,
    stepsJson: JSON.stringify(input.steps),
    createdBy: userId,
  });

  return mapCounterRowToDto(row);
}

export async function updateOrganizationCounter(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  counterId: string,
  input: UpsertCounterInput
): Promise<CounterDto> {
  await requireOrgMembership(db, organizationId, userId, ['owner', 'coach']);

  const row = await updateCounterRowById(db, {
    id: counterId,
    organizationId,
    name: input.name,
    perspective: input.perspective,
    triggerNote: input.trigger,
    whyItWorks: input.whyItWorks,
    stepsJson: JSON.stringify(input.steps),
    expectedVersion: input.expectedVersion,
  });

  if (!row && input.expectedVersion !== undefined) {
    throw new ConflictError('Counter play was modified elsewhere or no longer exists');
  }
  if (!row) {
    throw new NotFoundError('Counter play not found');
  }
  return mapCounterRowToDto(row);
}

export async function deleteOrganizationCounter(
  db: DatabaseClient,
  organizationId: string,
  userId: string,
  counterId: string
): Promise<void> {
  await requireOrgMembership(db, organizationId, userId, ['owner', 'coach']);
  const deleted = await deleteCounterRowById(db, organizationId, counterId);
  if (!deleted) {
    throw new NotFoundError('Counter play not found');
  }
}
