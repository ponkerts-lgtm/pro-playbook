import type { AnimationFrame, PlayerId, PlayerPose, PlayStep, Point } from '../types/playbook';
import { PLAYER_IDS } from '../constants/court';
import {
  easeInOutCubic,
  getBallCoordsForHolder,
  lerp,
  quadBezierPoint,
} from './geometry';

export function buildStaticFrame(step: PlayStep): AnimationFrame {
  return {
    offense: step.offense,
    defense: step.defense,
    ball: getBallCoordsForHolder(step.offense, step.ballHolder),
    ballScale: 1,
  };
}

function interpolateBall(
  currOffense: PlayerPose,
  fromHolder: PlayerId,
  toHolder: PlayerId,
  rawT: number,
  passWin: [number, number]
): { ball: Point; ballScale: number } {
  if (fromHolder === toHolder) {
    return { ball: getBallCoordsForHolder(currOffense, toHolder), ballScale: 1 };
  }

  const [pStart, pEnd] = passWin;
  if (rawT <= pStart) {
    return { ball: getBallCoordsForHolder(currOffense, fromHolder), ballScale: 1 };
  }
  if (rawT >= pEnd) {
    return { ball: getBallCoordsForHolder(currOffense, toHolder), ballScale: 1 };
  }

  const pt = easeInOutCubic((rawT - pStart) / (pEnd - pStart));
  const bFrom = getBallCoordsForHolder(currOffense, fromHolder);
  const bTo = getBallCoordsForHolder(currOffense, toHolder);
  return {
    ball: { x: lerp(bFrom.x, bTo.x, pt), y: lerp(bFrom.y, bTo.y, pt) },
    ballScale: 1 + Math.sin(pt * Math.PI) * 0.24,
  };
}

export function computeInterpolatedFrame(params: {
  fromStep: PlayStep;
  toStep: PlayStep;
  fromIdx: number;
  toIdx: number;
  rawT: number;
}): AnimationFrame {
  const { fromStep, toStep, fromIdx, toIdx, rawT } = params;
  const t = easeInOutCubic(rawT);
  const currOffense = {} as PlayerPose;
  const currDefense = {} as PlayerPose;

  for (const id of PLAYER_IDS) {
    const op0 = fromStep.offense[id];
    const op2 = toStep.offense[id];
    const curveCtrl = toStep.curves?.[id];
    currOffense[id] =
      curveCtrl && toIdx === fromIdx + 1
        ? quadBezierPoint(op0, curveCtrl, op2, t)
        : { x: lerp(op0.x, op2.x, t), y: lerp(op0.y, op2.y, t) };

    const dp0 = fromStep.defense[id];
    const dp2 = toStep.defense[id];
    currDefense[id] = { x: lerp(dp0.x, dp2.x, t), y: lerp(dp0.y, dp2.y, t) };
  }

  const { ball, ballScale } = interpolateBall(
    currOffense,
    fromStep.ballHolder,
    toStep.ballHolder,
    rawT,
    toStep.passWindow || [0.15, 0.65]
  );

  return { offense: currOffense, defense: currDefense, ball, ballScale };
}
