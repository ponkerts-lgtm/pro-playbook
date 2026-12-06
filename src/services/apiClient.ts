import type {
  CounterPlay,
  CourtAppearance,
  CourtTheme,
  Play,
  RosterLabels,
} from '../types/playbook';
import type { UiAccent, UiThemePreference } from '../hooks/useUiTheme';

export type OrgRole = 'owner' | 'coach' | 'player';

export interface CloudSessionMeta {
  expiresAt: string;
  rememberMe: boolean;
  idleTimeoutMinutes: number;
  lastActiveAt: string;
}

export interface CloudUser {
  id: string;
  email: string;
  displayName: string;
  uiThemePreference: UiThemePreference;
  uiAccent: UiAccent;
  createdAt: string;
}

export interface CloudOrganization {
  id: string;
  name: string;
  slug: string;
  role: OrgRole;
  created_at: string;
  updated_at: string;
}

export interface CloudMember {
  user_id: string;
  email: string;
  display_name: string;
  role: OrgRole;
  created_at: string;
}

export interface CloudStudioBootstrap {
  organization: CloudOrganization;
  settings: {
    organizationId: string;
    courtTheme: CourtTheme;
    courtAppearance: CourtAppearance;
    rosterLabels: RosterLabels;
    version: number;
    updatedAt: string;
  };
  plays: Play[];
  countersByPlay: Record<string, Array<CounterPlay & { playRefId: string }>>;
}

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string
  ) {
    super(message);
  }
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

  const payload = (await res.json().catch(() => null)) as
    | { error?: { code?: string; message?: string } }
    | null;

  if (!res.ok) {
    const code = payload?.error?.code || 'REQUEST_FAILED';
    const msg = payload?.error?.message || `Request failed (${res.status})`;
    throw new ApiClientError(res.status, code, msg);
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
