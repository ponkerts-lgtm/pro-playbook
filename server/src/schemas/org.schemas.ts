import { z } from 'zod';

const hexColorSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Color must be a #RRGGBB hex value');

const safeImageDataUrlSchema = z
  .string()
  .max(400_000)
  .refine(
    (val) =>
      /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(val) ||
      (/^data:image\/svg\+xml[;,]/.test(val) && !/<script/i.test(decodeURIComponent(val))),
    'Logo must be a valid PNG, JPEG, WebP, or safe SVG data URL'
  );

export const orgRoleSchema = z.enum(['owner', 'coach', 'player']);

export const createOrgSchema = z.object({
  name: z.string().trim().min(2, 'Team name must be at least 2 characters').max(80),
});

export const upsertMemberSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
  role: orgRoleSchema,
});

export const courtAppearanceSchema = z.object({
  presetId: z.string().trim().min(1).max(40),
  colors: z.object({
    floor: hexColorSchema,
    paint: hexColorSchema,
    line: hexColorSchema,
    apron: hexColorSchema,
  }),
  logo: z.object({
    mode: z.enum(['none', 'monogram', 'emblem', 'image']),
    text: z.string().max(4),
    emblem: z.enum(['basketball', 'shield', 'crown', 'star', 'bolt']),
    imageDataUrl: safeImageDataUrlSchema.nullable(),
    imageShape: z.enum(['auto', 'circle', 'rounded', 'free']).default('auto'),
    imageAspectRatio: z.number().min(0.1).max(10).default(1),
    color: hexColorSchema,
    opacity: z.number().min(0.05).max(1),
    scale: z.number().min(0.4).max(2),
  }),
});

export const rosterLabelsSchema = z.record(z.string(), z.string().max(12));

export const updateOrgSettingsSchema = z.object({
  courtTheme: z.enum(['whiteboard', 'hardwood']),
  courtAppearance: courtAppearanceSchema,
  rosterLabels: rosterLabelsSchema,
  expectedVersion: z.number().int().min(1).optional(),
});

export type CreateOrgInput = z.infer<typeof createOrgSchema>;
export type UpsertMemberInput = z.infer<typeof upsertMemberSchema>;
export type UpdateOrgSettingsInput = z.infer<typeof updateOrgSettingsSchema>;
