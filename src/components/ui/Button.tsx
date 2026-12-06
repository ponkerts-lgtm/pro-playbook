import React from 'react';

export type ButtonVariant =
  | 'secondary'
  | 'primary'
  | 'offenseSubtle'
  | 'defenseSubtle'
  | 'danger'
  | 'ghost';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'icon';

const VARIANTS: Record<ButtonVariant, string> = {
  secondary:
    'bg-panel hover:bg-subtle active:bg-active text-ink border-strong shadow-panel hover:shadow-card-hover hover:-translate-y-[0.5px]',
  primary:
    'bg-accent hover:bg-accent-hover text-white border-transparent font-semibold shadow-cta hover:shadow-cta-hover hover:-translate-y-[1px]',
  offenseSubtle:
    'bg-accent-soft hover:bg-accent-softHover text-accent-ink border-accent/25 hover:border-accent/45 font-medium hover:-translate-y-[0.5px]',
  defenseSubtle:
    'bg-defense-soft hover:bg-defense-softHover text-defense-ink border-defense/25 hover:border-defense/45 font-medium hover:-translate-y-[0.5px]',
  danger:
    'bg-defense-soft hover:bg-defense-softHover text-defense-ink border-defense/25 hover:border-defense/45 font-medium',
  ghost:
    'bg-transparent hover:bg-subtle active:bg-active text-ink-secondary hover:text-ink border-transparent hover:border-hairline',
};

const SIZES: Record<ButtonSize, string> = {
  xs: 'px-2.5 py-1.5 text-xs rounded-lg',
  sm: 'px-3 py-1.5 text-[13px] rounded-lg',
  md: 'px-4 py-2 text-[13px] rounded-lg',
  icon: 'w-8 h-8 sm:w-9 sm:h-9 rounded-lg justify-center',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = 'secondary',
  size = 'sm',
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center gap-1.5 font-medium border transition-all duration-150 active:translate-y-0 active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none select-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
