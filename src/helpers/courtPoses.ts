import type { CourtMode, DefaultCourtPose } from '../types/playbook';

const COURT_DEFAULT_POSES: Record<CourtMode, DefaultCourtPose> = {
  full: {
    ballHolder: 5,
    offense: {
      1: { x: 280, y: 382 },
      2: { x: 155, y: 315 },
      3: { x: 405, y: 315 },
      4: { x: 280, y: 250 },
      5: { x: 280, y: 472 },
    },
    defense: {
      1: { x: 245, y: 356 },
      2: { x: 315, y: 356 },
      3: { x: 280, y: 286 },
      4: { x: 195, y: 214 },
      5: { x: 365, y: 214 },
    },
  },
  blob: {
    ballHolder: 3,
    offense: {
      1: { x: 202, y: 212 },
      2: { x: 358, y: 212 },
      3: { x: 342, y: 24 },
      4: { x: 202, y: 112 },
      5: { x: 358, y: 112 },
    },
    defense: {
      1: { x: 220, y: 190 },
      2: { x: 340, y: 190 },
      3: { x: 332, y: 64 },
      4: { x: 224, y: 108 },
      5: { x: 334, y: 108 },
    },
  },
  slob: {
    ballHolder: 3,
    offense: {
      1: { x: 280, y: 336 },
      2: { x: 362, y: 214 },
      3: { x: 534, y: 236 },
      4: { x: 202, y: 214 },
      5: { x: 280, y: 122 },
    },
    defense: {
      1: { x: 280, y: 298 },
      2: { x: 344, y: 186 },
      3: { x: 492, y: 236 },
      4: { x: 220, y: 186 },
      5: { x: 280, y: 102 },
    },
  },
  half: {
    ballHolder: 1,
    offense: {
      1: { x: 280, y: 344 },
      2: { x: 472, y: 228 },
      3: { x: 88, y: 228 },
      4: { x: 200, y: 214 },
      5: { x: 374, y: 112 },
    },
    defense: {
      1: { x: 280, y: 306 },
      2: { x: 432, y: 210 },
      3: { x: 128, y: 210 },
      4: { x: 220, y: 184 },
      5: { x: 344, y: 108 },
    },
  },
};

export function getDefaultPoseForCourtMode(courtMode: CourtMode = 'half'): DefaultCourtPose {
  return COURT_DEFAULT_POSES[courtMode] || COURT_DEFAULT_POSES.half;
}
