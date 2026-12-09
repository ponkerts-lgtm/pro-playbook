import type {
  CounterPlay,
  CourtAppearance,
  CourtTheme,
  Play,
  RosterLabels,
} from '../types/playbook';
import type { UiAccent, UiThemePreference } from './useUiTheme';
import type {
  CloudMember,
  CloudOrganization,
  CloudSessionMeta,
  CloudUser,
  OrgRole,
} from '../services/apiClient';

export interface CloudWorkspaceController {
  user: CloudUser | null;
  session: CloudSessionMeta | null;
  organizations: CloudOrganization[];
  activeOrg: CloudOrganization | null;
  members: CloudMember[];
  initializing: boolean;
  loading: boolean;
  authNotice: string | null;
  serverUnreachable: boolean;
  canEditTeam: boolean;
  retryConnection: () => Promise<void>;
  signIn: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  register: (params: {
    email: string;
    password: string;
    displayName: string;
    teamName?: string;
    rememberMe?: boolean;
  }) => Promise<void>;
  signOut: () => Promise<void>;
  expireSession: (reason: string) => void;
  keepSessionAlive: () => Promise<void>;
  createTeam: (name: string) => Promise<void>;
  switchTeam: (orgId: string) => Promise<void>;
  loadMembers: () => Promise<void>;
  inviteMember: (email: string, role: OrgRole) => Promise<void>;
  removeMember: (userId: string) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<string>;
  syncSettings: (params: {
    courtTheme: CourtTheme;
    courtAppearance: CourtAppearance;
    rosterLabels: RosterLabels;
  }) => void;
  syncPlay: (play: Play) => void;
  deleteCloudPlay: (playId: string) => void;
  syncCounter: (playRefId: string, counter: CounterPlay) => void;
  deleteCloudCounter: (counterId: string) => void;
  syncThemePreferences: (prefs: {
    uiThemePreference?: UiThemePreference;
    uiAccent?: UiAccent;
  }) => void;
  importLocalToCloud: (data: {
    customPlays: Play[];
    customCountersByPlay: Record<string, CounterPlay[]>;
    rosterLabels: RosterLabels;
  }) => Promise<void>;
}
