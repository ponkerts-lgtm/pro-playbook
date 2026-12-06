import { BrandEmblem, Button } from '../ui';
import { AuthForm } from '../layout/AuthForm';
import { CourtBackdrop } from './CourtBackdrop';

export interface LoginScreenProps {
  loading: boolean;
  authNotice: string | null;
  serverUnreachable: boolean;
  onRetryConnection: () => Promise<void>;
  onLogin: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  onRegister: (params: {
    email: string;
    password: string;
    displayName: string;
    teamName?: string;
    rememberMe: boolean;
  }) => Promise<void>;
}

export function LoginScreen({
  loading,
  authNotice,
  serverUnreachable,
  onRetryConnection,
  onLogin,
  onRegister,
}: LoginScreenProps) {
  return (
    <div className="relative w-full max-w-[100vw] min-h-[100dvh] flex flex-col items-center justify-center p-4 sm:p-6 text-ink overflow-x-clip">
      <CourtBackdrop />

      <main className="relative z-10 w-full max-w-[432px] min-w-0 my-auto">
        <section
          aria-label="Sign in to Pro Playbook"
          className="surface-popover w-full min-w-0 bg-panel border border-strong rounded-2xl shadow-floating p-5 sm:p-7 space-y-5 animate-modal-in"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <BrandEmblem className="w-6 h-6 shrink-0" />
                <span className="font-display text-sm font-bold tracking-tight text-ink truncate">
                  Pro Playbook
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-accent-ink text-xs font-semibold shrink-0">
                Coaching Studio
              </span>
            </div>

            <div className="space-y-1 pt-1">
              <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                Welcome back, Coach
              </h1>
              <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                Sign in or create a team workspace to access your playbooks and custom floor.
              </p>
            </div>
          </div>

          {authNotice && (
            <div
              role="status"
              className="px-3 py-2.5 rounded-xl bg-accent-soft border border-accent/30 text-xs font-medium text-accent-ink"
            >
              {authNotice}
            </div>
          )}

          {serverUnreachable && (
            <div
              role="alert"
              className="px-3 py-2.5 rounded-xl bg-defense-soft border border-defense/30 text-xs text-defense-ink space-y-2"
            >
              <p className="font-medium leading-snug">
                Backend server is not reachable. Start it with{' '}
                <code className="font-mono font-semibold">npm run dev:server</code> and retry.
              </p>
              <Button
                type="button"
                variant="secondary"
                size="xs"
                onClick={() => void onRetryConnection()}
              >
                Retry connection
              </Button>
            </div>
          )}

          <AuthForm loading={loading} onLogin={onLogin} onRegister={onRegister} />
        </section>
      </main>
    </div>
  );
}
