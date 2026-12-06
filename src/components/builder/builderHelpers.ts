import type {
  CounterPerspective,
  CounterPlay,
  CourtMode,
  Play,
  PlayStep,
} from '../../types/playbook';
import { clonePose, cloneSteps, getDefaultPoseForCourtMode } from '../../helpers/playHelpers';

const TEAM_LABELS_BY_COURT: Record<CourtMode, string> = {
  full: 'Full Court',
  blob: 'Baseline OOB',
  slob: 'Sideline OOB',
  half: 'Half Court',
};

export interface BuilderDraft {
  courtMode: CourtMode;
  perspective: CounterPerspective;
  name: string;
  secondaryText: string;
  whyItWorks: string;
  steps: PlayStep[];
}

export function createDefaultCounterSteps(play: Play): PlayStep[] {
  const baseStep = play.steps[0];
  return [
    {
      label: 'Setup',
      title: 'Counter Setup',
      desc: `Starts from ${play.playName} alignment when the defense adjusts.`,
      cues: ["Read the defender's positioning before initiating the counter."],
      ballHolder: baseStep.ballHolder,
      passWindow: [0.12, 0.65],
      offense: clonePose(baseStep.offense),
      defense: clonePose(baseStep.defense),
      diagrams: [],
    },
    {
      label: 'Step 1',
      title: 'Counter Execution',
      desc: 'Drag players to their new spots and click Auto-Arrows (or Draw Arrow) to diagram the counter.',
      cues: ['Attack the space left open by the defensive adjustment.'],
      ballHolder: baseStep.ballHolder,
      passWindow: [0.12, 0.65],
      offense: clonePose(baseStep.offense),
      defense: clonePose(baseStep.defense),
      diagrams: [],
    },
  ];
}

export function createDefaultPlaySteps(courtMode: CourtMode): PlayStep[] {
  const pose = getDefaultPoseForCourtMode(courtMode);
  return [
    {
      label: 'Setup',
      title: 'Initial Alignment',
      desc: 'Set your starting offensive and defensive positions on the court.',
      cues: ['Establish crisp spacing before triggering the first action.'],
      ballHolder: pose.ballHolder,
      passWindow: [0.12, 0.65],
      offense: clonePose(pose.offense),
      defense: clonePose(pose.defense),
      diagrams: [],
    },
    {
      label: 'Step 1',
      title: 'Primary Action',
      desc: 'Drag players to their target spots and click Auto-Arrows or Draw Arrow.',
      cues: ['Time the screen and cut together.'],
      ballHolder: pose.ballHolder,
      passWindow: [0.12, 0.65],
      offense: clonePose(pose.offense),
      defense: clonePose(pose.defense),
      diagrams: [],
    },
  ];
}

export function buildInitialDraft(params: {
  isPlayMode: boolean;
  play: Play;
  editingItem: Play | CounterPlay | null;
}): BuilderDraft {
  const { isPlayMode, play, editingItem } = params;

  if (isPlayMode && editingItem && 'playName' in editingItem) {
    return {
      courtMode: editingItem.courtMode || 'half',
      perspective: 'offense',
      name: editingItem.playName || '',
      secondaryText: editingItem.category || 'Custom Set',
      whyItWorks: editingItem.whyItWorks || '',
      steps: cloneSteps(editingItem.steps),
    };
  }

  if (isPlayMode) {
    return {
      courtMode: 'half',
      perspective: 'offense',
      name: '',
      secondaryText: 'Custom Set',
      whyItWorks: '',
      steps: createDefaultPlaySteps('half'),
    };
  }

  if (editingItem && 'perspective' in editingItem) {
    return {
      courtMode: play.courtMode || 'half',
      perspective: editingItem.perspective || 'offense',
      name: editingItem.name || '',
      secondaryText: editingItem.trigger || '',
      whyItWorks: editingItem.whyItWorks || '',
      steps: cloneSteps(editingItem.steps),
    };
  }

  return {
    courtMode: play.courtMode || 'half',
    perspective: 'offense',
    name: '',
    secondaryText: '',
    whyItWorks: '',
    steps: createDefaultCounterSteps(play),
  };
}

export function createClonedNextStep(steps: PlayStep[]): PlayStep {
  const last = steps[steps.length - 1];
  const nextNum = steps.length;
  return {
    label: `Step ${nextNum}`,
    title: `Step ${nextNum}`,
    desc: '',
    cues: [],
    ballHolder: last.ballHolder,
    passWindow: [0.12, 0.65],
    offense: clonePose(last.offense),
    defense: clonePose(last.defense),
    diagrams: [],
  };
}

export function normalizeBuilderSteps(steps: PlayStep[]): PlayStep[] {
  return steps.map((s, idx) => ({
    ...s,
    label: idx === 0 ? 'Setup' : `Step ${idx}`,
    title: s.title.trim() || (idx === 0 ? 'Setup' : `Step ${idx}`),
    cues: (s.cues || []).map((c) => c.trim()).filter(Boolean),
    passWindow: [0.12, 0.65],
  }));
}

export function buildSavedPlay(params: {
  editingItem: Play | CounterPlay | null;
  courtMode: CourtMode;
  name: string;
  category: string;
  whyItWorks: string;
  steps: PlayStep[];
}): Play {
  const { editingItem, courtMode, name, category, whyItWorks, steps } = params;
  const existingPlay = editingItem && 'playName' in editingItem ? editingItem : null;
  const normalizedSteps = normalizeBuilderSteps(steps);

  return {
    id: existingPlay?.id || `custom-play-${Date.now()}`,
    group: 'custom',
    isCustom: true,
    courtMode,
    coach: 'Coach Custom',
    team: TEAM_LABELS_BY_COURT[courtMode] || 'Half Court',
    playName: name,
    subtitle: normalizedSteps[1]?.title || 'Custom Tactical Play',
    category: category.trim() || 'Custom Set',
    whyItWorks: whyItWorks.trim() || 'Custom play designed on the interactive coaching board.',
    counters: existingPlay?.counters || [],
    counterPlays: existingPlay?.counterPlays || [],
    steps: normalizedSteps,
  };
}

export function buildSavedCounter(params: {
  editingItem: Play | CounterPlay | null;
  play: Play;
  perspective: CounterPerspective;
  name: string;
  trigger: string;
  whyItWorks: string;
  steps: PlayStep[];
}): CounterPlay {
  const { editingItem, play, perspective, name, trigger, whyItWorks, steps } = params;
  const existingCounter = editingItem && 'perspective' in editingItem ? editingItem : null;
  const defaultTrigger =
    perspective === 'defense'
      ? `How to break ${play.playName}.`
      : `Offensive counter to ${play.playName}.`;

  return {
    id: existingCounter?.id || `custom-${Date.now()}`,
    name,
    perspective,
    trigger: trigger.trim() || defaultTrigger,
    whyItWorks:
      whyItWorks.trim() || 'Custom coach counter-play designed on the interactive tactical board.',
    isCustom: true,
    steps: normalizeBuilderSteps(steps),
  };
}
