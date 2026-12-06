interface IconProps {
  className?: string;
}

const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

/** Minimal geometric half-court emblem for brand identity */
export function BrandEmblem({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="25" height="25" rx="6.5" fill="var(--accent)" />
      {/* Baseline & paint lane */}
      <rect x="10.25" y="6.5" width="7.5" height="9.25" rx="0.75" stroke="white" strokeWidth="1.75" />
      {/* Three-point arc */}
      <path d="M5.75 6.5V12.2C5.75 16.95 9.45 20.75 14 20.75C18.55 20.75 22.25 16.95 22.25 12.2V6.5" stroke="white" strokeWidth="1.75" strokeLinecap="round" />
      {/* Rim dot */}
      <circle cx="14" cy="10.25" r="1.45" fill="white" />
    </svg>
  );
}

export function PanelLeftIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M9 4v16" />
    </svg>
  );
}

export function PanelRightIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M15 4v16" />
    </svg>
  );
}

export function SunIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

export function MoonIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
    </svg>
  );
}

export function ExpandIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6" />
    </svg>
  );
}

export function MoreHorizontalIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <circle cx="5" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PlusIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function PenIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function SlidersIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M4 6h16M4 12h16M4 18h16" />
      <circle cx="9" cy="6" r="2" fill="var(--surface-panel)" />
      <circle cx="15" cy="12" r="2" fill="var(--surface-panel)" />
      <circle cx="10" cy="18" r="2" fill="var(--surface-panel)" />
    </svg>
  );
}

export function TargetIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FlipHorizontalIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M12 3v18M8 7l-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  );
}

export function PlayIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.5 5.25a.75.75 0 0 1 1.13-.65l10.5 6.75a.75.75 0 0 1 0 1.3l-10.5 6.75a.75.75 0 0 1-1.13-.65V5.25Z" />
    </svg>
  );
}

export function PauseIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6.5" y="5" width="4" height="14" rx="1.25" />
      <rect x="13.5" y="5" width="4" height="14" rx="1.25" />
    </svg>
  );
}

export function RestartIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M4 12a8 8 0 1 0 2.34-5.66L4 8.5" />
      <path d="M4 4v4.5h4.5" />
    </svg>
  );
}

export function SkipBackIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M18 18 9.5 12 18 6v12Z" />
      <path d="M6 6v12" />
    </svg>
  );
}

export function SkipForwardIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M6 6l8.5 6L6 18V6Z" />
      <path d="M18 6v12" />
    </svg>
  );
}

export function RepeatIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M17 3l3 3-3 3" />
      <path d="M4 11V9a3 3 0 0 1 3-3h13" />
      <path d="M7 21l-3-3 3-3" />
      <path d="M20 13v2a3 3 0 0 1-3 3H4" />
    </svg>
  );
}

export function UndoIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </svg>
  );
}

export function TrashIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7" />
    </svg>
  );
}

export function EditIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6" />
      <path d="M18.5 2.5a2.12 2.12 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5Z" />
    </svg>
  );
}

export function PrinterIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M6 9V4h12v5M6 18H4.5A1.5 1.5 0 0 1 3 16.5v-5A1.5 1.5 0 0 1 4.5 10h15a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H18" />
      <rect x="6" y="14" width="12" height="6" rx="1" />
    </svg>
  );
}

export function DownloadIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M12 4v11m0 0-4-4m4 4 4-4M4 17.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-1.5" />
    </svg>
  );
}

export function UploadIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M12 15V4m0 0-4 4m4-4 4 4M4 17.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-1.5" />
    </svg>
  );
}

export function KeyboardIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
      <path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7.5 14h9" />
    </svg>
  );
}

export function ArrowRightIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="M5 12.5 9.5 17 19 7.5" />
    </svg>
  );
}

export function ChevronDownIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...baseProps}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
