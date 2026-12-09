import type { CloudWorkspaceController } from '../../hooks/useCloudWorkspace';
import type { PlaybookController } from '../../hooks/usePlaybookState';
import { Modal } from '../ui';
import { AuthForm } from './AuthForm';
import { TeamWorkspacePanel } from './TeamWorkspacePanel';

export interface CloudAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  cloud: CloudWorkspaceController;
  playbook: PlaybookController;
}

export function CloudAccountModal({ isOpen, onClose, cloud, playbook }: CloudAccountModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={cloud.user ? 'Team Cloud Workspace' : 'Sign in to Sync Playbooks'}
      subtitle={
        cloud.user
          ? 'Manage your team workspaces, roles, and synced playbooks.'
          : 'Sync custom plays, court colors, center logo, and theme across devices.'
      }
      maxWidth="max-w-md"
    >
      {cloud.user ? (
        <TeamWorkspacePanel
          user={cloud.user}
          session={cloud.session}
          organizations={cloud.organizations}
          activeOrg={cloud.activeOrg}
          members={cloud.members}
          loading={cloud.loading}
          onSwitchTeam={cloud.switchTeam}
          onCreateTeam={cloud.createTeam}
          onLoadMembers={cloud.loadMembers}
          onInviteMember={cloud.inviteMember}
          onRemoveMember={cloud.removeMember}
          onChangePassword={cloud.changePassword}
          onImportLocalToCloud={() =>
            cloud.importLocalToCloud({
              customPlays: playbook.customPlays,
              customCountersByPlay: playbook.customCountersByPlay,
              rosterLabels: playbook.rosterLabels,
            })
          }
          onSignOut={cloud.signOut}
        />
      ) : (
        <AuthForm
          loading={cloud.loading}
          onLogin={cloud.signIn}
          onRegister={cloud.register}
          onSuccess={onClose}
        />
      )}
    </Modal>
  );
}
