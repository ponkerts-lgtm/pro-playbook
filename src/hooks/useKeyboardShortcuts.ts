import { useEffect } from 'react';

export interface KeyboardShortcutHandlers {
  disabled?: boolean;
  onTogglePlay?: () => void;
  onNextStep?: () => void;
  onPrevStep?: () => void;
  onRestart?: () => void;
  onToggleDefense?: () => void;
  onToggleDrawMode?: () => void;
  onToggleEraser?: () => void;
  onTogglePresent?: () => void;
  onEscape?: () => void;
}

export function useKeyboardShortcuts({
  disabled = false,
  onTogglePlay,
  onNextStep,
  onPrevStep,
  onRestart,
  onToggleDefense,
  onToggleDrawMode,
  onToggleEraser,
  onTogglePresent,
  onEscape,
}: KeyboardShortcutHandlers): void {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        onEscape?.();
        return;
      }

      if (disabled) return;

      if (e.code === 'Space') {
        e.preventDefault();
        onTogglePlay?.();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNextStep?.();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrevStep?.();
      } else if (e.key === 'r' || e.key === 'R') {
        onRestart?.();
      } else if (e.key === 'd' || e.key === 'D') {
        onToggleDefense?.();
      } else if (e.key === 'm' || e.key === 'M') {
        onToggleDrawMode?.();
      } else if (e.key === 'e' || e.key === 'E') {
        onToggleEraser?.();
      } else if (e.key === 'f' || e.key === 'F') {
        onTogglePresent?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    disabled,
    onEscape,
    onNextStep,
    onPrevStep,
    onRestart,
    onToggleDefense,
    onToggleDrawMode,
    onToggleEraser,
    onTogglePlay,
    onTogglePresent,
  ]);
}
