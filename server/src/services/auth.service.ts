import type { DatabaseClient } from '../db/types.js';
import {
  generateSessionToken,
  hashPassword,
  hashSessionToken,
  verifyPassword,
} from '../lib/crypto.js';
import { ConflictError, UnauthorizedError } from '../lib/errors.js';
import { createUuidV7, slugifyOrgName } from '../lib/ids.js';
import {
  findUserByEmail,
  findUserById,
  insertSession,
  insertUser,
  updateUserPreferences,
} from '../repositories/auth.repo.js';
import {
  insertDefaultSettings,
  insertOrganization,
  listOrganizationsForUser,
  upsertOrganizationMember,
  type OrganizationWithRoleRow,
} from '../repositories/org.repo.js';
import type { LoginInput, RegisterInput, UpdatePreferencesInput } from '../schemas/auth.schemas.js';
import { DEFAULT_ORG_COURT_APPEARANCE, DEFAULT_ORG_ROSTER_LABELS } from './defaults.js';
import {
  authenticateSessionToken,
  buildSessionExpiry,
  keepSessionAlive,
  logoutSession,
  toPublicUser,
  type AuthenticateSessionResult,
  type PublicUser,
  type SessionMetadata,
  type SessionPolicyConfig,
} from './session.service.js';

export {
  authenticateSessionToken,
  keepSessionAlive,
  logoutSession,
  toPublicUser,
  type AuthenticateSessionResult,
  type PublicUser,
  type SessionMetadata,
  type SessionPolicyConfig,
};

export interface AuthSessionResult {
  user: PublicUser;
  organizations: OrganizationWithRoleRow[];
  activeOrganizationId: string | null;
  sessionToken: string;
  expiresAt: Date;
  rememberMe: boolean;
  session: SessionMetadata;
}

export async function registerUser(
  db: DatabaseClient,
  input: RegisterInput,
  policy: SessionPolicyConfig
): Promise<AuthSessionResult> {
  const existing = await findUserByEmail(db, input.email);
  if (existing) {
    throw new ConflictError('An account with this email already exists');
  }

  const userId = createUuidV7();
  const orgId = createUuidV7();
  const sessionId = createUuidV7();
  const passwordHash = hashPassword(input.password);
  const sessionToken = generateSessionToken();
  const tokenHash = hashSessionToken(sessionToken);
  const rememberMe = Boolean(input.rememberMe);
  const expiresAt = buildSessionExpiry(rememberMe, policy);
  const orgName = input.teamName?.trim() || `${input.displayName}'s Team`;

  const { createdUser, lastActiveAt } = await db.transaction(async (tx) => {
    const user = await insertUser(tx, {
      id: userId,
      email: input.email,
      passwordHash,
      displayName: input.displayName,
    });

    await insertOrganization(tx, {
      id: orgId,
      name: orgName,
      slug: slugifyOrgName(orgName),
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

    const createdAtIso = await insertSession(tx, {
      id: sessionId,
      userId,
      tokenHash,
      activeOrganizationId: orgId,
      rememberMe,
      expiresAt: expiresAt.toISOString(),
    });

    return { createdUser: user, lastActiveAt: createdAtIso };
  });

  const organizations = await listOrganizationsForUser(db, userId);

  return {
    user: toPublicUser(createdUser),
    organizations,
    activeOrganizationId: orgId,
    sessionToken,
    expiresAt,
    rememberMe,
    session: {
      expiresAt: expiresAt.toISOString(),
      rememberMe,
      idleTimeoutMinutes: policy.idleTimeoutMinutes,
      lastActiveAt,
    },
  };
}

export async function loginUser(
  db: DatabaseClient,
  input: LoginInput,
  policy: SessionPolicyConfig
): Promise<AuthSessionResult> {
  const userRow = await findUserByEmail(db, input.email);
  if (!userRow || !verifyPassword(input.password, userRow.password_hash)) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const organizations = await listOrganizationsForUser(db, userRow.id);
  const activeOrganizationId = organizations[0]?.id ?? null;
  const sessionId = createUuidV7();
  const sessionToken = generateSessionToken();
  const tokenHash = hashSessionToken(sessionToken);
  const rememberMe = Boolean(input.rememberMe);
  const expiresAt = buildSessionExpiry(rememberMe, policy);

  const lastActiveAt = await insertSession(db, {
    id: sessionId,
    userId: userRow.id,
    tokenHash,
    activeOrganizationId,
    rememberMe,
    expiresAt: expiresAt.toISOString(),
  });

  return {
    user: toPublicUser(userRow),
    organizations,
    activeOrganizationId,
    sessionToken,
    expiresAt,
    rememberMe,
    session: {
      expiresAt: expiresAt.toISOString(),
      rememberMe,
      idleTimeoutMinutes: policy.idleTimeoutMinutes,
      lastActiveAt,
    },
  };
}

export async function getUserSessionSummary(
  db: DatabaseClient,
  userId: string,
  activeOrganizationId: string | null
): Promise<{
  user: PublicUser;
  organizations: OrganizationWithRoleRow[];
  activeOrganizationId: string | null;
}> {
  const userRow = await findUserById(db, userId);
  if (!userRow) throw new UnauthorizedError();

  const organizations = await listOrganizationsForUser(db, userId);
  const resolvedOrgId =
    organizations.find((o) => o.id === activeOrganizationId)?.id ?? organizations[0]?.id ?? null;

  return {
    user: toPublicUser(userRow),
    organizations,
    activeOrganizationId: resolvedOrgId,
  };
}

export async function saveUserPreferences(
  db: DatabaseClient,
  userId: string,
  input: UpdatePreferencesInput
): Promise<PublicUser> {
  const updated = await updateUserPreferences(db, userId, input);
  if (!updated) throw new UnauthorizedError();
  return toPublicUser(updated);
}
