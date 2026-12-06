import type { CourtMode } from '../../types/playbook';

export function OobZoneOverlay({ courtMode, isHW }: { courtMode: CourtMode; isHW: boolean }) {
  const labelFill = isHW ? '#f68b5c' : '#b84316';

  if (courtMode === 'blob') {
    return (
      <g>
        <rect
          x="195"
          y="3"
          width="170"
          height="20"
          rx="2"
          fill="rgba(232, 93, 38, 0.16)"
          stroke="#E85D26"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <text
          x="280"
          y="14"
          textAnchor="middle"
          dominantBaseline="central"
          fill={labelFill}
          fontSize="9"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          BLOB INBOUND ZONE
        </text>
      </g>
    );
  }

  if (courtMode === 'slob') {
    return (
      <g>
        <rect
          x="533"
          y="145"
          width="23"
          height="170"
          rx="2"
          fill="rgba(232, 93, 38, 0.16)"
          stroke="#E85D26"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <text
          x="544"
          y="230"
          textAnchor="middle"
          dominantBaseline="central"
          transform="rotate(-90 544 230)"
          fill={labelFill}
          fontSize="9"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          SLOB INBOUND
        </text>
      </g>
    );
  }

  return null;
}
