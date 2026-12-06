import type { ToastItem } from '../../types/playbook';

export function ToastContainer({ toasts }: { toasts: ToastItem[] }) {
  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex flex-col items-end gap-2 pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="surface-popover max-w-full px-3.5 py-2.5 rounded-xl bg-panel border border-strong text-[13px] font-medium text-ink shadow-floating flex items-center gap-2.5 animate-toast-in"
        >
          <span className="w-2 h-2 rounded-full bg-accent shrink-0 animate-soft-pulse" aria-hidden="true" />
          <span className="truncate">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
