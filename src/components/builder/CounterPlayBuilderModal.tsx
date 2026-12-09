import type { BuilderKind, CounterPlay, Play, RosterLabels } from '../../types/playbook';
import { Button, Modal } from '../ui';
import { BuilderCourtPanel } from './BuilderCourtPanel';
import { BuilderMetaForm } from './BuilderMetaForm';
import { BuilderStepEditor } from './BuilderStepEditor';
import { useBuilderForm } from './useBuilderForm';

function getStudioHeader(
  isPlayMode: boolean,
  editingItem: Play | CounterPlay | null,
  playName: string
): { title: string; subtitle: string } {
  if (isPlayMode) {
    const editPlay = editingItem && 'playName' in editingItem ? editingItem : null;
    return {
      title: editPlay ? `Edit Play — ${editPlay.playName}` : 'Create Custom Play',
      subtitle: 'Choose a court mode, position players across steps, and diagram movement arrows.',
    };
  }
  return {
    title: editingItem ? 'Edit Counter-Play' : `Add Counter — ${playName}`,
    subtitle: `Starts from ${playName}'s initial alignment. Drag players and draw the read.`,
  };
}

export interface CounterPlayBuilderModalProps {
  isOpen: boolean;
  builderKind?: BuilderKind;
  play: Play;
  editingItem?: Play | CounterPlay | null;
  rosterLabels?: RosterLabels | null;
  onClose: () => void;
  onSavePlay: (play: Play) => void;
  onSaveCounter: (playId: string, counter: CounterPlay) => void;
  showToast: (msg: string) => void;
}

export function CounterPlayBuilderModal({
  isOpen,
  builderKind = 'counter',
  play,
  editingItem = null,
  rosterLabels = null,
  onClose,
  onSavePlay,
  onSaveCounter,
  showToast,
}: CounterPlayBuilderModalProps) {
  const isPlayMode = builderKind === 'play';
  const form = useBuilderForm({
    isOpen,
    isPlayMode,
    play,
    editingItem,
    onSavePlay,
    onSaveCounter,
    onClose,
    showToast,
  });

  const { title, subtitle } = getStudioHeader(isPlayMode, editingItem, play.playName);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} subtitle={subtitle} maxWidth="max-w-5xl">
      <div className="p-3.5 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 min-w-0">
        <BuilderCourtPanel
          step={form.currentStep}
          courtMode={form.courtMode}
          rosterLabels={rosterLabels}
          mode={form.mode}
          arrowType={form.arrowType}
          onModeChange={form.setMode}
          onArrowTypeChange={form.setArrowType}
          onAutoArrows={form.handleAutoArrows}
          onUndoArrow={() =>
            form.updateCurrentStep((s) => ({ ...s, diagrams: s.diagrams.slice(0, -1) }))
          }
          onMovePlayer={(team, id, coords) =>
            form.updateCurrentStep((s) => ({ ...s, [team]: { ...s[team], [id]: coords } }))
          }
          onAddArrow={(arrow) =>
            form.updateCurrentStep((s) => ({ ...s, diagrams: [...s.diagrams, arrow] }))
          }
          onSelectBallHolder={(id) => form.updateCurrentStep((s) => ({ ...s, ballHolder: id }))}
        />

        <div className="lg:col-span-6 min-w-0 flex flex-col gap-4">
          <BuilderMetaForm
            isPlayMode={isPlayMode}
            courtMode={form.courtMode}
            onCourtModeChange={form.handleCourtModeChange}
            perspective={form.perspective}
            onPerspectiveChange={form.setPerspective}
            name={form.name}
            nameError={form.nameError}
            nameInputRef={form.nameInputRef}
            onNameChange={form.setName}
            secondaryText={form.secondaryText}
            onSecondaryTextChange={form.setSecondaryText}
            whyItWorks={form.whyItWorks}
            onWhyItWorksChange={form.setWhyItWorks}
          />

          <BuilderStepEditor
            steps={form.steps}
            stepIdx={form.stepIdx}
            currentStep={form.currentStep}
            onSelectStep={form.setStepIdx}
            onAddStep={form.handleAddStep}
            onDeleteStep={form.handleDeleteStep}
            onUpdateStep={form.updateCurrentStep}
          />

          <div className="flex items-center justify-end gap-2 pt-1">
            <Button variant="secondary" size="md" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="md" onClick={form.handleSave}>
              {isPlayMode ? 'Save Play' : 'Save Counter'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
