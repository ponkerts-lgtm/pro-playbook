import React, { useEffect, useState } from 'react';
import type {
  CloudMember,
  CloudOrganization,
  CloudSessionMeta,
  CloudUser,
  OrgRole,
} from '../../services/apiClient';
import { extractApiErrors, validateRequiredText } from '../../helpers/formValidation';
import { Badge, Button, FieldError, getFieldInputClass, SegmentedControl } from '../ui';
import { AccountSecurityPanel } from './AccountSecurityPanel';
import { TeamMembersSection } from './TeamMembersSection';

type WorkspaceTab = 'team' | 'security';

const WORKSPACE_TABS: ReadonlyArray<{ value: WorkspaceTab; label: string }> = [
  { value: 'team', label: 'Team & Members' },
  { value: 'security', label: 'Security' },
];

export interface TeamWorkspacePanelProps {
  user: CloudUser;
  session: CloudSessionMeta | null;
  organizations: CloudOrganization[];
  activeOrg: CloudOrganization | null;
  members: CloudMember[];
  loading: boolean;
  onSwitchTeam: (orgId: string) => Promise<void>;
  onCreateTeam: (name: string) => Promise<void>;
  onLoadMembers: () => Promise<void>;
  onInviteMember: (email: string, role: OrgRole) => Promise<void>;
  onRemoveMember: (userId: string) => Promise<void>;
  onChangePassword: (currentPassword: string, newPassword: string) => Promise<string>;
  onImportLocalToCloud: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

export function TeamWorkspacePanel({
  user,
  session,
  organizations,
  activeOrg,
  members,
  loading,
  onSwitchTeam,
  onCreateTeam,
  onLoadMembers,
  onInviteMember,
  onRemoveMember,
  onChangePassword,
  onImportLocalToCloud,
  onSignOut,
}: TeamWorkspacePanelProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('team');
  const [newTeamName, setNewTeamName] = useState('');
  const [teamError, setTeamError] = useState<string | null>(null);

  useEffect(() => {
    if (activeOrg) {
      void onLoadMembers().catch(() => {});
    }
  }, [activeOrg, onLoadMembers]);

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErr = validateRequiredText(newTeamName, 'Team name', 2);
    if (validationErr) {
      setTeamError(validationErr);
      return;
    }

    setTeamError(null);
    try {
      await onCreateTeam(newTeamName.trim());
      setNewTeamName('');
    } catch (err) {
      const parsed = extractApiErrors(err, 'Failed to create team.');
      setTeamError(parsed.fieldErrors.name || parsed.formError || 'Failed to create team.');
    }
  };

  return (
    <div className="p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-subtle border border-hairline">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-ink truncate">{user.displayName}</div>
          <div className="text-xs text-ink-muted truncate">{user.email}</div>
        </div>
        <Button variant="secondary" size="xs" onClick={() => void onSignOut()} disabled={loading}>
          Sign out
        </Button>
      </div>

      <SegmentedControl
        options={WORKSPACE_TABS}
        value={activeTab}
        onChange={setActiveTab}
        ariaLabel="Workspace account sections"
        fullWidth
      />

      {activeTab === 'security' ? (
        <AccountSecurityPanel
          user={user}
          session={session}
          onChangePassword={onChangePassword}
        />
      ) : (
        <div className="space-y-4 animate-content-in">
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-ink-muted">Team workspaces</span>
            <div className="space-y-1.5">
              {organizations.map((org) => {
                const active = activeOrg?.id === org.id;
                return (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => void onSwitchTeam(org.id)}
                    disabled={loading || active}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-accent-soft border-accent text-accent-ink font-semibold'
                        : 'bg-subtle border-hairline text-ink hover:border-strong hover:bg-active'
                    }`}
                  >
                    <span className="text-xs sm:text-sm truncate">{org.name}</span>
                    <Badge tone={org.role === 'player' ? 'neutral' : 'offense'}>{org.role}</Badge>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleCreateTeam} noValidate className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newTeamName}
                  onChange={(e) => {
                    setNewTeamName(e.target.value);
                    if (teamError) setTeamError(null);
                  }}
                  placeholder="New team or club name..."
                  aria-label="New team name"
                  aria-invalid={Boolean(teamError) || undefined}
                  aria-describedby={teamError ? 'new-team-err' : undefined}
                  className={getFieldInputClass(Boolean(teamError), 'flex-1 py-1.5 text-xs')}
                />
                <Button type="submit" variant="secondary" size="xs" disabled={loading}>
                  Add team
                </Button>
              </div>
              <FieldError id="new-team-err" message={teamError} />
            </form>
          </div>

          {activeOrg && activeOrg.role !== 'player' && (
            <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2">
              <span className="text-xs text-ink-muted">Upload browser plays to {activeOrg.name}</span>
              <Button
                variant="offenseSubtle"
                size="xs"
                onClick={() => void onImportLocalToCloud()}
                disabled={loading}
              >
                Sync local plays
              </Button>
            </div>
          )}

          {activeOrg && activeOrg.role === 'player' && (
            <div className="px-3 py-2 rounded-lg bg-subtle border border-hairline text-xs text-ink-muted">
              You have <strong className="text-ink">view-only</strong> player access on{' '}
              {activeOrg.name}. Coaches manage plays, court colors, and roster labels.
            </div>
          )}

          {activeOrg && (
            <TeamMembersSection
              activeOrg={activeOrg}
              members={members}
              loading={loading}
              onInviteMember={onInviteMember}
              onRemoveMember={onRemoveMember}
            />
          )}
        </div>
      )}
    </div>
  );
}
