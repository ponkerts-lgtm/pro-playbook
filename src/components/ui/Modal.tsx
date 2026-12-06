import React from 'react';
import { CloseIcon } from './Icons';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: string;
  children: React.ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidth = 'max-w-md',
  children,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-2.5 sm:p-5 overflow-y-auto animate-backdrop-in"
    >
      <div
        className={`surface-popover bg-panel border border-strong rounded-2xl ${maxWidth} w-full min-w-0 shadow-floating overflow-hidden my-auto animate-modal-in`}
      >
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-hairline flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-ink leading-snug truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-[13px] text-ink-muted mt-1 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-subtle transition-colors shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[85dvh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
