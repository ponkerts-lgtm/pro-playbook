import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Play, PlaySequence, QuizQuestion, QuizScore } from '../types/playbook';
import { buildQuizForStep } from '../helpers/quizHelpers';

export interface QuizController {
  quizMode: boolean;
  quizRevealed: boolean;
  quizScore: QuizScore;
  activeQuiz: QuizQuestion | null;
  toggleQuizMode: () => void;
  exitQuizMode: () => void;
  handleAnswer: (isCorrect: boolean, answerStepIndex: number) => void;
  handleNextQuestion: () => void;
}

export function useQuizMode(params: {
  activeSequence: PlaySequence;
  allPlays: Play[];
  stopPlayback: () => void;
  goToStep: (idx: number, animate?: boolean) => void;
}): QuizController {
  const { activeSequence, allPlays, stopPlayback, goToStep } = params;
  const [quizMode, setQuizMode] = useState(false);
  const [quizStepTarget, setQuizStepTarget] = useState(1);
  const [quizRevealed, setQuizRevealed] = useState(false);
  const [quizScore, setQuizScore] = useState<QuizScore>({ correct: 0, total: 0 });

  useEffect(() => {
    setQuizStepTarget(1);
    setQuizRevealed(false);
  }, [activeSequence]);

  const activeQuiz = useMemo(() => {
    if (!quizMode) return null;
    return buildQuizForStep(activeSequence, quizStepTarget, allPlays);
  }, [quizMode, activeSequence, quizStepTarget, allPlays]);

  useEffect(() => {
    if (!quizMode || !activeQuiz || quizRevealed) return;
    stopPlayback();
    goToStep(activeQuiz.promptStepIndex, false);
  }, [quizMode, activeQuiz, quizRevealed, stopPlayback, goToStep]);

  const toggleQuizMode = useCallback(() => {
    if (quizMode) {
      setQuizMode(false);
      return;
    }
    setQuizStepTarget(1);
    setQuizRevealed(false);
    setQuizMode(true);
  }, [quizMode]);

  const exitQuizMode = useCallback(() => {
    setQuizMode(false);
    setQuizRevealed(false);
  }, []);

  const handleAnswer = useCallback(
    (isCorrect: boolean, answerStepIndex: number) => {
      if (quizRevealed) return;
      setQuizRevealed(true);
      setQuizScore((prev) => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1,
      }));
      goToStep(answerStepIndex, true);
    },
    [quizRevealed, goToStep]
  );

  const handleNextQuestion = useCallback(() => {
    const maxStep = Math.max(1, activeSequence.steps.length - 1);
    setQuizStepTarget((prev) => (prev >= maxStep ? 1 : prev + 1));
    setQuizRevealed(false);
  }, [activeSequence.steps.length]);

  return useMemo(
    () => ({
      quizMode,
      quizRevealed,
      quizScore,
      activeQuiz,
      toggleQuizMode,
      exitQuizMode,
      handleAnswer,
      handleNextQuestion,
    }),
    [
      quizMode,
      quizRevealed,
      quizScore,
      activeQuiz,
      toggleQuizMode,
      exitQuizMode,
      handleAnswer,
      handleNextQuestion,
    ]
  );
}
