import type { CourtAppearance, CourtMode, CourtTheme } from '../../types/playbook';
import { COURT_THEMES } from '../../constants/court';
import { DEFAULT_COURT_APPEARANCE } from '../../constants/courtAppearance';
import { resolveContrastTheme } from '../../helpers/courtAppearance';
import { FullCourtSurface } from './FullCourtSurface';
import { OobZoneOverlay } from './OobZoneOverlay';
import { CenterCourtLogo } from './CenterCourtLogo';

export interface HalfCourtSurfaceProps {
  theme?: CourtTheme;
  courtMode?: CourtMode;
  idPrefix?: string;
  appearance?: CourtAppearance;
}

export function HalfCourtSurface({
  theme = COURT_THEMES.WHITEBOARD,
  courtMode = 'half',
  idPrefix = 'court',
  appearance = DEFAULT_COURT_APPEARANCE,
}: HalfCourtSurfaceProps) {
  const isHW = theme === COURT_THEMES.HARDWOOD;
  if (courtMode === 'full') {
    return <FullCourtSurface isHW={isHW} idPrefix={idPrefix} appearance={appearance} />;
  }

  const { colors, logo } = appearance;
  const lineMain = colors.line;
  const paintFill = colors.paint;
  const paintOpacity = isHW ? '0.84' : '0.78';
  const isDarkSurface = resolveContrastTheme(colors.floor) === COURT_THEMES.HARDWOOD;

  return (
    <g>
      <rect x="0" y="0" width="560" height="500" fill={colors.apron} />
      <rect
        x="30"
        y="25"
        width="500"
        height="450"
        fill={colors.floor}
        stroke={lineMain}
        strokeWidth="2.5"
      />
      {isHW && (
        <rect
          x="30"
          y="25"
          width="500"
          height="450"
          fill={`url(#${idPrefix}-hardwood-grain)`}
          pointerEvents="none"
        />
      )}

      <rect
        x="200"
        y="25"
        width="160"
        height="190"
        fill={paintFill}
        fillOpacity={paintOpacity}
        stroke={lineMain}
        strokeWidth="2.2"
      />

      <line x1="220" y1="25" x2="220" y2="215" stroke={lineMain} strokeWidth="1.2" strokeOpacity="0.35" />
      <line x1="340" y1="25" x2="340" y2="215" stroke={lineMain} strokeWidth="1.2" strokeOpacity="0.35" />

      <g stroke={lineMain} strokeWidth="2.2">
        <line x1="193" y1="95" x2="200" y2="95" strokeWidth="4" />
        <line x1="193" y1="125" x2="200" y2="125" />
        <line x1="193" y1="155" x2="200" y2="155" />
        <line x1="193" y1="185" x2="200" y2="185" />
        <line x1="360" y1="95" x2="367" y2="95" strokeWidth="4" />
        <line x1="360" y1="125" x2="367" y2="125" />
        <line x1="360" y1="155" x2="367" y2="155" />
        <line x1="360" y1="185" x2="367" y2="185" />
      </g>

      <path d="M 220 215 A 60 60 0 0 0 340 215" fill="none" stroke={lineMain} strokeWidth="2.2" />
      <path d="M 220 215 A 60 60 0 0 1 340 215" fill="none" stroke={lineMain} strokeWidth="1.8" strokeDasharray="6 6" />
      <path d="M 240 77.5 A 40 40 0 0 0 320 77.5" fill="none" stroke={lineMain} strokeWidth="2" />
      <path d="M 62 25 L 62 171.75 A 237.5 237.5 0 0 0 498 171.75 L 498 25" fill="none" stroke={lineMain} strokeWidth="2.4" />
      <path d="M 220 475 A 60 60 0 0 1 340 475" fill="none" stroke={lineMain} strokeWidth="2.2" />
      <path d="M 260 475 A 20 20 0 0 1 300 475" fill="none" stroke={lineMain} strokeWidth="1.8" />
      <line x1="30" y1="305" x2="42" y2="305" stroke={lineMain} strokeWidth="2" />
      <line x1="518" y1="305" x2="530" y2="305" stroke={lineMain} strokeWidth="2" />

      <CenterCourtLogo
        logo={logo}
        cx={280}
        cy={446}
        baseRadius={24}
        idPrefix={`${idPrefix}-half`}
      />

      <line
        x1="250"
        y1="62"
        x2="310"
        y2="62"
        stroke={isDarkSurface ? '#f8fafc' : '#111316'}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line x1="280" y1="62" x2="280" y2="69" stroke="#525866" strokeWidth="2.5" />
      <circle cx="280" cy="77.5" r="8.5" fill="none" stroke="#c84316" strokeWidth="3" />

      <OobZoneOverlay courtMode={courtMode} isHW={isDarkSurface} />
    </g>
  );
}
