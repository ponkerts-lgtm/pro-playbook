import React from 'react';
import type {
  CourtTheme,
  PlayerId,
  PlayerPose,
  Point,
  RosterLabels,
  TeamSide,
} from '../../types/playbook';
import { COURT_THEMES, PLAYER_IDS } from '../../constants/court';

export interface PlayerTokensLayerProps {
  offense: PlayerPose;
  defense: PlayerPose;
  ball?: Point;
  ballScale?: number;
  ballHolder?: PlayerId | null;
  rosterLabels?: RosterLabels | null;
  showDefense?: boolean;
  theme?: CourtTheme;
  idPrefix?: string;
  interactive?: boolean;
  onPlayerPointerDown?: (
    e: React.PointerEvent<SVGGElement>,
    team: TeamSide,
    id: PlayerId
  ) => void;
}

export function PlayerTokensLayer({
  offense,
  defense,
  ball,
  ballScale = 1,
  ballHolder = null,
  rosterLabels = null,
  showDefense = true,
  theme = COURT_THEMES.WHITEBOARD,
  idPrefix = 'court',
  interactive = false,
  onPlayerPointerDown,
}: PlayerTokensLayerProps) {
  const isHW = theme === COURT_THEMES.HARDWOOD;

  return (
    <>
      {/* Defense Layer (X1 - X5) */}
      <g className="fade-toggle" style={{ opacity: showDefense ? 1 : 0 }}>
        {PLAYER_IDS.map((id) => {
          const pos = defense[id];
          if (!pos) return null;
          return (
            <g
              key={`def-${id}`}
              transform={`translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)})`}
              className={interactive ? 'player-token-interactive' : undefined}
              onPointerDown={
                interactive && onPlayerPointerDown
                  ? (e) => onPlayerPointerDown(e, 'defense', id)
                  : undefined
              }
            >
              {interactive && (
                <circle
                  cx="0"
                  cy="0"
                  r="18"
                  fill="rgba(184, 43, 58, 0.16)"
                  stroke="#b82b3a"
                  strokeWidth="1.2"
                  className="token-hover-ring"
                  pointerEvents="none"
                />
              )}
              <circle
                cx="0"
                cy="0"
                r="13.5"
                fill={isHW ? 'rgba(22, 24, 29, 0.88)' : 'rgba(255, 245, 246, 0.96)'}
                stroke={isHW ? '#f87171' : '#b82b3a'}
                strokeWidth="1.8"
              />
              <text
                x="0"
                y="0.5"
                textAnchor="middle"
                dominantBaseline="central"
                fill={isHW ? '#fca5a5' : '#a22230'}
                fontSize="11"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              >
                {`X${id}`}
              </text>
            </g>
          );
        })}
      </g>

      {/* Offense Layer (1 - 5) */}
      <g>
        {PLAYER_IDS.map((id) => {
          const pos = offense[id];
          if (!pos) return null;
          const isHolderHighlight = interactive && ballHolder === id;
          return (
            <g
              key={`off-${id}`}
              filter={`url(#${idPrefix}-token-shadow)`}
              transform={`translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)})`}
              className={interactive ? 'player-token-interactive' : undefined}
              onPointerDown={
                interactive && onPlayerPointerDown
                  ? (e) => onPlayerPointerDown(e, 'offense', id)
                  : undefined
              }
            >
              {interactive && (
                <circle
                  cx="0"
                  cy="0"
                  r="20.5"
                  fill="rgba(200, 67, 22, 0.18)"
                  stroke="#c84316"
                  strokeWidth="1.4"
                  className="token-hover-ring"
                  pointerEvents="none"
                />
              )}
              <circle
                cx="0"
                cy="0"
                r="15.5"
                fill="#16181d"
                stroke={isHolderHighlight || isHW ? '#d44a1a' : '#ffffff'}
                strokeWidth={isHolderHighlight ? '3' : isHW ? '2.4' : '2.2'}
              />
              <text
                x="0"
                y="0.5"
                textAnchor="middle"
                dominantBaseline="central"
                fill="#ffffff"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              >
                {id}
              </text>
              {rosterLabels?.[id] && (
                <g transform="translate(0, 23)" pointerEvents="none">
                  <rect
                    x={-(rosterLabels[id].length * 3.5 + 7)}
                    y="-8.5"
                    width={rosterLabels[id].length * 7 + 14}
                    height="17"
                    rx="5"
                    fill="#16181d"
                  />
                  <text
                    x="0"
                    y="0.5"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#f3f4f6"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    {rosterLabels[id]}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* Animated Basketball */}
      {ball && (
        <g filter={`url(#${idPrefix}-token-shadow)`} pointerEvents="none">
          <g
            transform={`translate(${ball.x.toFixed(1)}, ${ball.y.toFixed(1)}) scale(${ballScale.toFixed(3)})`}
          >
            <circle cx="0" cy="0" r="9.5" fill="#E85D26" stroke="#6e270b" strokeWidth="1.5" />
            <path d="M -9 0 Q 0 -2 9 0" fill="none" stroke="#6e270b" strokeWidth="1.1" />
            <path d="M 0 -9 Q 2 0 0 9" fill="none" stroke="#6e270b" strokeWidth="1.1" />
            <path d="M -6.5 -6.5 Q -1 0 -6.5 6.5" fill="none" stroke="#6e270b" strokeWidth="1" />
            <path d="M 6.5 -6.5 Q 1 0 6.5 6.5" fill="none" stroke="#6e270b" strokeWidth="1" />
          </g>
        </g>
      )}
    </>
  );
}
