import type { PlaybookController } from '../../hooks/usePlaybookState';
import type { PlayAnimationController } from '../../hooks/usePlayAnimation';
import type { QuizController } from '../../hooks/useQuizMode';
import type { DryEraseController } from '../../hooks/useDryEraseCanvas';
import { useStudioDisplay } from '../../context/StudioDisplayContext';
import { Badge, ChevronDownIcon } from '../ui';
import { BoardToolbar } from './BoardToolbar';
import { CounterPlaysBar } from './CounterPlaysBar';
import { CoachingBoardStage } from './CoachingBoardStage';
import { PlaybackControls } from './PlaybackControls';
import { PresentStepCaption } from './PresentModeBar';

export interface CourtWorkspaceProps {
  presentMode: boolean;
  playbook: PlaybookController;
  animation: PlayAnimationController;
  quiz: QuizController;
  dryErase: DryEraseController;
  onAddCounter: () => void;
  onOpenMobilePlaybook?: () => void;
  canEdit?: boolean;
}

export function CourtWorkspace({
  presentMode,
  playbook,
  animation,
  quiz,
  dryErase,
  onAddCounter,
  onOpenMobilePlaybook,
  canEdit = true,
}: CourtWorkspaceProps) {
  const { courtTheme, courtAppearance, showDefense, showDiagrams } = useStudioDisplay();

  return (
    <section
      className={`w-full min-w-0 max-w-full flex-1 flex flex-col items-center justify-between studio-canvas-vignette px-2.5 sm:px-6 py-2.5 sm:py-4 gap-2.5 sm:gap-3 order-1 lg:order-2 ${
        presentMode
          ? 'min-h-[calc(100dvh-3.5rem)]'
          : 'lg:h-[calc(100dvh-3.5rem)] lg:overflow-y-auto'
      }`}
    >
      {/* Mobile Active Play Selector Banner (visible < md where header hides breadcrumb) */}
      {!presentMode && (
        <button
          type="button"
          onClick={onOpenMobilePlaybook}
          className="md:hidden w-full min-w-0 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-panel border border-hairline shadow-panel active:scale-[0.99] transition-all shrink-0 text-left"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-display text-sm font-bold text-ink truncate">
                {playbook.activePlay.playName}
              </span>
              {playbook.activeCounter && (
                <Badge
                  tone={playbook.activeCounter.perspective === 'defense' ? 'defense' : 'offense'}
                >
                  {playbook.activeCounter.name}
                </Badge>
              )}
            </div>
            <div className="text-xs text-ink-muted truncate">
              {playbook.activePlay.coach} · {playbook.activePlay.category}
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-accent-ink shrink-0">
            <span>Switch</span>
            <ChevronDownIcon className="w-3.5 h-3.5" />
          </span>
        </button>
      )}

      {/* Top Studio Strip: stacked cleanly on mobile, side-by-side on sm+ */}
      {!presentMode && (
        <div className="relative z-30 w-full max-w-[780px] min-w-0 mx-auto flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2 shrink-0">
          <CounterPlaysBar
            counters={playbook.activeCounters}
            activeCounterId={playbook.counterId}
            onSelectCounter={playbook.selectCounter}
            onAddCounter={onAddCounter}
            canEdit={canEdit}
          />

          <BoardToolbar
            courtMode={playbook.activeCourtMode}
            onCourtModeChange={playbook.setCourtModeOverride}
            mirrored={playbook.mirrored}
            onToggleMirror={playbook.toggleMirrored}
            quizMode={quiz.quizMode}
            onToggleQuizMode={quiz.toggleQuizMode}
            rosterLabels={playbook.rosterLabels}
            onUpdateRosterLabel={playbook.updateRosterLabel}
            drawMode={dryErase.drawMode}
            onToggleDrawMode={dryErase.toggleDrawMode}
            canEdit={canEdit}
          />
        </div>
      )}

      <CoachingBoardStage
        theme={courtTheme}
        appearance={courtAppearance.appearance}
        courtMode={playbook.activeCourtMode}
        presentMode={presentMode}
        rosterLabels={playbook.rosterLabels}
        diagrams={animation.currentStep.diagrams}
        frame={animation.frame}
        isPlaying={animation.isPlaying}
        showDefense={showDefense}
        showDiagrams={showDiagrams && (!quiz.quizMode || quiz.quizRevealed)}
        dryErase={dryErase}
        hasDraggedPositions={animation.hasDraggedPositions}
        onResetPositions={animation.resetPositions}
        onMovePlayer={animation.moveLivePlayer}
      />

      {presentMode && <PresentStepCaption step={animation.currentStep} />}

      <PlaybackControls
        steps={playbook.activeSequence.steps}
        stepIndex={animation.stepIndex}
        isPlaying={animation.isPlaying}
        loop={animation.loop}
        speed={animation.speed}
        onSelectStep={animation.selectStep}
        onRestart={animation.restart}
        onPrev={animation.prevStep}
        onTogglePlay={animation.togglePlay}
        onNext={animation.nextStep}
        onToggleLoop={() => animation.setLoop((prev) => !prev)}
        onSpeedChange={animation.setSpeed}
      />
    </section>
  );
}
