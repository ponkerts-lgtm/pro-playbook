import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { CourtAppearance, CourtTheme } from '../types/playbook';
import { COURT_THEMES } from '../constants/court';
import { useCourtAppearance, type CourtAppearanceController } from '../hooks/useCourtAppearance';
import {
  useUiTheme,
  type UiAccent,
  type UiTheme,
  type UiThemePreference,
} from '../hooks/useUiTheme';

export interface StudioDisplayContextValue {
  courtTheme: CourtTheme;
  setCourtTheme: React.Dispatch<React.SetStateAction<CourtTheme>>;
  handleCourtThemeChange: (nextTheme: CourtTheme) => void;
  courtAppearance: CourtAppearanceController;
  showDefense: boolean;
  setShowDefense: React.Dispatch<React.SetStateAction<boolean>>;
  showDiagrams: boolean;
  setShowDiagrams: React.Dispatch<React.SetStateAction<boolean>>;
  uiTheme: UiTheme;
  themePreference: UiThemePreference;
  setThemePreference: React.Dispatch<React.SetStateAction<UiThemePreference>>;
  uiAccent: UiAccent;
  setUiAccent: React.Dispatch<React.SetStateAction<UiAccent>>;
  toggleUiTheme: () => void;
  hydrateDisplayFromCloud: (params: {
    courtTheme: CourtTheme;
    courtAppearance: CourtAppearance;
    uiThemePreference: UiThemePreference;
    uiAccent: UiAccent;
  }) => void;
}

const StudioDisplayContext = createContext<StudioDisplayContextValue | null>(null);

export function StudioDisplayProvider({
  showToast,
  children,
}: {
  showToast: (msg: string) => void;
  children: React.ReactNode;
}) {
  const [courtTheme, setCourtTheme] = useState<CourtTheme>(COURT_THEMES.WHITEBOARD);
  const [showDefense, setShowDefense] = useState(true);
  const [showDiagrams, setShowDiagrams] = useState(true);

  const courtAppearance = useCourtAppearance(showToast);
  const {
    uiTheme,
    themePreference,
    setThemePreference,
    uiAccent,
    setUiAccent,
    toggleUiTheme,
  } = useUiTheme();

  const { applyPreset, hydrateAppearance, appearance } = courtAppearance;
  const currentPresetId = appearance.presetId;

  const handleCourtThemeChange = useCallback(
    (nextTheme: CourtTheme) => {
      setCourtTheme(nextTheme);
      if (nextTheme === COURT_THEMES.HARDWOOD && currentPresetId === 'whiteboard') {
        applyPreset('maple');
      } else if (nextTheme === COURT_THEMES.WHITEBOARD && currentPresetId === 'maple') {
        applyPreset('whiteboard');
      }
    },
    [applyPreset, currentPresetId]
  );

  const hydrateDisplayFromCloud = useCallback(
    (params: {
      courtTheme: CourtTheme;
      courtAppearance: CourtAppearance;
      uiThemePreference: UiThemePreference;
      uiAccent: UiAccent;
    }) => {
      setCourtTheme(params.courtTheme);
      hydrateAppearance(params.courtAppearance);
      setThemePreference(params.uiThemePreference);
      setUiAccent(params.uiAccent);
    },
    [hydrateAppearance, setThemePreference, setUiAccent]
  );

  const value = useMemo<StudioDisplayContextValue>(
    () => ({
      courtTheme,
      setCourtTheme,
      handleCourtThemeChange,
      courtAppearance,
      showDefense,
      setShowDefense,
      showDiagrams,
      setShowDiagrams,
      uiTheme,
      themePreference,
      setThemePreference,
      uiAccent,
      setUiAccent,
      toggleUiTheme,
      hydrateDisplayFromCloud,
    }),
    [
      courtTheme,
      handleCourtThemeChange,
      courtAppearance,
      showDefense,
      showDiagrams,
      uiTheme,
      themePreference,
      setThemePreference,
      uiAccent,
      setUiAccent,
      toggleUiTheme,
      hydrateDisplayFromCloud,
    ]
  );

  return <StudioDisplayContext.Provider value={value}>{children}</StudioDisplayContext.Provider>;
}

export function useStudioDisplay(): StudioDisplayContextValue {
  const ctx = useContext(StudioDisplayContext);
  if (!ctx) {
    throw new Error('useStudioDisplay must be used inside StudioDisplayProvider');
  }
  return ctx;
}
