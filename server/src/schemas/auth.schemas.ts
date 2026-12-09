import { z } from 'zod';

export const uiThemePreferenceSchema = z.enum(['system', 'light', 'dark']);
export const uiAccentSchema = z.enum(['orange', 'navy', 'emerald', 'crimson', 'gold']);

export const registerSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  displayName: z.string().trim().min(1, 'Display name is required').max(80),
  teamName: z.string().trim().min(1).max(80).optional(),
  rememberMe: z.boolean().default(false),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required').max(128),
  rememberMe: z.boolean().default(false),
});

export const updatePreferencesSchema = z
  .object({
    uiThemePreference: uiThemePreferenceSchema.optional(),
    uiAccent: uiAccentSchema.optional(),
  })
  .refine((data) => data.uiThemePreference !== undefined || data.uiAccent !== undefined, {
    message: 'At least one preference field is required',
  });

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
});

export const resetPasswordSchema = z.object({
  token: z.string().trim().min(6, 'Please enter your recovery code').max(128),
  newPassword: z.string().min(8, 'New password must be at least 8 characters').max(128),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required').max(128),
    newPassword: z.string().min(8, 'New password must be at least 8 characters').max(128),
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    path: ['newPassword'],
    message: 'New password must differ from your current password',
  });

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
