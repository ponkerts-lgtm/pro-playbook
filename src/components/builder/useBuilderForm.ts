import { useEffect, useRef, useState } from 'react';
import type {
  BuilderToolMode,
  CounterPerspective,
  CounterPlay,
  CourtMode,
  DiagramType,
  Play,
  PlayStep,
} from '../../types/playbook';
import { MAX_CUSTOM_STEPS } from '../../constants/court';
import { autoGenerateStepArrows } from '../../helpers/playHelpers';
import {
  buildInitialDraft,
  buildSavedCounter,
  buildSavedPlay,
  createClonedNextStep,
  createDefaultPlaySteps,
} from './builderHelpers';

export interface UseBuilderFormParams {
  isOpen: boolean;
  isPlayMode: boolean;
  play: Play;
  editingItem: Play | CounterPlay | null;
  onSavePlay: (play: Play) => void;
  onSaveCounter: (playId: string, counter: CounterPlay) => void;
  onClose: () => void;
  showToast: (msg: string) => void;
}

export function useBuilderForm({
  isOpen,
  isPlayMode,
  play,
  editingItem,
  onSavePlay,
  onSaveCounter,
  onClose,
  showToast,
}: UseBuilderFormParams) {
  const [courtMode, setCourtMode] = useState<CourtMode>('half');
  const [perspective, setPerspective] = useState<CounterPerspective>('offense');
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [secondaryText, setSecondaryText] = useState('');
  const [whyItWorks, setWhyItWorks] = useState('');
  const [mode, setMode] = useState<BuilderToolMode>('move');
  const [arrowType, setArrowType] = useState<DiagramType>('cut');
  const [stepIdx, setStepIdx] = useState(0);
  const [steps, setSteps] = useState<PlayStep[]>(() => createDefaultPlaySteps('half'));

  useEffect(() => {
    if (!isOpen) return;
    const draft = buildInitialDraft({ isPlayMode, play, editingItem });
    setCourtMode(draft.courtMode);
    setPerspective(draft.perspective);
    setName(draft.name);
    setNameError(null);
    setSecondaryText(draft.secondaryText);
    setWhyItWorks(draft.whyItWorks);
    setSteps(draft.steps);
    setMode('move');
    setStepIdx(0);
  }, [isOpen, isPlayMode, play, editingItem]);

  const handleNameChange = (val: string) => {
    setName(val);
    if (nameError && val.trim()) setNameError(null);
  };

  const currentStep = steps[stepIdx] || steps[0];

  const updateCurrentStep = (updater: (step: PlayStep) => PlayStep) => {
    setSteps((prev) => prev.map((step, idx) => (idx === stepIdx ? updater(step) : step)));
  };

  const handleCourtModeChange = (nextMode: CourtMode) => {
    setCourtMode(nextMode);
    if (!isPlayMode || editingItem) return;
    setSteps(createDefaultPlaySteps(nextMode));
    setStepIdx(0);
  };

  const handleAutoArrows = () => {
    if (stepIdx === 0) {
      showToast('Move to Step 1+ to auto-generate arrows');
      return;
    }
    const generated = autoGenerateStepArrows(
      steps[stepIdx - 1],
      currentStep,
      isPlayMode ? 'offense' : perspective
    );
    updateCurrentStep((step) => ({ ...step, diagrams: generated }));
    showToast(`Generated ${generated.length} arrow${generated.length === 1 ? '' : 's'}`);
  };

  const handleAddStep = () => {
    if (steps.length >= MAX_CUSTOM_STEPS) {
      showToast(`Maximum ${MAX_CUSTOM_STEPS} steps`);
      return;
    }
    setSteps((prev) => [...prev, createClonedNextStep(prev)]);
    setStepIdx(steps.length);
  };

  const handleDeleteStep = () => {
    if (steps.length <= 2 || stepIdx === 0) return;
    setSteps((prev) =>
      prev
        .filter((_, idx) => idx !== stepIdx)
        .map((s, idx) => ({ ...s, label: idx === 0 ? 'Setup' : `Step ${idx}` }))
    );
    setStepIdx((prev) => Math.max(0, prev - 1));
  };

  const handleSave = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      const msg = isPlayMode
        ? 'Enter a play name before saving.'
        : 'Enter a counter name before saving.';
      setNameError(msg);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(null);

    if (isPlayMode) {
      onSavePlay(
        buildSavedPlay({
          editingItem,
          courtMode,
          name: trimmedName,
          category: secondaryText,
          whyItWorks,
          steps,
        })
      );
      onClose();
      return;
    }

    onSaveCounter(
      play.id,
      buildSavedCounter({
        editingItem,
        play,
        perspective,
        name: trimmedName,
        trigger: secondaryText,
        whyItWorks,
        steps,
      })
    );
    onClose();
  };

  return {
    courtMode,
    perspective,
    setPerspective,
    name,
    nameError,
    nameInputRef,
    setName: handleNameChange,
    secondaryText,
    setSecondaryText,
    whyItWorks,
    setWhyItWorks,
    mode,
    setMode,
    arrowType,
    setArrowType,
    stepIdx,
    setStepIdx,
    steps,
    currentStep,
    updateCurrentStep,
    handleCourtModeChange,
    handleAutoArrows,
    handleAddStep,
    handleDeleteStep,
    handleSave,
  };
}
