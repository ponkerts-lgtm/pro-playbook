import { COURT_THEMES, COURT_VIEWBOX } from '../../constants/court';
import { COURT_PALETTE_PRESETS, DEFAULT_COURT_APPEARANCE } from '../../constants/courtAppearance';
import { DiagramMarkersDefs } from '../court/DiagramMarkersDefs';
import { HalfCourtSurface } from '../court/HalfCourtSurface';

const BACKDROP_APPEARANCE = {
  ...DEFAULT_COURT_APPEARANCE,
  presetId: 'maple',
  colors: { ...COURT_PALETTE_PRESETS[1].colors },
  logo: {
    ...DEFAULT_COURT_APPEARANCE.logo,
    mode: 'monogram' as const,
    text: 'PRO',
    color: '#f8fafc',
    opacity: 0.24,
  },
};

export function CourtBackdrop() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      style={{ backgroundColor: BACKDROP_APPEARANCE.colors.apron }}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${COURT_VIEWBOX.width} ${COURT_VIEWBOX.height}`}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block blur-[6px] scale-105 opacity-90"
        xmlns="http://www.w3.org/2000/svg"
      >
        <DiagramMarkersDefs idPrefix="login-bg" />
        <HalfCourtSurface
          theme={COURT_THEMES.HARDWOOD}
          courtMode="half"
          idPrefix="login-bg"
          appearance={BACKDROP_APPEARANCE}
        />

        {/* Atmospheric Horns set movement lines & player markers */}
        <path
          d="M 280 315 L 380 212"
          fill="none"
          stroke="#ff8a5b"
          strokeWidth="2.8"
          strokeDasharray="7 5"
          strokeLinecap="round"
          markerEnd="url(#login-bg-arrow-pass-hw)"
        />
        <path
          d="M 188 205 Q 245 135 318 108"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          markerEnd="url(#login-bg-arrow-cut-hw)"
        />
        <path
          d="M 110 155 Q 155 210 215 245"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2.2"
          strokeDasharray="5 5"
          strokeLinecap="round"
          opacity="0.75"
        />

        <circle cx="280" cy="315" r="14" fill="#c84316" stroke="#ffffff" strokeWidth="2.4" />
        <circle cx="385" cy="205" r="14" fill="#c84316" stroke="#ffffff" strokeWidth="2.4" />
        <circle cx="188" cy="205" r="14" fill="#c84316" stroke="#ffffff" strokeWidth="2.4" />
        <circle cx="110" cy="155" r="14" fill="#c84316" stroke="#ffffff" strokeWidth="2.4" />
        <circle cx="445" cy="145" r="14" fill="#c84316" stroke="#ffffff" strokeWidth="2.4" />
      </svg>

      {/* Soft studio vignette scrim so the solid auth card commands instant focus */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 45%, rgba(20, 23, 28, 0.28) 0%, rgba(20, 23, 28, 0.62) 100%)',
        }}
      />
    </div>
  );
}
