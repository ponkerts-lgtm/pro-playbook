import type { Play, PlaySequence, QuizQuestion } from '../types/playbook';

const FALLBACK_DISTRACTORS: readonly string[] = [
  'Reset back to half-court and hold for an isolation',
  'Skip directly to the opposite corner without screening',
  'Force a contested baseline fadeaway over double coverage',
  'Call off the screen and dribble back out to the logo',
];

function collectStepTitlePool(allPlays: Play[], excludeTitle: string): string[] {
  const pool: string[] = [];
  for (const play of allPlays) {
    for (const step of play.steps || []) {
      if (!step.title || step.title === excludeTitle || pool.includes(step.title)) continue;
      pool.push(step.title);
    }
  }
  return pool;
}

export function buildQuizForStep(
  sequence: PlaySequence | null | undefined,
  stepIndex: number,
  allPlays: Play[] = []
): QuizQuestion | null {
  const steps = sequence?.steps || [];
  if (steps.length < 2) return null;

  const targetIdx = Math.min(Math.max(1, stepIndex), steps.length - 1);
  const setupStep = steps[targetIdx - 1];
  const answerStep = steps[targetIdx];
  const setupTitle = setupStep.title?.trim() || `Step ${targetIdx}`;
  const answerTitle = answerStep.title?.trim() || `Step ${targetIdx + 1}`;

  const pool = collectStepTitlePool(allPlays, answerTitle);
  const seed = (answerTitle.length + targetIdx * 7) % Math.max(1, pool.length);

  const distractors: string[] = [];
  for (let i = 0; i < pool.length && distractors.length < 3; i++) {
    const candidate = pool[(seed + i * 5) % pool.length];
    if (candidate === answerTitle || distractors.includes(candidate)) continue;
    distractors.push(candidate);
  }

  for (const fallback of FALLBACK_DISTRACTORS) {
    if (distractors.length >= 3) break;
    if (fallback === answerTitle || distractors.includes(fallback)) continue;
    distractors.push(fallback);
  }

  const options = [answerTitle, ...distractors.slice(0, 3)];
  const firstCode = answerTitle.charCodeAt(0) || 65;
  const shift = (firstCode + targetIdx) % options.length;
  const rotated = options.map((_, i) => options[(i + shift) % options.length]);

  return {
    promptStepIndex: targetIdx - 1,
    answerStepIndex: targetIdx,
    promptTitle: `After "${setupTitle}", what is the next action / read?`,
    correctOption: answerTitle,
    explanation: answerStep.desc,
    options: rotated,
  };
}
