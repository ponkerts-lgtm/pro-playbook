import { z } from 'zod';

const pointSchema = z.object({
  x: z.number().finite(),
  y: z.number().finite(),
});

const playerIdSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
]);

const playerPoseSchema = z.record(z.string(), pointSchema);

const diagramItemSchema = z.object({
  type: z.enum(['cut', 'pass', 'dribble', 'screen', 'counter', 'defCut']),
  from: pointSchema,
  to: pointSchema,
  ctrl: pointSchema.optional(),
  angle: z.number().finite().optional(),
  trimStart: z.number().finite().optional(),
  trimEnd: z.number().finite().optional(),
});

export const playStepSchema = z.object({
  label: z.string().max(40),
  title: z.string().max(120),
  desc: z.string().max(1000),
  cues: z.array(z.string().max(240)).max(12),
  ballHolder: playerIdSchema,
  passWindow: z.tuple([z.number(), z.number()]).optional(),
  curves: z.record(z.string(), pointSchema).optional(),
  offense: playerPoseSchema,
  defense: playerPoseSchema,
  diagrams: z.array(diagramItemSchema).max(40),
});

export const upsertPlaySchema = z.object({
  clientKey: z.string().trim().min(1).max(120).optional(),
  playName: z.string().trim().min(1, 'Play name is required').max(120),
  subtitle: z.string().max(240).default(''),
  coach: z.string().max(120).default(''),
  team: z.string().max(120).default(''),
  category: z.string().max(60).default('Custom'),
  courtMode: z.enum(['half', 'full', 'blob', 'slob']).default('half'),
  whyItWorks: z.string().max(1000).default(''),
  steps: z.array(playStepSchema).min(1, 'At least 1 step is required').max(12),
  expectedVersion: z.number().int().min(1).optional(),
});

export const upsertCounterSchema = z.object({
  playRefId: z.string().trim().min(1, 'Play reference ID is required').max(120),
  clientKey: z.string().trim().min(1).max(120).optional(),
  name: z.string().trim().min(1, 'Counter name is required').max(120),
  perspective: z.enum(['offense', 'defense']).default('offense'),
  trigger: z.string().max(240).default(''),
  whyItWorks: z.string().max(1000).default(''),
  steps: z.array(playStepSchema).min(1, 'At least 1 step is required').max(12),
  expectedVersion: z.number().int().min(1).optional(),
});

export const bulkImportSchema = z.object({
  customPlays: z
    .array(
      upsertPlaySchema.extend({
        id: z.string().trim().min(1).max(120).optional(),
      })
    )
    .max(200)
    .default([]),
  customCountersByPlay: z
    .record(
      z.string(),
      z.array(
        z.object({
          id: z.string().trim().min(1).max(120).optional(),
          name: z.string().trim().min(1).max(120),
          perspective: z.enum(['offense', 'defense']).default('offense'),
          trigger: z.string().max(240).optional(),
          whyItWorks: z.string().max(1000).optional(),
          steps: z.array(playStepSchema).min(1).max(12),
        })
      )
    )
    .default({}),
  rosterLabels: z.record(z.string(), z.string().max(12)).nullable().optional(),
});

export const paginationQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
  cursor: z.string().optional(),
});

export type UpsertPlayInput = z.infer<typeof upsertPlaySchema>;
export type UpsertCounterInput = z.infer<typeof upsertCounterSchema>;
export type BulkImportInput = z.infer<typeof bulkImportSchema>;
