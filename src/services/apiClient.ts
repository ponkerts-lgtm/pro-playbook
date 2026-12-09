import type {
  CounterPlay,
  CourtAppearance,
  CourtTheme,
  Play,
  RosterLabels,
} from '../types/playbook';
import type { UiAccent, UiThemePreference } from '../hooks/useUiTheme';
import type {
  ApiValidationIssue,
  CloudMember,
  CloudOrganization,
  CloudSessionMeta,
  CloudStudioBootstrap,
  CloudUser,
  OrgRole,
  PasswordResetRequestResponse,
} from './apiClient.types';

export type {
  ApiValidationIssue,
  CloudMember,
  CloudOrganization,
  CloudSessionMeta,
  CloudStudioBootstrap,
  CloudUser,
  OrgRole,
  PasswordResetRequestResponse,
};

export class ApiClientError extends Error {
  public readonly fieldErrors: Record<string, string>;

  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details: ApiValidationIssue[] = []
  ) {
    super(message);
    this.fieldErrors = details.reduce<Record<string, string>>((acc, issue) => {
      if (issue.path && !acc[issue.path]) {
        acc[issue.path] = issue.message;
      }
      return acc;
    }, {});
  }
}

interface ApiErrorPayload {
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
}

function parseValidationDetails(raw: unknown): ApiValidationIssue[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is { path?: unknown; message?: unknown } =>
        Boolean(item) && typeof item === 'object'
    )
    .map((item) => ({
      path: typeof item.path === 'string' ? item.path : '',
      message: typeof item.message === 'string' ? item.message : '',
    }))
    .filter((item) => Boolean(item.message));
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('content-type')) {
    headers.set('content-type', 'application/json');
  }

  const res = await fetch(path, {
    ...init,
    credentials: 'include',
    headers,
  });

  if (res.status === 204) {
    return undefined as T;
  }

  const payload = (await res.json().catch(() => null)) as ApiErrorPayload | null;

  if (!res.ok) {
    const code = payload?.error?.code || 'REQUEST_FAILED';
    const details = parseValidationDetails(payload?.error?.details);
    const fallbackMessage = payload?.error?.message || `Request failed (${res.status})`;
    const msg =
      code === 'VALIDATION_ERROR' && details.length > 0 ? details[0].message : fallbackMessage;
    throw new ApiClientError(res.status, code, msg, details);
  }

  return payload as T;
}

export function normalizeStudioBootstrap(
  studio: CloudStudioBootstrap,
  defaultAppearance: CourtAppearance,
  defaultRosterLabels: RosterLabels
): CloudStudioBootstrap {
  return {
    ...studio,
    settings: {
      ...studio.settings,
      courtAppearance: {
        ...defaultAppearance,
        ...(studio.settings.courtAppearance || {}),
      },
      rosterLabels: {
        ...defaultRosterLabels,
        ...(studio.settings.rosterLabels || {}),
      },
    },
  };
}

export const apiClient = {
  getMe: () =>
    request<{
      user: CloudUser;
      organizations: CloudOrganization[];
      activeOrganizationId: string | null;
      session: CloudSessionMeta;
    }>('/api/v1/auth/me'),

  register: (body: {
    email: string;
    password: string;
    displayName: string;
    teamName?: string;
    rememberMe?: boolean;
  }) =>
    request<{
      user: CloudUser;
      organizations: CloudOrganization[];
      activeOrganizationId: string | null;
      session: CloudSessionMeta;
    }>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  login: (body: { email: string; password: string; rememberMe?: boolean }) =>
    request<{
      user: CloudUser;
      organizations: CloudOrganization[];
      activeOrganizationId: string | null;
      session: CloudSessionMeta;
    }>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  forgotPassword: (email: string) =>
    request<PasswordResetRequestResponse>('/api/v1/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (body: { token: string; newPassword: string }) =>
    request<{ message: string }>('/api/v1/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  changePassword: (body: { currentPassword: string; newPassword: string }) =>
    request<{ message: string }>('/api/v1/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  keepAlive: () =>
    request<{ session: CloudSessionMeta }>('/api/v1/auth/keep-alive', {
      method: 'POST',
    }),

  logout: () => request<void>('/api/v1/auth/logout', { method: 'POST' }),

  updatePreferences: (body: {
    uiThemePreference?: UiThemePreference;
    uiAccent?: UiAccent;
  }) =>
    request<{ user: CloudUser }>('/api/v1/auth/preferences', {
      method: 'PATCH',
      body: JSON.stringify(body),
    }),

  createOrg: (name: string) =>
    request<{ organization: CloudOrganization }>('/api/v1/orgs', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),

  switchOrg: (orgId: string) =>
    request<{ activeOrganizationId: string; role: OrgRole }>(`/api/v1/orgs/${orgId}/switch`, {
      method: 'POST',
    }),

  getStudio: (orgId: string) => request<CloudStudioBootstrap>(`/api/v1/orgs/${orgId}/studio`),

  updateSettings: (
    orgId: string,
    body: {
      courtTheme: CourtTheme;
      courtAppearance: CourtAppearance;
      rosterLabels: RosterLabels;
    }
  ) =>
    request<{ settings: CloudStudioBootstrap['settings'] }>(`/api/v1/orgs/${orgId}/settings`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  listMembers: (orgId: string) =>
    request<{ members: CloudMember[] }>(`/api/v1/orgs/${orgId}/members`),

  upsertMember: (orgId: string, body: { email: string; role: OrgRole }) =>
    request<{ members: CloudMember[] }>(`/api/v1/orgs/${orgId}/members`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  removeMember: (orgId: string, userId: string) =>
    request<{ members: CloudMember[] }>(`/api/v1/orgs/${orgId}/members/${userId}`, {
      method: 'DELETE',
    }),

  upsertPlay: (orgId: string, play: Play) =>
    request<{ play: Play }>(`/api/v1/orgs/${orgId}/plays`, {
      method: 'POST',
      headers: { 'Idempotency-Key': play.id },
      body: JSON.stringify({
        clientKey: play.id,
        playName: play.playName,
        subtitle: play.subtitle,
        coach: play.coach,
        team: play.team,
        category: play.category,
        courtMode: play.courtMode || 'half',
        whyItWorks: play.whyItWorks,
        steps: play.steps,
      }),
    }),

  deletePlay: (orgId: string, playId: string) =>
    request<void>(`/api/v1/orgs/${orgId}/plays/${playId}`, { method: 'DELETE' }),

  upsertCounter: (orgId: string, playRefId: string, counter: CounterPlay) =>
    request<{ counter: CounterPlay & { playRefId: string } }>(`/api/v1/orgs/${orgId}/counters`, {
      method: 'POST',
      headers: { 'Idempotency-Key': `${playRefId}:${counter.id}` },
      body: JSON.stringify({
        playRefId,
        clientKey: counter.id,
        name: counter.name,
        perspective: counter.perspective,
        trigger: counter.trigger || '',
        whyItWorks: counter.whyItWorks || '',
        steps: counter.steps,
      }),
    }),

  deleteCounter: (orgId: string, counterId: string) =>
    request<void>(`/api/v1/orgs/${orgId}/counters/${counterId}`, { method: 'DELETE' }),

  bulkImport: (
    orgId: string,
    body: {
      customPlays: Play[];
      customCountersByPlay: Record<string, CounterPlay[]>;
      rosterLabels?: RosterLabels;
    }
  ) =>
    request<{ importedPlays: number; importedCounters: number }>(
      `/api/v1/orgs/${orgId}/import`,
      {
        method: 'POST',
        body: JSON.stringify(body),
      }
    ),
};
