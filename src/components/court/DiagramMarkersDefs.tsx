
export function DiagramMarkersDefs({ idPrefix = 'court' }: { idPrefix?: string }) {
  const p = (name: string) => `${idPrefix}-${name}`;

  return (
    <defs>
      <pattern id={p('hardwood-grain')} width="120" height="40" patternUnits="userSpaceOnUse">
        <rect x="0" y="0" width="60" height="10" fill="rgba(255, 255, 255, 0.06)" />
        <rect x="60" y="0" width="60" height="10" fill="rgba(0, 0, 0, 0.06)" />
        <rect x="20" y="10" width="60" height="10" fill="rgba(255, 255, 255, 0.09)" />
        <rect x="80" y="10" width="40" height="10" fill="rgba(0, 0, 0, 0.04)" />
        <rect x="0" y="10" width="20" height="10" fill="rgba(0, 0, 0, 0.04)" />
        <rect x="40" y="20" width="60" height="10" fill="rgba(255, 255, 255, 0.04)" />
        <rect x="100" y="20" width="20" height="10" fill="rgba(255, 255, 255, 0.1)" />
        <rect x="0" y="20" width="40" height="10" fill="rgba(0, 0, 0, 0.08)" />
        <rect x="10" y="30" width="60" height="10" fill="rgba(0, 0, 0, 0.03)" />
        <rect x="70" y="30" width="50" height="10" fill="rgba(255, 255, 255, 0.07)" />
        <rect x="0" y="30" width="10" height="10" fill="rgba(255, 255, 255, 0.07)" />
        <path
          d="M0 10H120M0 20H120M0 30H120M0 40H120"
          stroke="rgba(0, 0, 0, 0.16)"
          strokeWidth="0.6"
        />
      </pattern>

      <linearGradient id={p('whiteboard-grad')} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fdfcfa" />
        <stop offset="100%" stopColor="#f5f3ed" />
      </linearGradient>

      <pattern id={p('whiteboard-grid')} width="24" height="24" patternUnits="userSpaceOnUse">
        <rect width="24" height="24" fill="none" />
      </pattern>

      <filter id={p('token-shadow')} x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodColor="#16181d" floodOpacity="0.26" />
      </filter>

      {/* Coaching diagram arrowheads harmonized with studio tokens */}
      <marker id={p('arrow-cut-wb')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#16181d" />
      </marker>
      <marker id={p('arrow-cut-hw')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#ffffff" />
      </marker>
      <marker id={p('arrow-pass-wb')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#c84316" />
      </marker>
      <marker id={p('arrow-pass-hw')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#ff8a5b" />
      </marker>
      <marker id={p('arrow-dribble-wb')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#4b5362" />
      </marker>
      <marker id={p('arrow-dribble-hw')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#e2e8f0" />
      </marker>
      <marker id={p('arrow-counter-wb')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#b63b11" />
      </marker>
      <marker id={p('arrow-counter-hw')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fda47e" />
      </marker>
      <marker id={p('arrow-def-wb')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#b82b3a" />
      </marker>
      <marker id={p('arrow-def-hw')} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#f87171" />
      </marker>
    </defs>
  );
}
