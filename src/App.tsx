import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import type { CloudStudioBootstrap, CloudUser } from './services/apiClient';
import { StudioDisplayProvider, useStudioDisplay } from './context/StudioDisplayContext';
import { useDocumentThemeSync } from './hooks/useUiTheme';
import { useToast } from './hooks/useToast';
import { useCloudWorkspace } from './hooks/useCloudWorkspace';
import { useSessionTimeout } from './hooks/useSessionTimeout';
import { BrandEmblem, ToastContainer } from './components/ui';
import { LoginScreen } from './components/auth';

const AuthenticatedStudio = lazy(() => import('./components/layout/AuthenticatedStudio'));

function StudioLoadingShell() {
  return (
    <div className="w-full min-h-[100dvh] flex flex-col items-center justify-center gap-3 bg-canvas studio-canvas-vignette text-ink p-4">
      <BrandEmblem className="w-10 h-10 animate-pulse" />
      <p className="text-sm font-medium text-ink-muted">Loading your coaching studio...</p>
    </div>
  );
}

function PlaybookAppGate({
  toasts,
  showToast,
}: {
  toasts: ReturnType<typeof useToast>['toasts'];
  showToast: (msg: string) => void;
}) {
  const suppressSyncRef = useRef(false);
  const [cloudStudio, setCloudStudio] = useState<CloudStudioBootstrap | null>(null);
  const display = useStudioDisplay();
  const { hydrateDisplayFromCloud } = display;

  const onHydrateStudio = useCallback(
    (studio: CloudStudioBootstrap, user: CloudUser) => {
      suppressSyncRef.current = true;
      hydrateDisplayFromCloud({
        courtTheme: studio.settings.courtTheme,
        courtAppearance: studio.settings.courtAppearance,
        uiThemePreference: user.uiThemePreference,
        uiAccent: user.uiAccent,
      });
      setCloudStudio(studio);
      window.setTimeout(() => {
        suppressSyncRef.current = false;
      }, 400);
    },
    [hydrateDisplayFromCloud]
  );

  const cloud = useCloudWorkspace({ showToast, onHydrateStudio });

  // Keep LoginScreen & loading gate on constant brand theme; apply user theme only while signed in
  useDocumentThemeSync(Boolean(cloud.user), display.uiTheme, display.uiAccent);

  const { warningSecondsLeft, extendSession } = useSessionTimeout({
    session: cloud.session,
    onKeepAlive: cloud.keepSessionAlive,
    onTimeout: cloud.expireSession,
  });

  if (cloud.initializing) {
    return <StudioLoadingShell />;
  }

  if (!cloud.user) {
    return (
      <>
        <LoginScreen
          loading={cloud.loading}
          authNotice={cloud.authNotice}
          serverUnreachable={cloud.serverUnreachable}
          onRetryConnection={cloud.retryConnection}
          onLogin={cloud.signIn}
          onRegister={cloud.register}
        />
        <ToastContainer toasts={toasts} />
      </>
    );
  }

  return (
    <>
      <Suspense fallback={<StudioLoadingShell />}>
        <AuthenticatedStudio
          cloud={cloud}
          cloudStudio={cloudStudio}
          suppressSyncRef={suppressSyncRef}
          warningSecondsLeft={warningSecondsLeft}
          extendSession={extendSession}
          showToast={showToast}
        />
      </Suspense>
      <ToastContainer toasts={toasts} />
    </>
  );
}

export default function App() {
  const { toasts, showToast } = useToast();
  return (
    <StudioDisplayProvider showToast={showToast}>
      <PlaybookAppGate toasts={toasts} showToast={showToast} />
    </StudioDisplayProvider>
  );
}
