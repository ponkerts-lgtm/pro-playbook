import type {
  CounterPerspective,
  CounterPlay,
  CustomCountersMap,
  DiagramItem,
  Play,
  PlayerId,
  PlayerPose,
  PlaySequence,
  PlayStep,
  Point,
} from '../types/playbook';
import { COURT_VIEWBOX, PLAYER_IDS } from '../constants/court';

export { getDefaultPoseForCourtMode } from './courtPoses';
export { buildQuizForStep } from './quizHelpers';

export function clonePose(pose: PlayerPose): PlayerPose {
  const out = {} as PlayerPose;
  for (const id of PLAYER_IDS) {
    out[id] = { x: Math.round(pose[id].x), y: Math.round(pose[id].y) };
  }
  return out;
}

export function cloneSteps(steps: PlayStep[]): PlayStep[] {
  return steps.map((step, idx) => ({
    label: idx === 0 ? 'Setup' : `Step ${idx}`,
    title: step.title || '',
    desc: step.desc || '',
    cues: [...(step.cues || [])],
    ballHolder: step.ballHolder,
    passWindow: step.passWindow ? [step.passWindow[0], step.passWindow[1]] : [0.12, 0.65],
    offense: clonePose(step.offense),
    defense: clonePose(step.defense),
    diagrams: (step.diagrams || []).map((d) => ({
      ...d,
      from: { ...d.from },
      to: { ...d.to },
      ...(d.ctrl ? { ctrl: { ...d.ctrl } } : {}),
    })),
  }));
}

export function getAllCountersForPlay(
  play: Play | undefined,
  customCountersByPlay: CustomCountersMap
): CounterPlay[] {
  if (!play) return [];
  const builtIn = Array.isArray(play.counterPlays) ? play.counterPlays : [];
  const custom = Array.isArray(customCountersByPlay?.[play.id])
    ? customCountersByPlay[play.id]
    : [];
  return [...builtIn, ...custom];
}

export function formatPlayWatermark(
  play: Play,
  counter: CounterPlay | null,
  mirrored: boolean
): string {
  const mirrorTag = mirrored ? ' [L↔R]' : '';
  if (!counter) {
    return `${play.coach} / ${play.playName}${mirrorTag}`;
  }
  const roleLabel = counter.perspective === 'defense' ? 'BREAK' : 'COUNTER';
  return `${play.playName} / ${roleLabel}: ${counter.name}${mirrorTag}`;
}

export function mirrorSequenceHorizontally<T extends PlaySequence>(sequence: T): T {
  const flipX = (x: number): number => COURT_VIEWBOX.width - x;
  const flipPt = (pt: Point): Point => ({ x: flipX(pt.x), y: pt.y });

  const flipPose = (pose: PlayerPose): PlayerPose => {
    const out = {} as PlayerPose;
    for (const id of PLAYER_IDS) {
      out[id] = flipPt(pose[id]);
    }
    return out;
  };

  return {
    ...sequence,
    steps: sequence.steps.map((step) => {
      let flippedCurves: Partial<Record<PlayerId, Point>> | undefined;
      if (step.curves) {
        flippedCurves = {};
        for (const id of PLAYER_IDS) {
          const ctrl = step.curves[id];
          if (ctrl) flippedCurves[id] = flipPt(ctrl);
        }
      }

      return {
        ...step,
        offense: flipPose(step.offense),
        defense: flipPose(step.defense),
        curves: flippedCurves,
        diagrams: (step.diagrams || []).map((d) => ({
          ...d,
          from: flipPt(d.from),
          to: flipPt(d.to),
          ...(d.ctrl ? { ctrl: flipPt(d.ctrl) } : {}),
          ...(typeof d.angle === 'number' ? { angle: 180 - d.angle } : {}),
        })),
      };
    }),
  };
}

export function autoGenerateStepArrows(
  prevStep: PlayStep | undefined,
  currStep: PlayStep | undefined,
  perspective: CounterPerspective = 'offense'
): DiagramItem[] {
  if (!prevStep || !currStep) return [];
  const generated: DiagramItem[] = [];

  if (prevStep.ballHolder !== currStep.ballHolder) {
    generated.push({
      type: 'pass',
      from: { ...currStep.offense[prevStep.ballHolder] },
      to: { ...currStep.offense[currStep.ballHolder] },
      trimStart: 18,
      trimEnd: 18,
    });
  }

  for (const id of PLAYER_IDS) {
    const oDist = Math.hypot(
      currStep.offense[id].x - prevStep.offense[id].x,
      currStep.offense[id].y - prevStep.offense[id].y
    );
    if (oDist >= 14) {
      const isDribble = prevStep.ballHolder === id && currStep.ballHolder === id;
      generated.push({
        type: isDribble ? 'dribble' : 'cut',
        from: { ...prevStep.offense[id] },
        to: { ...currStep.offense[id] },
        trimStart: 18,
        trimEnd: 18,
      });
    }

    const dDist = Math.hypot(
      currStep.defense[id].x - prevStep.defense[id].x,
      currStep.defense[id].y - prevStep.defense[id].y
    );
    if (dDist >= 14 && perspective === 'defense') {
      generated.push({
        type: 'defCut',
        from: { ...prevStep.defense[id] },
        to: { ...currStep.defense[id] },
        trimStart: 12,
        trimEnd: 12,
      });
    }
  }

  return generated;
}
