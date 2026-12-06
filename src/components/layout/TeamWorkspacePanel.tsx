import React, { useEffect, useState } from 'react';
import type { CloudMember, CloudOrganization, CloudUser, OrgRole } from '../../services/apiClient';
import { Badge, Button } from '../ui';

export interface TeamWorkspacePanelProps {
  user: CloudUser;
  organizations: CloudOrganization[];
  activeOrg: CloudOrganization | null;
  members: CloudMember[];
  loading: boolean;
  onSwitchTeam: (orgId: string) => Promise<void>;
  onCreateTeam: (name: string) => Promise<void>;
  onLoadMembers: () => Promise<void>;
  onInviteMember: (email: string, role: OrgRole) => Promise<void>;
  onImportLocalToCloud: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

export function TeamWorkspacePanel({
  user,
  organizations,
  activeOrg,
  members,
  loading,
  onSwitchTeam,
  onCreateTeam,
  onLoadMembers,
  onInviteMember,
  onImportLocalToCloud,
  onSignOut,
}: TeamWorkspacePanelProps) {
  const [newTeamName, setNewTeamName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<OrgRole>('coach');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (activeOrg) {
      void onLoadMembers().catch(() => {});
    }
  }, [activeOrg, onLoadMembers]);

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    setError(null);
    try {
      await onCreateTeam(newTeamName.trim());
      setNewTeamName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create team');
    }
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setError(null);
    try {
      await onInviteMember(inviteEmail.trim(), inviteRole);
      setInviteEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update team member');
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

      {error && (
        <div
          role="alert"
          className="px-3 py-2 rounded-lg bg-defense-soft border border-defense/30 text-xs font-medium text-defense-ink"
        >
          {error}
        </div>
      )}

      {/* Team switcher */}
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

        <form onSubmit={handleCreateTeam} className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={newTeamName}
            onChange={(e) => setNewTeamName(e.target.value)}
            placeholder="New team or club name..."
            className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-subtle border border-hairline text-xs text-ink placeholder:text-ink-muted focus:bg-panel focus:border-accent"
          />
          <Button type="submit" variant="secondary" size="xs" disabled={loading || !newTeamName.trim()}>
            Add team
          </Button>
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

      {activeOrg && (
        <div className="pt-3 border-t border-hairline space-y-2">
          <span className="block text-xs font-semibold text-ink-muted">
            Members ({members.length})
          </span>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {members.map((m) => (
              <div
                key={m.user_id}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-subtle text-xs"
              >
                <span className="truncate text-ink">{m.display_name || m.email}</span>
                <span className="text-ink-muted font-medium shrink-0">{m.role}</span>
              </div>
            ))}
          </div>

          {activeOrg.role === 'owner' && (
            <form onSubmit={handleInvite} className="flex flex-wrap items-center gap-1.5 pt-1">
              <input
                type="email"
                required
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="Existing user email..."
                className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-lg bg-subtle border border-hairline text-xs text-ink placeholder:text-ink-muted focus:bg-panel focus:border-accent"
              />
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as OrgRole)}
                aria-label="Member role"
                className="px-2 py-1.5 rounded-lg bg-subtle border border-hairline text-xs text-ink"
              >
                <option value="coach">Coach</option>
                <option value="player">Player</option>
                <option value="owner">Owner</option>
              </select>
              <Button type="submit" variant="secondary" size="xs" disabled={loading}>
                Assign
              </Button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
