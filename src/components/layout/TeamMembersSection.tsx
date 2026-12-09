import React, { useState } from 'react';
import type { CloudMember, CloudOrganization, OrgRole } from '../../services/apiClient';
import { extractApiErrors, validateEmailField } from '../../helpers/formValidation';
import { Badge, Button, FieldError, getFieldInputClass, TrashIcon } from '../ui';

export interface TeamMembersSectionProps {
  activeOrg: CloudOrganization;
  members: CloudMember[];
  loading: boolean;
  onInviteMember: (email: string, role: OrgRole) => Promise<void>;
  onRemoveMember: (userId: string) => Promise<void>;
}

export function TeamMembersSection({
  activeOrg,
  members,
  loading,
  onInviteMember,
  onRemoveMember,
}: TeamMembersSectionProps) {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<OrgRole>('coach');
  const [inviteError, setInviteError] = useState<string | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const isOwner = activeOrg.role === 'owner';
  const ownerCount = members.filter((m) => m.role === 'owner').length;

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmailField(inviteEmail);
    if (emailErr) {
      setInviteError(emailErr);
      return;
    }

    setInviteError(null);
    try {
      await onInviteMember(inviteEmail.trim(), inviteRole);
      setInviteEmail('');
    } catch (err) {
      const parsed = extractApiErrors(err, 'Failed to update team member.');
      setInviteError(parsed.fieldErrors.email || parsed.formError || 'Failed to update team member.');
    }
  };

  const handleConfirmRemove = async (userId: string) => {
    setRemovingId(userId);
    setInviteError(null);
    try {
      await onRemoveMember(userId);
      setConfirmRemoveId(null);
    } catch (err) {
      const parsed = extractApiErrors(err, 'Failed to remove team member.');
      setInviteError(parsed.formError || 'Failed to remove team member.');
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <div className="pt-3 border-t border-hairline space-y-2.5">
      <span className="block text-xs font-semibold text-ink-muted">
        Members ({members.length})
      </span>
      <div className="space-y-1.5 max-h-40 overflow-y-auto">
        {members.map((m) => {
          const canRemove = isOwner && (m.role !== 'owner' || ownerCount > 1);
          const isConfirming = confirmRemoveId === m.user_id;

          return (
            <div
              key={m.user_id}
              className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-subtle border border-hairline text-xs"
            >
              <div className="min-w-0">
                <div className="font-medium text-ink truncate">{m.display_name || m.email}</div>
                {m.display_name && (
                  <div className="text-xs text-ink-muted truncate">{m.email}</div>
                )}
              </div>

              {isConfirming ? (
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="danger"
                    size="xs"
                    disabled={removingId === m.user_id}
                    onClick={() => void handleConfirmRemove(m.user_id)}
                  >
                    Remove
                  </Button>
                  <Button
                    variant="ghost"
                    size="xs"
                    disabled={removingId === m.user_id}
                    onClick={() => setConfirmRemoveId(null)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 shrink-0">
                  <Badge tone={m.role === 'player' ? 'neutral' : 'offense'}>{m.role}</Badge>
                  {canRemove && (
                    <button
                      type="button"
                      onClick={() => setConfirmRemoveId(m.user_id)}
                      aria-label={`Remove ${m.display_name || m.email}`}
                      title="Remove member"
                      className="w-7 h-7 rounded-md inline-flex items-center justify-center text-ink-muted hover:text-defense-ink hover:bg-defense-soft transition-colors cursor-pointer"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {isOwner && (
        <form onSubmit={handleInvite} noValidate className="space-y-1.5 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => {
                setInviteEmail(e.target.value);
                if (inviteError) setInviteError(null);
              }}
              placeholder="Existing user email..."
              aria-label="Team member email"
              aria-invalid={Boolean(inviteError) || undefined}
              aria-describedby={inviteError ? 'invite-member-err' : undefined}
              className={getFieldInputClass(Boolean(inviteError), 'flex-1 min-w-[140px] py-1.5 text-xs')}
            />
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as OrgRole)}
              aria-label="Member role"
              className="px-2 py-1.5 rounded-lg bg-subtle border border-hairline text-xs text-ink hover:border-strong focus:bg-panel focus:border-accent"
            >
              <option value="coach">Coach</option>
              <option value="player">Player</option>
              <option value="owner">Owner</option>
            </select>
            <Button type="submit" variant="secondary" size="xs" disabled={loading}>
              Assign
            </Button>
          </div>
          <FieldError id="invite-member-err" message={inviteError} />
        </form>
      )}
    </div>
  );
}
