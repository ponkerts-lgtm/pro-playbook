import { useCallback, useEffect, useRef, useState } from 'react';
import type { CloudSessionMeta } from '../services/apiClient';

const WARNING_THRESHOLD_SECONDS = 120;
const HEARTBEAT_INTERVAL_MS = 5 * 60_000;
const ACTIVITY_THROTTLE_MS = 5_000;

export function useSessionTimeout(params: {
  session: CloudSessionMeta | null;
  onKeepAlive: () => Promise<void>;
  onTimeout: (reason: string) => void;
}): {
  warningSecondsLeft: number | null;
  extendSession: () => Promise<void>;
} {
  const { session, onKeepAlive, onTimeout } = params;
  const [warningSecondsLeft, setWarningSecondsLeft] = useState<number | null>(null);
  const lastActivityRef = useRef<number>(Date.now());
  const lastHeartbeatRef = useRef<number>(Date.now());
  const timedOutRef = useRef(false);

  const extendSession = useCallback(async () => {
    lastActivityRef.current = Date.now();
    lastHeartbeatRef.current = Date.now();
    setWarningSecondsLeft(null);
    await onKeepAlive();
  }, [onKeepAlive]);

  useEffect(() => {
    if (!session) {
      setWarningSecondsLeft(null);
      timedOutRef.current = false;
      return;
    }

    lastActivityRef.current = Date.now();
    lastHeartbeatRef.current = Date.now();
    timedOutRef.current = false;

    const recordActivity = () => {
      const now = Date.now();
      if (now - lastActivityRef.current < ACTIVITY_THROTTLE_MS) return;
      lastActivityRef.current = now;

      if (!session.rememberMe && now - lastHeartbeatRef.current >= HEARTBEAT_INTERVAL_MS) {
        lastHeartbeatRef.current = now;
        void onKeepAlive().catch(() => {});
      }
    };

    const events: ReadonlyArray<keyof WindowEventMap> = [
      'pointerdown',
      'keydown',
      'touchstart',
      'scroll',
    ];
    events.forEach((evt) => window.addEventListener(evt, recordActivity, { passive: true }));

    const intervalId = window.setInterval(() => {
      if (timedOutRef.current) return;
      const now = Date.now();
      const absRemainingMs = Date.parse(session.expiresAt) - now;
      const idleRemainingMs = session.rememberMe
        ? absRemainingMs
        : session.idleTimeoutMinutes * 60_000 - (now - lastActivityRef.current);

      const remainingSeconds = Math.floor(Math.min(absRemainingMs, idleRemainingMs) / 1000);

      if (remainingSeconds <= 0) {
        timedOutRef.current = true;
        setWarningSecondsLeft(null);
        const msg =
          absRemainingMs <= 0
            ? 'Your session has expired. Please sign in again.'
            : 'Your session timed out due to inactivity. Please sign in again.';
        onTimeout(msg);
        return;
      }

      if (!session.rememberMe && remainingSeconds <= WARNING_THRESHOLD_SECONDS) {
        setWarningSecondsLeft(remainingSeconds);
        return;
      }

      setWarningSecondsLeft(null);
    }, 1000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, recordActivity));
      window.clearInterval(intervalId);
    };
  }, [session, onKeepAlive, onTimeout]);

  return { warningSecondsLeft, extendSession };
}
