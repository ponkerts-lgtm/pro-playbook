import type { BuilderKind, CounterPlay, Play } from '../../types/playbook';
import type { CloudWorkspaceController } from '../../hooks/useCloudWorkspace';
import type { PlaybookController } from '../../hooks/usePlaybookState';
import { SessionWarningBanner } from '../auth';
import { CounterPlayBuilderModal } from '../builder';
import { CloudAccountModal } from './CloudAccountModal';
import { ShortcutsModal } from './ShortcutsModal';

export interface StudioModalsProps {
  shortcutsOpen: boolean;
  onCloseShortcuts: () => void;
  cloudModalOpen: boolean;
  onCloseCloudModal: () => void;
  cloud: CloudWorkspaceController;
  playbook: PlaybookController;
  builder: {
    open: boolean;
    kind: BuilderKind;
    editingItem: Play | CounterPlay | null;
  };
  onCloseBuilder: () => void;
  warningSecondsLeft: number | null;
  onExtendSession: () => Promise<void>;
  showToast: (msg: string) => void;
}

export function StudioModals({
  shortcutsOpen,
  onCloseShortcuts,
  cloudModalOpen,
  onCloseCloudModal,
  cloud,
  playbook,
  builder,
  onCloseBuilder,
  warningSecondsLeft,
  onExtendSession,
  showToast,
}: StudioModalsProps) {
  return (
    <>
      <ShortcutsModal isOpen={shortcutsOpen} onClose={onCloseShortcuts} />

      <CloudAccountModal
        isOpen={cloudModalOpen}
        onClose={onCloseCloudModal}
        cloud={cloud}
        playbook={playbook}
      />

      <CounterPlayBuilderModal
        isOpen={builder.open}
        builderKind={builder.kind}
        play={playbook.activePlay}
        editingItem={builder.editingItem}
        rosterLabels={playbook.rosterLabels}
        onClose={onCloseBuilder}
        onSavePlay={(play) => {
          playbook.saveCustomPlay(play);
          cloud.syncPlay(play);
        }}
        onSaveCounter={(playId, counter) => {
          playbook.saveCustomCounter(playId, counter);
          cloud.syncCounter(playId, counter);
        }}
        showToast={showToast}
      />

      <SessionWarningBanner
        secondsLeft={warningSecondsLeft}
        onExtendSession={onExtendSession}
        onSignOut={cloud.signOut}
      />
    </>
  );
}
