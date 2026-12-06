import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  AnimationFrame,
  PlayerId,
  PlaySequence,
  PlayStep,
  Point,
  TeamSide,
} from '../types/playbook';
import {
  BASE_ANIMATION_MS,
  LOOP_END_DELAY_MS,
  LOOP_RESTART_DELAY_MS,
  STEP_DWELL_MS,
} from '../constants/court';
import { buildStaticFrame, computeInterpolatedFrame } from '../helpers/animationMath';
import { getBallCoordsForHolder } from '../helpers/geometry';

export interface PlayAnimationController {
  stepIndex: number;
  currentStep: PlayStep;
  frame: AnimationFrame;
  hasDraggedPositions: boolean;
  moveLivePlayer: (team: TeamSide, id: PlayerId, coords: Point) => void;
  resetPositions: () => void;
  isPlaying: boolean;
  loop: boolean;
  setLoop: React.Dispatch<React.SetStateAction<boolean>>;
  speed: number;
  setSpeed: (speed: number) => void;
  startPlayback: () => void;
  stopPlayback: () => void;
  togglePlay: () => void;
  restart: () => void;
  prevStep: () => void;
  nextStep: () => void;
  selectStep: (idx: number) => void;
  goToStep: (targetIdx: number, animate?: boolean) => void;
}

export function usePlayAnimation(sequence: PlaySequence): PlayAnimationController {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [hasDraggedPositions, setHasDraggedPositions] = useState(false);
  const [frame, setFrame] = useState<AnimationFrame>(() => buildStaticFrame(sequence.steps[0]));

  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepIndexRef = useRef(0);
  const isPlayingRef = useRef(false);
  const loopRef = useRef(loop);
  const speedRef = useRef(speed);
  const sequenceRef = useRef(sequence);

  useEffect(() => {
    loopRef.current = loop;
  }, [loop]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    sequenceRef.current = sequence;
  }, [sequence]);

  const cancelTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const stopPlayback = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    cancelTimers();
  }, [cancelTimers]);

  useEffect(() => {
    stopPlayback();
    stepIndexRef.current = 0;
    setStepIndex(0);
    setHasDraggedPositions(false);
    setFrame(buildStaticFrame(sequence.steps[0]));
  }, [sequence, stopPlayback]);

  useEffect(() => () => cancelTimers(), [cancelTimers]);

  const animateStepTransition = useCallback(
    (fromIdx: number, toIdx: number, onComplete?: () => void) => {
      cancelTimers();
      const seq = sequenceRef.current;
      const fromStep = seq.steps[fromIdx];
      const toStep = seq.steps[toIdx];
      if (!fromStep || !toStep) return;

      stepIndexRef.current = toIdx;
      setStepIndex(toIdx);
      setHasDraggedPositions(false);

      const duration = BASE_ANIMATION_MS / speedRef.current;
      const startTime = performance.now();

      const tick = (now: number) => {
        const rawT = Math.min(1, (now - startTime) / duration);
        setFrame(computeInterpolatedFrame({ fromStep, toStep, fromIdx, toIdx, rawT }));

        if (rawT < 1) {
          rafRef.current = requestAnimationFrame(tick);
          return;
        }
        rafRef.current = null;
        onComplete?.();
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [cancelTimers]
  );

  const goToStep = useCallback(
    (targetIdx: number, animate = true) => {
      const seq = sequenceRef.current;
      const clamped = Math.max(0, Math.min(seq.steps.length - 1, targetIdx));
      const prevIdx = stepIndexRef.current;

      if (!animate || prevIdx === clamped) {
        cancelTimers();
        stepIndexRef.current = clamped;
        setStepIndex(clamped);
        setHasDraggedPositions(false);
        setFrame(buildStaticFrame(seq.steps[clamped]));
        return;
      }

      animateStepTransition(prevIdx, clamped);
    },
    [animateStepTransition, cancelTimers]
  );

  const startPlayback = useCallback(() => {
    const seq = sequenceRef.current;
    isPlayingRef.current = true;
    setIsPlaying(true);

    if (stepIndexRef.current >= seq.steps.length - 1) {
      goToStep(0, false);
    }

    const scheduleDwell = (nextFn: () => void) => {
      if (!isPlayingRef.current) return;
      timeoutRef.current = setTimeout(nextFn, STEP_DWELL_MS / speedRef.current);
    };

    const scheduleLoopRestart = (nextFn: () => void) => {
      timeoutRef.current = setTimeout(() => {
        if (!isPlayingRef.current) return;
        goToStep(0, false);
        timeoutRef.current = setTimeout(nextFn, LOOP_RESTART_DELAY_MS / speedRef.current);
      }, LOOP_END_DELAY_MS / speedRef.current);
    };

    const advanceNext = () => {
      if (!isPlayingRef.current) return;
      const activeSeq = sequenceRef.current;
      const current = stepIndexRef.current;

      if (current < activeSeq.steps.length - 1) {
        animateStepTransition(current, current + 1, () => scheduleDwell(advanceNext));
        return;
      }

      if (loopRef.current) {
        scheduleLoopRestart(advanceNext);
        return;
      }

      isPlayingRef.current = false;
      setIsPlaying(false);
    };

    const initialDelay = stepIndexRef.current === 0 ? 280 / speedRef.current : 80;
    timeoutRef.current = setTimeout(advanceNext, initialDelay);
  }, [animateStepTransition, goToStep]);

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      stopPlayback();
      return;
    }
    startPlayback();
  }, [startPlayback, stopPlayback]);

  const restart = useCallback(() => {
    stopPlayback();
    goToStep(0, false);
  }, [goToStep, stopPlayback]);

  const prevStep = useCallback(() => {
    stopPlayback();
    if (stepIndexRef.current <= 0) return;
    goToStep(stepIndexRef.current - 1, true);
  }, [goToStep, stopPlayback]);

  const nextStep = useCallback(() => {
    stopPlayback();
    if (stepIndexRef.current >= sequenceRef.current.steps.length - 1) return;
    goToStep(stepIndexRef.current + 1, true);
  }, [goToStep, stopPlayback]);

  const selectStep = useCallback(
    (idx: number) => {
      stopPlayback();
      if (idx === stepIndexRef.current && idx > 0) {
        animateStepTransition(idx - 1, idx);
        return;
      }
      goToStep(idx, true);
    },
    [animateStepTransition, goToStep, stopPlayback]
  );

  const moveLivePlayer = useCallback((team: TeamSide, id: PlayerId, coords: Point) => {
    if (isPlayingRef.current) return;
    const seq = sequenceRef.current;
    const step = seq.steps[Math.min(stepIndexRef.current, seq.steps.length - 1)] || seq.steps[0];
    setHasDraggedPositions(true);
    setFrame((prev) => {
      const nextTeam = { ...prev[team], [id]: coords };
      const nextOffense = team === 'offense' ? nextTeam : prev.offense;
      return {
        ...prev,
        [team]: nextTeam,
        ball: getBallCoordsForHolder(nextOffense, step.ballHolder),
      };
    });
  }, []);

  const resetPositions = useCallback(() => {
    const seq = sequenceRef.current;
    const step = seq.steps[Math.min(stepIndexRef.current, seq.steps.length - 1)] || seq.steps[0];
    setHasDraggedPositions(false);
    setFrame(buildStaticFrame(step));
  }, []);

  const currentStep =
    sequence.steps[Math.min(stepIndex, sequence.steps.length - 1)] || sequence.steps[0];

  return {
    stepIndex,
    currentStep,
    frame,
    hasDraggedPositions,
    moveLivePlayer,
    resetPositions,
    isPlaying,
    loop,
    setLoop,
    speed,
    setSpeed,
    startPlayback,
    stopPlayback,
    togglePlay,
    restart,
    prevStep,
    nextStep,
    selectStep,
    goToStep,
  };
}
