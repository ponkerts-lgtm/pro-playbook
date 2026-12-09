import { useState } from 'react';
import type { CounterPlay, Play, PlaySequence, PlayStep } from '../../types/playbook';
import type { QuizController } from '../../hooks/useQuizMode';
import { SegmentedControl } from '../ui';
import { CoachCalloutCard } from './CoachCalloutCard';
import { QuizModeCard } from './QuizModeCard';
import { TacticalAnalysisCard } from './TacticalAnalysisCard';
import { DiagramLegendCard } from './DiagramLegendCard';

type InspectorTab = 'notes' | 'legend';

const INSPECTOR_TABS: ReadonlyArray<{ value: InspectorTab; label: string }> = [
  { value: 'notes', label: 'Coaching Notes' },
  { value: 'legend', label: 'Symbol Key' },
];

export interface CoachingSidebarProps {
  isOpen: boolean;
  quiz: QuizController;
  activePlay: Play;
  activeCounter: CounterPlay | null;
  activeSequence: PlaySequence;
  currentStep: PlayStep;
  stepIndex: number;
  canEdit?: boolean;
  onEditPlay: (play: Play) => void;
  onDeletePlay: (play: Play) => void;
  onEditCounter: (counter: CounterPlay) => void;
  onDeleteCounter: (counter: CounterPlay) => void;
}

export function CoachingSidebar({
  isOpen,
  quiz,
  activePlay,
  activeCounter,
  activeSequence,
  currentStep,
  stepIndex,
  canEdit = true,
  onEditPlay,
  onDeletePlay,
  onEditCounter,
  onDeleteCounter,
}: CoachingSidebarProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('notes');

  if (!isOpen && !quiz.quizMode) return null;

  return (
    <aside className="w-full min-w-0 max-w-full lg:w-[300px] xl:w-[336px] 2xl:w-[356px] shrink-0 bg-panel border-t lg:border-t-0 lg:border-l border-hairline order-3 lg:h-[calc(100dvh-3.5rem)] flex flex-col">
      {!quiz.quizMode && (
        <div className="px-4 pt-3.5 pb-3 border-b border-hairline shrink-0">
          <SegmentedControl
            options={INSPECTOR_TABS}
            value={activeTab}
            onChange={setActiveTab}
            ariaLabel="Coaching panel section"
            fullWidth
          />
        </div>
      )}

      <div className="flex-1 min-w-0 overflow-y-auto">
        {quiz.quizMode ? (
          <div key="quiz-mode" className="animate-content-in">
            <QuizModeCard
              quiz={quiz.activeQuiz}
              revealed={quiz.quizRevealed}
              score={quiz.quizScore}
              onAnswer={quiz.handleAnswer}
              onNextQuestion={quiz.handleNextQuestion}
              onExitQuiz={quiz.exitQuizMode}
            />
          </div>
        ) : activeTab === 'notes' ? (
          <div
            key={`${activePlay.id}-${activeCounter?.id ?? 'main'}-${stepIndex}`}
            className="p-3.5 sm:p-5 space-y-6 animate-content-in min-w-0"
          >
            <CoachCalloutCard
              activePlay={activePlay}
              step={currentStep}
              stepIndex={stepIndex}
              totalSteps={activeSequence.steps.length}
              activeCounter={activeCounter}
              canEdit={canEdit}
              onEditPlay={onEditPlay}
              onDeletePlay={onDeletePlay}
              onEditCounter={onEditCounter}
              onDeleteCounter={onDeleteCounter}
            />

            <TacticalAnalysisCard
              whyItWorks={activeSequence.whyItWorks || activePlay.whyItWorks}
              staticCounters={activePlay.counters}
            />
          </div>
        ) : (
          <div key="legend-tab" className="p-3.5 sm:p-5 animate-content-in min-w-0">
            <DiagramLegendCard />
          </div>
        )}
      </div>
    </aside>
  );
}
