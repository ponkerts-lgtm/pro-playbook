import type { CourtMode, PlayerId, RosterLabels } from '../../types/playbook';
import { PLAYER_IDS } from '../../constants/court';
import { useStudioDisplay } from '../../context/StudioDisplayContext';
import { isDefaultCourtAppearance } from '../../helpers/courtAppearance';
import { useDismissiblePopover } from '../../hooks/useDismissiblePopover';
import { Button, PenIcon, SlidersIcon, TargetIcon } from '../ui';
import { DisplayOptionsPopover } from './DisplayOptionsPopover';

export interface BoardToolbarProps {
  courtMode: CourtMode;
  onCourtModeChange: (mode: CourtMode) => void;
  mirrored: boolean;
  onToggleMirror: () => void;
  quizMode: boolean;
  onToggleQuizMode: () => void;
  rosterLabels: RosterLabels;
  onUpdateRosterLabel: (id: PlayerId, label: string) => void;
  drawMode: boolean;
  onToggleDrawMode: () => void;
  canEdit?: boolean;
}

export function BoardToolbar({
  courtMode,
  onCourtModeChange,
  mirrored,
  onToggleMirror,
  quizMode,
  onToggleQuizMode,
  rosterLabels,
  onUpdateRosterLabel,
  drawMode,
  onToggleDrawMode,
  canEdit = true,
}: BoardToolbarProps) {
  const { open: displayOpen, toggle: toggleDisplay, containerRef } = useDismissiblePopover();
  const { courtAppearance, showDefense, showDiagrams, themePreference, uiAccent } =
    useStudioDisplay();

  const hasCustomDisplay =
    mirrored ||
    !showDefense ||
    !showDiagrams ||
    !isDefaultCourtAppearance(courtAppearance.appearance) ||
    themePreference !== 'light' ||
    uiAccent !== 'orange' ||
    PLAYER_IDS.some((id) => Boolean(rosterLabels[id]));

  return (
    <div className="w-full sm:w-auto flex items-center justify-end gap-1.5 min-w-0 shrink-0">
      <Button
        variant={quizMode ? 'offenseSubtle' : 'secondary'}
        size="xs"
        onClick={onToggleQuizMode}
        aria-pressed={quizMode}
        title="Practice read-and-react decisions"
      >
        <TargetIcon className="w-3.5 h-3.5" />
        <span>Quiz</span>
      </Button>

      <Button
        variant={drawMode ? 'primary' : 'secondary'}
        size="xs"
        onClick={onToggleDrawMode}
        aria-pressed={drawMode}
        title="Dry-erase marker mode (M)"
      >
        <PenIcon className="w-3.5 h-3.5" />
        <span>Draw</span>
      </Button>

      <div className="sm:relative" ref={containerRef}>
        <Button
          variant={displayOpen ? 'offenseSubtle' : 'secondary'}
          size="xs"
          onClick={toggleDisplay}
          aria-expanded={displayOpen}
          aria-haspopup="dialog"
          title="Court surface, colors, center logo, theme, layers, and roster labels"
        >
          <SlidersIcon className="w-3.5 h-3.5" />
          <span>Display</span>
          {hasCustomDisplay && (
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
          )}
        </Button>

        {displayOpen && (
          <DisplayOptionsPopover
            courtMode={courtMode}
            onCourtModeChange={onCourtModeChange}
            mirrored={mirrored}
            onToggleMirror={onToggleMirror}
            rosterLabels={rosterLabels}
            onUpdateRosterLabel={onUpdateRosterLabel}
            canEdit={canEdit}
          />
        )}
      </div>
    </div>
  );
}
