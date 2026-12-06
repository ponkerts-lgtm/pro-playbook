import type { CourtTheme, DiagramItem } from '../../types/playbook';
import { COURT_THEMES } from '../../constants/court';
import { buildWavyDribblePath, getTrimmedEndpoints } from '../../helpers/geometry';

export interface DiagramLayerProps {
  diagrams?: DiagramItem[];
  theme?: CourtTheme;
  visible?: boolean;
  idPrefix?: string;
}

export function DiagramLayer({
  diagrams = [],
  theme = COURT_THEMES.WHITEBOARD,
  visible = true,
  idPrefix = 'court',
}: DiagramLayerProps) {
  const isHW = theme === COURT_THEMES.HARDWOOD;
  const m = (name: string) => `url(#${idPrefix}-${name})`;

  return (
    <g className="fade-toggle" style={{ opacity: visible ? 1 : 0 }}>
      {diagrams.map((item, idx) => {
        if (item.type === 'cut') {
          const { sx, sy, ex, ey } = getTrimmedEndpoints(
            item.from,
            item.to,
            item.ctrl,
            item.trimStart ?? 18,
            item.trimEnd ?? 18
          );
          const d = item.ctrl
            ? `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${item.ctrl.x.toFixed(1)} ${item.ctrl.y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
            : `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`;
          return (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={isHW ? '#ffffff' : '#14171c'}
              strokeWidth="2.6"
              strokeLinecap="round"
              markerEnd={isHW ? m('arrow-cut-hw') : m('arrow-cut-wb')}
              opacity="0.92"
            />
          );
        }

        if (item.type === 'pass') {
          const { sx, sy, ex, ey } = getTrimmedEndpoints(
            item.from,
            item.to,
            item.ctrl,
            item.trimStart ?? 18,
            item.trimEnd ?? 18
          );
          const d = item.ctrl
            ? `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${item.ctrl.x.toFixed(1)} ${item.ctrl.y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
            : `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`;
          return (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={isHW ? '#ff8a5b' : '#c84316'}
              strokeWidth="2.7"
              strokeDasharray="7 5"
              strokeLinecap="round"
              markerEnd={isHW ? m('arrow-pass-hw') : m('arrow-pass-wb')}
              className="dash-flow"
            />
          );
        }

        if (item.type === 'counter') {
          const { sx, sy, ex, ey } = getTrimmedEndpoints(
            item.from,
            item.to,
            item.ctrl,
            item.trimStart ?? 18,
            item.trimEnd ?? 18
          );
          return (
            <path
              key={idx}
              d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`}
              fill="none"
              stroke={isHW ? '#fda47e' : '#c2491a'}
              strokeWidth="2.2"
              strokeDasharray="3 5"
              strokeLinecap="round"
              markerEnd={isHW ? m('arrow-counter-hw') : m('arrow-counter-wb')}
              opacity="0.9"
            />
          );
        }

        if (item.type === 'defCut') {
          const { sx, sy, ex, ey } = getTrimmedEndpoints(
            item.from,
            item.to,
            item.ctrl,
            item.trimStart ?? 12,
            item.trimEnd ?? 12
          );
          return (
            <path
              key={idx}
              d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`}
              fill="none"
              stroke={isHW ? '#f87171' : '#b82b3a'}
              strokeWidth="2.5"
              strokeDasharray="5 4"
              strokeLinecap="round"
              markerEnd={isHW ? m('arrow-def-hw') : m('arrow-def-wb')}
              opacity="0.95"
            />
          );
        }

        if (item.type === 'dribble') {
          const d = buildWavyDribblePath(
            item.from,
            item.to,
            item.ctrl,
            item.trimStart ?? 18,
            item.trimEnd ?? 18
          );
          return (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={isHW ? '#e2e8f0' : '#475569'}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              markerEnd={isHW ? m('arrow-dribble-hw') : m('arrow-dribble-wb')}
            />
          );
        }

        if (item.type === 'screen') {
          const { sx, sy } = getTrimmedEndpoints(item.from, item.to, null, item.trimStart ?? 16, 0);
          const ex = item.to.x;
          const ey = item.to.y;
          const strokeColor = isHW ? '#ffffff' : '#14171c';
          const rad =
            typeof item.angle === 'number'
              ? (item.angle * Math.PI) / 180
              : Math.atan2(ey - sy, ex - sx);
          const perpX = -Math.sin(rad) * 13;
          const perpY = Math.cos(rad) * 13;

          return (
            <g key={idx}>
              <line
                x1={sx.toFixed(1)}
                y1={sy.toFixed(1)}
                x2={ex.toFixed(1)}
                y2={ey.toFixed(1)}
                stroke={strokeColor}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <line
                x1={(ex - perpX).toFixed(1)}
                y1={(ey - perpY).toFixed(1)}
                x2={(ex + perpX).toFixed(1)}
                y2={(ey + perpY).toFixed(1)}
                stroke={strokeColor}
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            </g>
          );
        }

        return null;
      })}
    </g>
  );
}
