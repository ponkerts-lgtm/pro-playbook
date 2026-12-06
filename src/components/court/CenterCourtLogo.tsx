import type { CourtEmblemId, CourtLogoConfig } from '../../types/playbook';
import { resolveCenterLogoImageLayout } from '../../helpers/courtAppearance';

export interface CenterCourtLogoProps {
  logo: CourtLogoConfig;
  cx: number;
  cy: number;
  baseRadius: number;
  idPrefix?: string;
}

function EmblemGlyph({
  emblem,
  color,
  radius,
}: {
  emblem: CourtEmblemId;
  color: string;
  radius: number;
}) {
  const s = radius / 24;

  if (emblem === 'basketball') {
    return (
      <g transform={`scale(${s})`} stroke={color} strokeWidth="2.1" fill="none">
        <circle cx="0" cy="0" r="21" />
        <line x1="-21" y1="0" x2="21" y2="0" />
        <line x1="0" y1="-21" x2="0" y2="21" />
        <path d="M -14.8 -14.8 Q -3 0 -14.8 14.8" />
        <path d="M 14.8 -14.8 Q 3 0 14.8 14.8" />
      </g>
    );
  }

  if (emblem === 'shield') {
    return (
      <g transform={`scale(${s})`}>
        <path
          d="M 0 -21 L 17 -14 V 1 C 17 12 9 19 0 22 C -9 19 -17 12 -17 1 V -14 Z"
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 0 -12 L 9 -8 V 1 C 9 7 4.5 11.5 0 13.5 C -4.5 11.5 -9 7 -9 1 V -8 Z"
          fill={color}
          fillOpacity="0.24"
          stroke={color}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (emblem === 'crown') {
    return (
      <g transform={`scale(${s})`}>
        <path
          d="M -18 11 L -20 -8 L -9 2 L 0 -13 L 9 2 L 20 -8 L 18 11 Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="-17" y="13.5" width="34" height="4" rx="1.5" fill={color} />
      </g>
    );
  }

  if (emblem === 'star') {
    return (
      <g transform={`scale(${s})`}>
        <polygon
          points="0,-21 5.9,-7.5 20.5,-6.5 9.4,3.1 12.8,17.5 0,9.8 -12.8,17.5 -9.4,3.1 -20.5,-6.5 -5.9,-7.5"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  // bolt
  return (
    <g transform={`scale(${s})`}>
      <polygon
        points="3,-21 -14,2 -1,2 -4,21 14,-2 1,-2"
        fill={color}
        fillOpacity="0.24"
        stroke={color}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function CenterCourtLogo({
  logo,
  cx,
  cy,
  baseRadius,
  idPrefix = 'court',
}: CenterCourtLogoProps) {
  if (logo.mode === 'none') return null;

  const radius = baseRadius * logo.scale;
  const clipId = `${idPrefix}-center-logo-clip`;

  if (logo.mode === 'image') {
    if (!logo.imageDataUrl) return null;
    const { width, height, effectiveShape } = resolveCenterLogoImageLayout(
      baseRadius,
      logo.scale,
      logo.imageAspectRatio,
      logo.imageShape
    );
    const x = cx - width / 2;
    const y = cy - height / 2;

    return (
      <g pointerEvents="none" opacity={logo.opacity}>
        {effectiveShape !== 'free' && (
          <defs>
            <clipPath id={clipId}>
              {effectiveShape === 'circle' ? (
                <circle cx={cx} cy={cy} r={Math.min(width, height) / 2} />
              ) : (
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  rx={Math.min(width, height) * 0.18}
                />
              )}
            </clipPath>
          </defs>
        )}
        <image
          href={logo.imageDataUrl}
          x={x}
          y={y}
          width={width}
          height={height}
          preserveAspectRatio="xMidYMid meet"
          clipPath={effectiveShape !== 'free' ? `url(#${clipId})` : undefined}
        />
      </g>
    );
  }

  if (logo.mode === 'emblem') {
    return (
      <g
        transform={`translate(${cx}, ${cy})`}
        opacity={logo.opacity}
        pointerEvents="none"
      >
        <EmblemGlyph emblem={logo.emblem} color={logo.color} radius={radius} />
      </g>
    );
  }

  // monogram
  const label = (logo.text || 'PRO').trim().slice(0, 4).toUpperCase();
  if (!label) return null;
  const fontSize = label.length <= 2 ? radius * 0.84 : label.length === 3 ? radius * 0.66 : radius * 0.52;

  return (
    <g
      transform={`translate(${cx}, ${cy})`}
      opacity={logo.opacity}
      pointerEvents="none"
    >
      <circle
        cx="0"
        cy="0"
        r={radius}
        fill={logo.color}
        fillOpacity="0.08"
        stroke={logo.color}
        strokeWidth="2"
      />
      <circle
        cx="0"
        cy="0"
        r={radius * 0.84}
        fill="none"
        stroke={logo.color}
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <text
        x="0"
        y="1"
        textAnchor="middle"
        dominantBaseline="central"
        fill={logo.color}
        fontSize={fontSize}
        fontWeight="800"
        letterSpacing="0.06em"
        fontFamily="Plus Jakarta Sans, Instrument Sans, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}
