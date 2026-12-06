import React, { useRef, useState } from 'react';
import type {
  BuilderToolMode,
  CourtMode,
  DiagramItem,
  DiagramType,
  PlayerId,
  PlayStep,
  Point,
  RosterLabels,
  TeamSide,
} from '../../types/playbook';
import { COURT_THEMES, COURT_VIEWBOX } from '../../constants/court';
import { clientToCourtCoords, getBallCoordsForHolder } from '../../helpers/geometry';
import { DiagramMarkersDefs } from '../court/DiagramMarkersDefs';
import { HalfCourtSurface } from '../court/HalfCourtSurface';
import { DiagramLayer } from '../court/DiagramLayer';
import { PlayerTokensLayer } from '../court/PlayerTokensLayer';

export interface BuilderMiniCourtProps {
  step: PlayStep;
  courtMode?: CourtMode;
  rosterLabels?: RosterLabels | null;
  mode: BuilderToolMode;
  arrowType: DiagramType;
  onMovePlayer: (team: TeamSide, id: PlayerId, coords: Point) => void;
  onAddArrow: (arrow: DiagramItem) => void;
}

export function BuilderMiniCourt({
  step,
  courtMode = 'half',
  rosterLabels = null,
  mode,
  arrowType,
  onMovePlayer,
  onAddArrow,
}: BuilderMiniCourtProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragTarget, setDragTarget] = useState<{ team: TeamSide; id: PlayerId } | null>(null);
  const [arrowDraft, setArrowDraft] = useState<{ from: Point; to: Point } | null>(null);

  const handlePlayerPointerDown = (
    e: React.PointerEvent<SVGGElement>,
    team: TeamSide,
    id: PlayerId
  ) => {
    if (mode !== 'move') return;
    e.stopPropagation();
    e.preventDefault();
    svgRef.current?.setPointerCapture?.(e.pointerId);
    setDragTarget({ team, id });
  };

  const handleSvgPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (mode !== 'arrow' || !svgRef.current) return;
    e.preventDefault();
    svgRef.current.setPointerCapture?.(e.pointerId);
    const start = clientToCourtCoords(svgRef.current, e.clientX, e.clientY);
    setArrowDraft({ from: start, to: start });
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const pt = clientToCourtCoords(svgRef.current, e.clientX, e.clientY);

    if (mode === 'move' && dragTarget) {
      onMovePlayer(dragTarget.team, dragTarget.id, pt);
      return;
    }
    if (mode === 'arrow' && arrowDraft) {
      setArrowDraft((prev) => (prev ? { ...prev, to: pt } : null));
    }
  };

  const handleSvgPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (svgRef.current?.hasPointerCapture?.(e.pointerId)) {
      svgRef.current.releasePointerCapture(e.pointerId);
    }

    if (dragTarget) setDragTarget(null);
    if (mode !== 'arrow' || !arrowDraft || !svgRef.current) return;

    const endPt = clientToCourtCoords(svgRef.current, e.clientX, e.clientY);
    const dist = Math.hypot(endPt.x - arrowDraft.from.x, endPt.y - arrowDraft.from.y);
    setArrowDraft(null);
    if (dist < 16) return;

    onAddArrow({
      type: arrowType,
      from: arrowDraft.from,
      to: endPt,
      trimStart: arrowType === 'defCut' ? 12 : 16,
      trimEnd: arrowType === 'screen' ? 0 : arrowType === 'defCut' ? 12 : 16,
    });
  };

  const ballCoords = getBallCoordsForHolder(step.offense, step.ballHolder);

  return (
    <div
      className="relative w-full rounded-xl overflow-hidden border border-hairline shadow-panel bg-[#f8f7f3] select-none"
      style={{ aspectRatio: COURT_VIEWBOX.aspectRatio }}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${COURT_VIEWBOX.width} ${COURT_VIEWBOX.height}`}
        className={`w-full h-full block touch-none ${
          mode === 'arrow' ? 'cursor-crosshair' : 'cursor-grab'
        }`}
        xmlns="http://www.w3.org/2000/svg"
        onPointerDown={handleSvgPointerDown}
        onPointerMove={handleSvgPointerMove}
        onPointerUp={handleSvgPointerUp}
        onPointerCancel={handleSvgPointerUp}
      >
        <DiagramMarkersDefs idPrefix="builder" />
        <HalfCourtSurface theme={COURT_THEMES.WHITEBOARD} courtMode={courtMode} idPrefix="builder" />
        <DiagramLayer
          diagrams={step.diagrams}
          theme={COURT_THEMES.WHITEBOARD}
          visible
          idPrefix="builder"
        />
        <PlayerTokensLayer
          offense={step.offense}
          defense={step.defense}
          ball={ballCoords}
          ballHolder={step.ballHolder}
          rosterLabels={rosterLabels}
          showDefense
          theme={COURT_THEMES.WHITEBOARD}
          idPrefix="builder"
          interactive={mode === 'move'}
          onPlayerPointerDown={handlePlayerPointerDown}
        />

        {arrowDraft && (
          <line
            x1={arrowDraft.from.x}
            y1={arrowDraft.from.y}
            x2={arrowDraft.to.x}
            y2={arrowDraft.to.y}
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            strokeLinecap="round"
            pointerEvents="none"
          />
        )}
      </svg>
    </div>
  );
}
