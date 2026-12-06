import { Button } from '../ui';

export interface SessionWarningBannerProps {
  secondsLeft: number | null;
  onExtendSession: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function SessionWarningBanner({
  secondsLeft,
  onExtendSession,
  onSignOut,
}: SessionWarningBannerProps) {
  if (secondsLeft === null) return null;

  return (
    <div
      role="alertdialog"
      aria-label="Session timeout warning"
      className="surface-popover fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[360px] z-50 bg-panel border border-strong rounded-2xl shadow-floating p-3.5 space-y-2.5 animate-popover-in"
    >
      <div className="space-y-1">
        <div className="text-xs font-bold text-ink">
          Session expiring in{' '}
          <span className="tabular-nums text-accent-ink">{formatCountdown(secondsLeft)}</span>
        </div>
        <p className="text-xs text-ink-muted leading-snug">
          You will be returned to the sign-in screen due to inactivity.
        </p>
      </div>
      <div className="flex items-center justify-end gap-2">
        <Button type="button" variant="secondary" size="xs" onClick={() => void onSignOut()}>
          Sign out
        </Button>
        <Button type="button" variant="primary" size="xs" onClick={() => void onExtendSession()}>
          Stay signed in
        </Button>
      </div>
    </div>
  );
}
