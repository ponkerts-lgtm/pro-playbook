interface IconProps {
  className?: string;
}

const formIconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

export function SearchIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...formIconProps}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function EyeIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...formIconProps}>
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.75" />
    </svg>
  );
}

export function EyeOffIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...formIconProps}>
      <path d="M10.73 5.08A10.7 10.7 0 0 1 12 5c6 0 9.5 7 9.5 7a16.8 16.8 0 0 1-3.17 4.02" />
      <path d="M6.61 6.61A16.5 16.5 0 0 0 2.5 12s3.5 7 9.5 7a9.7 9.7 0 0 0 4.39-1.02" />
      <path d="m3 3 18 18" />
    </svg>
  );
}

export function AlertCircleIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...formIconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4.5M12 16h.01" />
    </svg>
  );
}

export function ShieldIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...formIconProps}>
      <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
      <path d="m9.5 12 1.75 1.75L15 10" />
    </svg>
  );
}

export function LockIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...formIconProps}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 1 1 8 0v3" />
    </svg>
  );
}

export function EraserIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...formIconProps}>
      <path d="m7 21-4.3-4.3a2 2 0 0 1 0-2.8L13.6 3a2 2 0 0 1 2.8 0l4.9 4.9a2 2 0 0 1 0 2.8L11 21H7Z" />
      <path d="M21 21H11" />
      <path d="m9.5 7.5 7 7" />
    </svg>
  );
}
