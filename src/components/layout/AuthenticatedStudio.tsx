import { useCallback, useEffect } from 'react';
import type { BuilderKind, CounterPlay, Play } from '../../types/playbook';
import type { CloudStudioBootstrap } from '../../services/apiClient';
import type { CloudWorkspaceController } from '../../hooks/useCloudWorkspace';
import { formatPlayWatermark } from '../../helpers/playHelpers';
import { printPlaySheet } from '../../helpers/printExport';
import { useStudioDisplay } from '../../context/StudioDisplayContext';
import { usePlaybookState } from '../../hooks/usePlaybookState';
import { useCloudSyncEffects } from '../../hooks/useCloudSyncEffects';
import { useStudioShellState } from '../../hooks/useStudioShellState';
import { usePlayAnimation } from '../../hooks/usePlayAnimation';
import { useQuizMode } from '../../hooks/useQuizMode';
import { useDryEraseCanvas } from '../../hooks/useDryEraseCanvas';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';

import { AppHeader } from './AppHeader';
import { StudioModals } from './StudioModals';
import { PlaybookSidebar } from '../playbook/PlaybookSidebar';
import { CourtWorkspace, PresentModeBar } from '../court';
import { CoachingSidebar } from '../coaching';

export interface AuthenticatedStudioProps {
  cloud: CloudWorkspaceController;
  cloudStudio: CloudStudioBootstrap | null;
  suppressSyncRef: React.MutableRefObject<boolean>;
  warningSecondsLeft: number | null;
  extendSession: () => Promise<void>;
  showToast: (msg: string) => void;
}

export default function AuthenticatedStudio({
  cloud,
  cloudStudio,
  suppressSyncRef,
  warningSecondsLeft,
  extendSession,
  showToast,
}: AuthenticatedStudioProps) {
  const display = useStudioDisplay();
  const playbook = usePlaybookState(showToast);
  const { hydrateFromCloud } = playbook;
  const shell = useStudioShellState(Boolean(cloud.user));

  useEffect(() => {
    if (!cloudStudio) return;
    hydrateFromCloud({
      customPlays: cloudStudio.plays,
      customCountersByPlay: cloudStudio.countersByPlay,
      rosterLabels: cloudStudio.settings.rosterLabels,
    });
  }, [cloudStudio, hydrateFromCloud]);

  useCloudSyncEffects({
    cloud,
    theme: display.courtTheme,
    courtAppearance: display.courtAppearance.appearance,
    rosterLabels: playbook.rosterLabels,
    themePreference: display.themePreference,
    uiAccent: display.uiAccent,
    suppressSyncRef,
  });

  const animation = usePlayAnimation(playbook.activeSequence);
  const dryErase = useDryEraseCanvas(showToast);
  const quiz = useQuizMode({
    activeSequence: playbook.activeSequence,
    allPlays: playbook.allPlays,
    stopPlayback: animation.stopPlayback,
    goToStep: animation.goToStep,
  });

  const openStudio = useCallback(
    (kind: BuilderKind, editingItem: Play | CounterPlay | null = null) => {
      if (!cloud.canEditTeam) {
        showToast('Player accounts have view-only access.');
        return;
      }
      animation.stopPlayback();
      shell.openBuilder(kind, editingItem);
    },
    [animation, cloud.canEditTeam, shell, showToast]
  );

  const handlePrintPlay = useCallback(() => {
    const ok = printPlaySheet({
      play: playbook.activePlay,
      counter: playbook.activeCounter,
      sequence: playbook.activeSequence,
      rosterLabels: playbook.rosterLabels,
      mirrored: playbook.mirrored,
    });
    if (!ok) showToast('Pop-up blocked — allow pop-ups to print PDF');
  }, [playbook, showToast]);

  useKeyboardShortcuts({
    disabled: shell.builder.open || shell.cloudModalOpen,
    onTogglePlay: animation.togglePlay,
    onNextStep: animation.nextStep,
    onPrevStep: animation.prevStep,
    onRestart: animation.restart,
    onToggleDefense: () => display.setShowDefense((prev) => !prev),
    onToggleDrawMode: dryErase.toggleDrawMode,
    onToggleEraser: dryErase.toggleEraser,
    onTogglePresent: () => shell.setPresentMode((prev) => !prev),
    onEscape: shell.dismissAllOverlays,
  });

  const playWatermark = formatPlayWatermark(
    playbook.activePlay,
    playbook.activeCounter,
    playbook.mirrored
  );

  return (
    <div className="w-full max-w-[100vw] min-h-[100dvh] flex flex-col bg-canvas text-ink overflow-x-clip">
      {shell.presentMode ? (
        <PresentModeBar
          playWatermark={playWatermark}
          uiTheme={display.uiTheme}
          onToggleUiTheme={display.toggleUiTheme}
          mirrored={playbook.mirrored}
          showDefense={display.showDefense}
          showDiagrams={display.showDiagrams}
          hasDraggedPositions={animation.hasDraggedPositions}
          drawMode={dryErase.drawMode}
          onExit={() => shell.setPresentMode(false)}
          onToggleMirror={playbook.toggleMirrored}
          onToggleDefense={() => display.setShowDefense((prev) => !prev)}
          onToggleDiagrams={() => display.setShowDiagrams((prev) => !prev)}
          onResetPositions={animation.resetPositions}
          onToggleDrawMode={dryErase.toggleDrawMode}
        />
      ) : (
        <AppHeader
          activePlay={playbook.activePlay}
          activeCounter={playbook.activeCounter}
          uiTheme={display.uiTheme}
          onToggleUiTheme={display.toggleUiTheme}
          leftRailOpen={shell.leftRailOpen}
          onToggleLeftRail={() => shell.setLeftRailOpen((prev) => !prev)}
          rightPanelOpen={shell.rightPanelOpen}
          onToggleRightPanel={() => shell.setRightPanelOpen((prev) => !prev)}
          onPrintPlay={handlePrintPlay}
          onExportJson={playbook.exportPlaybook}
          onImportJson={playbook.importPlaybook}
          onTogglePresent={() => shell.setPresentMode(true)}
          onOpenShortcuts={() => shell.setShortcutsOpen(true)}
          onOpenMobilePlaybook={() => shell.setMobilePlaybookOpen(true)}
          cloudLabel={cloud.activeOrg ? cloud.activeOrg.name : null}
          canEdit={cloud.canEditTeam}
          onOpenCloudAccount={() => shell.setCloudModalOpen(true)}
        />
      )}

      <main className="w-full min-w-0 max-w-full flex-1 flex flex-col lg:flex-row min-h-0">
        {!shell.presentMode && (
          <PlaybookSidebar
            isOpen={shell.leftRailOpen}
            filteredPlays={playbook.filteredPlays}
            filterGroup={playbook.filterGroup}
            filterCounts={playbook.filterCounts}
            onFilterChange={playbook.setFilterGroup}
            searchQuery={playbook.searchQuery}
            onSearchChange={playbook.setSearchQuery}
            activePlayIndex={playbook.playIndex}
            customCountersByPlay={playbook.customCountersByPlay}
            onSelectPlay={playbook.selectPlay}
            onNewPlay={() => openStudio('play')}
            canEdit={cloud.canEditTeam}
            mobileDrawerOpen={shell.mobilePlaybookOpen}
            onCloseMobileDrawer={() => shell.setMobilePlaybookOpen(false)}
          />
        )}

        <CourtWorkspace
          presentMode={shell.presentMode}
          playbook={playbook}
          animation={animation}
          quiz={quiz}
          dryErase={dryErase}
          onAddCounter={() => openStudio('counter')}
          onOpenMobilePlaybook={() => shell.setMobilePlaybookOpen(true)}
          canEdit={cloud.canEditTeam}
        />

        {!shell.presentMode && (
          <CoachingSidebar
            isOpen={shell.rightPanelOpen}
            quiz={quiz}
            activePlay={playbook.activePlay}
            activeCounter={playbook.activeCounter}
            activeSequence={playbook.activeSequence}
            currentStep={animation.currentStep}
            stepIndex={animation.stepIndex}
            canEdit={cloud.canEditTeam}
            onEditPlay={(play) => openStudio('play', play)}
            onDeletePlay={(play) => {
              playbook.deleteCustomPlay(play);
              cloud.deleteCloudPlay(play.id);
            }}
            onEditCounter={(counter) => openStudio('counter', counter)}
            onDeleteCounter={(counter) => {
              playbook.deleteCustomCounter(playbook.activePlay.id, counter);
              cloud.deleteCloudCounter(counter.id);
            }}
          />
        )}
      </main>

      <StudioModals
        shortcutsOpen={shell.shortcutsOpen}
        onCloseShortcuts={() => shell.setShortcutsOpen(false)}
        cloudModalOpen={shell.cloudModalOpen}
        onCloseCloudModal={() => shell.setCloudModalOpen(false)}
        cloud={cloud}
        playbook={playbook}
        builder={shell.builder}
        onCloseBuilder={shell.closeBuilder}
        warningSecondsLeft={warningSecondsLeft}
        onExtendSession={extendSession}
        showToast={showToast}
      />
    </div>
  );
}
