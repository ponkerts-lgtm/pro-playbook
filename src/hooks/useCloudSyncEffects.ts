import { useEffect, useRef } from 'react';
import type { CourtAppearance, CourtTheme, RosterLabels } from '../types/playbook';
import type { UiAccent, UiThemePreference } from './useUiTheme';
import type { CloudWorkspaceController } from './useCloudWorkspace';

/**
 * Syncs debounced court settings (theme, colors, center logo, roster labels)
 * and user UI theme preferences to the backend when signed in.
 */
export function useCloudSyncEffects(params: {
  cloud: CloudWorkspaceController;
  theme: CourtTheme;
  courtAppearance: CourtAppearance;
  rosterLabels: RosterLabels;
  themePreference: UiThemePreference;
  uiAccent: UiAccent;
  suppressSyncRef: React.MutableRefObject<boolean>;
}): void {
  const {
    cloud,
    theme,
    courtAppearance,
    rosterLabels,
    themePreference,
    uiAccent,
    suppressSyncRef,
  } = params;
  const { user, canEditTeam, syncSettings, syncThemePreferences } = cloud;

  const settingsInitRef = useRef(false);
  const prefsInitRef = useRef(false);

  useEffect(() => {
    if (!user || !canEditTeam) {
      settingsInitRef.current = false;
      return;
    }
    if (!settingsInitRef.current || suppressSyncRef.current) {
      settingsInitRef.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      syncSettings({
        courtTheme: theme,
        courtAppearance,
        rosterLabels,
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [user, canEditTeam, syncSettings, courtAppearance, rosterLabels, suppressSyncRef, theme]);

  useEffect(() => {
    if (!user) {
      prefsInitRef.current = false;
      return;
    }
    if (!prefsInitRef.current || suppressSyncRef.current) {
      prefsInitRef.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      syncThemePreferences({
        uiThemePreference: themePreference,
        uiAccent,
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [user, syncThemePreferences, suppressSyncRef, themePreference, uiAccent]);
}
