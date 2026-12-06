import type { CourtAppearance } from '../../types/playbook';
import { COURT_THEMES } from '../../constants/court';
import { DEFAULT_COURT_APPEARANCE } from '../../constants/courtAppearance';
import { resolveContrastTheme } from '../../helpers/courtAppearance';
import { CenterCourtLogo } from './CenterCourtLogo';

export interface FullCourtSurfaceProps {
  isHW: boolean;
  idPrefix: string;
  appearance?: CourtAppearance;
}

export function FullCourtSurface({
  isHW,
  idPrefix,
  appearance = DEFAULT_COURT_APPEARANCE,
}: FullCourtSurfaceProps) {
  const { colors, logo } = appearance;
  const lineMain = colors.line;
  const paintFill = colors.paint;
  const paintOpacity = isHW ? '0.84' : '0.78';
  const isDarkSurface = resolveContrastTheme(colors.floor) === COURT_THEMES.HARDWOOD;
  const backboard = isDarkSurface ? '#f8fafc' : '#111316';

  return (
    <g>
      <rect x="0" y="0" width="560" height="500" fill={colors.apron} />
      <rect
        x="70"
        y="25"
        width="420"
        height="450"
        fill={colors.floor}
        stroke={lineMain}
        strokeWidth="2.4"
      />
      {isHW && (
        <rect
          x="70"
          y="25"
          width="420"
          height="450"
          fill={`url(#${idPrefix}-hardwood-grain)`}
          pointerEvents="none"
        />
      )}

      <line x1="70" y1="250" x2="490" y2="250" stroke={lineMain} strokeWidth="2.2" />
      <circle cx="280" cy="250" r="36" fill="none" stroke={lineMain} strokeWidth="2" />
      <circle cx="280" cy="250" r="12" fill="none" stroke={lineMain} strokeWidth="1.5" />

      <CenterCourtLogo
        logo={logo}
        cx={280}
        cy={250}
        baseRadius={31}
        idPrefix={`${idPrefix}-full`}
      />

      <rect x="220" y="25" width="120" height="95" fill={paintFill} fillOpacity={paintOpacity} stroke={lineMain} strokeWidth="2" />
      <path d="M 244 120 A 36 36 0 0 0 316 120" fill="none" stroke={lineMain} strokeWidth="1.8" />
      <path d="M 244 120 A 36 36 0 0 1 316 120" fill="none" stroke={lineMain} strokeWidth="1.4" strokeDasharray="4 4" />
      <path d="M 105 25 L 105 88 A 182 130 0 0 0 455 88 L 455 25" fill="none" stroke={lineMain} strokeWidth="2" />
      <line x1="258" y1="42" x2="302" y2="42" stroke={backboard} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="280" cy="52" r="6.5" fill="none" stroke="#E85D26" strokeWidth="2.5" />

      <rect x="220" y="380" width="120" height="95" fill={paintFill} fillOpacity={paintOpacity} stroke={lineMain} strokeWidth="2" />
      <path d="M 244 380 A 36 36 0 0 1 316 380" fill="none" stroke={lineMain} strokeWidth="1.8" />
      <path d="M 244 380 A 36 36 0 0 0 316 380" fill="none" stroke={lineMain} strokeWidth="1.4" strokeDasharray="4 4" />
      <path d="M 105 475 L 105 412 A 182 130 0 0 1 455 412 L 455 475" fill="none" stroke={lineMain} strokeWidth="2" />
      <line x1="258" y1="458" x2="302" y2="458" stroke={backboard} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="280" cy="448" r="6.5" fill="none" stroke="#E85D26" strokeWidth="2.5" />
    </g>
  );
}
