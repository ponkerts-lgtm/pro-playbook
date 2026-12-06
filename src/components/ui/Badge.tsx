import React from 'react';

export type BadgeTone = 'neutral' | 'offense' | 'defense';

const TONES: Record<BadgeTone, string> = {
  neutral: 'bg-subtle text-ink-secondary',
  offense: 'bg-accent-soft text-accent-ink',
  defense: 'bg-defense-soft text-defense-ink',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = 'neutral', className = '', children, ...rest }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${TONES[tone]} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
