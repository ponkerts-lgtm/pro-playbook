import type {
  CounterPlay,
  CourtAppearance,
  CourtTheme,
  Play,
  RosterLabels,
} from '../types/playbook';
import type { UiAccent, UiThemePreference } from '../hooks/useUiTheme';

export type OrgRole = 'owner' | 'coach' | 'player';

export interface ApiValidationIssue {
  path: string;
  message: string;
}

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

export interface PasswordResetRequestResponse {
  message: string;
  expiresInMinutes: number;
  deliveryMode: 'inline' | 'email';
  devResetCode?: string;
}
