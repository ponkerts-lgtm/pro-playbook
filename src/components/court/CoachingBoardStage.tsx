import React, { useRef, useState } from 'react';
import type {
  AnimationFrame,
  CourtAppearance,
  CourtMode,
  CourtTheme,
  DiagramItem,
  PlayerId,
  Point,
  RosterLabels,
  TeamSide,
} from '../../types/playbook';
import type { DryEraseController } from '../../hooks/useDryEraseCanvas';
import { COURT_VIEWBOX } from '../../constants/court';
import { DEFAULT_COURT_APPEARANCE } from '../../constants/courtAppearance';
import { resolveContrastTheme } from '../../helpers/courtAppearance';
import { ERASER_STROKE_WIDTH } from '../../helpers/canvasDraw';
import { clientToCourtCoords } from '../../helpers/geometry';
import { DiagramMarkersDefs } from './DiagramMarkersDefs';
import { HalfCourtSurface } from './HalfCourtSurface';
import { DiagramLayer } from './DiagramLayer';
import { PlayerTokensLayer } from './PlayerTokensLayer';
import { DryEraseToolbar } from './DryEraseToolbar';
import { Button, RestartIcon } from '../ui';

export interface CoachingBoardStageProps {
  theme: CourtTheme;
  appearance?: CourtAppearance;
  courtMode?: CourtMode;
  presentMode?: boolean;
  rosterLabels: RosterLabels;
  diagrams: DiagramItem[];
  frame: AnimationFrame;
  isPlaying?: boolean;
  showDefense: boolean;
  showDiagrams: boolean;
  dryErase: DryEraseController;
  hasDraggedPositions?: boolean;
  onResetPositions?: () => void;
  onMovePlayer?: (team: TeamSide, id: PlayerId, coords: Point) => void;
}

export function CoachingBoardStage({
  theme,
  appearance = DEFAULT_COURT_APPEARANCE,
  courtMode = 'half',
  presentMode = false,
  rosterLabels,
  diagrams,
  frame,
  isPlaying = false,
  showDefense,
  showDiagrams,
  dryErase,
  hasDraggedPositions = false,
  onResetPositions,
  onMovePlayer,
}: CoachingBoardStageProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragTarget, setDragTarget] = useState<{ team: TeamSide; id: PlayerId } | null>(null);

  const canDragPlayers = !dryErase.drawMode && !isPlaying && Boolean(onMovePlayer);
  const contrastTheme = resolveContrastTheme(appearance.colors.floor);

  const handlePlayerPointerDown = (
    e: React.PointerEvent<SVGGElement>,
    team: TeamSide,
    id: PlayerId
  ) => {
    if (!canDragPlayers) return;
    e.stopPropagation();
    e.preventDefault();
    svgRef.current?.setPointerCapture?.(e.pointerId);
    setDragTarget({ team, id });
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragTarget || !svgRef.current || !onMovePlayer) return;
    e.preventDefault();
    const coords = clientToCourtCoords(svgRef.current, e.clientX, e.clientY);
    onMovePlayer(dragTarget.team, dragTarget.id, coords);
  };

  const handleSvgPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragTarget) setDragTarget(null);
    if (svgRef.current?.hasPointerCapture?.(e.pointerId)) {
      svgRef.current.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="w-full min-w-0 max-w-full flex-1 min-h-0 flex flex-col items-center justify-center gap-2.5">
      {/* Contextual Dry-Erase Dock in dedicated flow space (never overlaps court players) */}
      {(dryErase.drawMode || dryErase.strokeCount > 0) && (
        <div className="w-full min-w-0 flex justify-center shrink-0 animate-popover-in">
          <DryEraseToolbar
            drawMode={dryErase.drawMode}
            tool={dryErase.tool}
            strokeCount={dryErase.strokeCount}
            inkColor={dryErase.inkColor}
            onSelectTool={dryErase.selectTool}
            onSelectInk={dryErase.selectInk}
            onUndo={dryErase.undoStroke}
            onClear={dryErase.clearBoard}
          />
        </div>
      )}

      <div
        className={`relative w-full max-w-full rounded-2xl overflow-hidden transition-all duration-300 select-none ${
          presentMode ? 'court-stage-frame-present' : 'court-stage-frame'
        } ${isPlaying ? 'shadow-board-live' : 'shadow-board'}`}
        style={{ backgroundColor: appearance.colors.apron }}
      >
        <div
          ref={dryErase.containerRef}
          className="relative w-full"
          style={{ aspectRatio: COURT_VIEWBOX.aspectRatio }}
        >
          <svg
            ref={svgRef}
            viewBox={`0 0 ${COURT_VIEWBOX.width} ${COURT_VIEWBOX.height}`}
            className={`w-full h-full block ${canDragPlayers ? 'touch-none' : ''}`}
            xmlns="http://www.w3.org/2000/svg"
            onPointerMove={handleSvgPointerMove}
            onPointerUp={handleSvgPointerUp}
            onPointerCancel={handleSvgPointerUp}
          >
            <DiagramMarkersDefs idPrefix="main" />
            <HalfCourtSurface
              theme={theme}
              courtMode={courtMode}
              idPrefix="main"
              appearance={appearance}
            />
            <DiagramLayer
              diagrams={diagrams}
              theme={contrastTheme}
              visible={showDiagrams}
              idPrefix="main"
            />
            <PlayerTokensLayer
              offense={frame.offense}
              defense={frame.defense}
              ball={frame.ball}
              ballScale={frame.ballScale}
              rosterLabels={rosterLabels}
              showDefense={showDefense}
              theme={contrastTheme}
              idPrefix="main"
              interactive={canDragPlayers}
              onPlayerPointerDown={handlePlayerPointerDown}
            />
          </svg>

          <canvas
            ref={dryErase.canvasRef}
            className={`absolute inset-0 w-full h-full z-10 ${
              !dryErase.drawMode
                ? 'pointer-events-none'
                : dryErase.tool === 'eraser'
                  ? 'pointer-events-auto eraser-cursor'
                  : 'pointer-events-auto draw-cursor'
            }`}
            {...dryErase.pointerHandlers}
          />

          {dryErase.drawMode && dryErase.tool === 'eraser' && dryErase.eraserCursor && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-20 rounded-full border-2 border-ink bg-panel/35 shadow-panel"
              style={{
                width: ERASER_STROKE_WIDTH,
                height: ERASER_STROKE_WIDTH,
                left: dryErase.eraserCursor.x - ERASER_STROKE_WIDTH / 2,
                top: dryErase.eraserCursor.y - ERASER_STROKE_WIDTH / 2,
                boxShadow: '0 0 0 1.5px rgba(255, 255, 255, 0.85)',
              }}
            />
          )}

          {hasDraggedPositions && onResetPositions && (
            <div className="surface-popover absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-2 bg-panel border border-strong rounded-full pl-2.5 pr-1.5 py-1 shadow-floating animate-popover-in">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <span>Spots edited</span>
              </span>
              <Button
                variant="offenseSubtle"
                size="xs"
                onClick={onResetPositions}
                title="Restore players to play diagram coordinates"
                className="rounded-full"
              >
                <RestartIcon className="w-3.5 h-3.5" />
                <span>Reset</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
