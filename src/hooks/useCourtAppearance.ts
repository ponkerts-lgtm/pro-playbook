import { useCallback, useMemo, useState } from 'react';
import type {
  CourtAppearance,
  CourtColors,
  CourtLogoConfig,
  CourtTheme,
} from '../types/playbook';
import { DEFAULT_COURT_APPEARANCE } from '../constants/courtAppearance';
import { getPalettePresetById, processLogoImageFile } from '../helpers/courtAppearance';
import { loadCourtAppearance, saveCourtAppearance } from '../helpers/storage';

export interface CourtAppearanceController {
  appearance: CourtAppearance;
  applyPreset: (presetId: string, onThemeSync?: (theme: CourtTheme) => void) => void;
  updateColor: (key: keyof CourtColors, value: string) => void;
  updateLogo: (patch: Partial<CourtLogoConfig>) => void;
  uploadLogoImage: (file: File) => Promise<void>;
  clearLogoImage: () => void;
  resetAppearance: (onThemeSync?: (theme: CourtTheme) => void) => void;
  hydrateAppearance: (next: CourtAppearance) => void;
}

export function useCourtAppearance(showToast?: (msg: string) => void): CourtAppearanceController {
  const [appearance, setAppearance] = useState<CourtAppearance>(() => loadCourtAppearance());

  const commit = useCallback(
    (updater: (prev: CourtAppearance) => CourtAppearance) => {
      setAppearance((prev) => {
        const next = updater(prev);
        const saved = saveCourtAppearance(next);
        if (!saved && showToast) {
          window.queueMicrotask(() => {
            showToast('Could not save court appearance (storage full)');
          });
        }
        return next;
      });
    },
    [showToast]
  );

  const applyPreset = useCallback(
    (presetId: string, onThemeSync?: (theme: CourtTheme) => void) => {
      const preset = getPalettePresetById(presetId);
      if (!preset) return;

      commit((prev) => ({
        ...prev,
        presetId: preset.id,
        colors: { ...preset.colors },
        logo: {
          ...prev.logo,
          color: preset.defaultLogoColor,
        },
      }));
      onThemeSync?.(preset.recommendedTheme);
    },
    [commit]
  );

  const updateColor = useCallback(
    (key: keyof CourtColors, value: string) => {
      commit((prev) => ({
        ...prev,
        presetId: 'custom',
        colors: {
          ...prev.colors,
          [key]: value,
        },
      }));
    },
    [commit]
  );

  const updateLogo = useCallback(
    (patch: Partial<CourtLogoConfig>) => {
      commit((prev) => ({
        ...prev,
        logo: {
          ...prev.logo,
          ...patch,
        },
      }));
    },
    [commit]
  );

  const uploadLogoImage = useCallback(
    async (file: File) => {
      try {
        const { dataUrl, aspectRatio } = await processLogoImageFile(file);
        commit((prev) => ({
          ...prev,
          logo: {
            ...prev.logo,
            mode: 'image',
            imageDataUrl: dataUrl,
            imageAspectRatio: aspectRatio,
          },
        }));
        showToast?.('Center court logo updated');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to load logo image.';
        showToast?.(msg);
      }
    },
    [commit, showToast]
  );

  const clearLogoImage = useCallback(() => {
    commit((prev) => ({
      ...prev,
      logo: {
        ...prev.logo,
        imageDataUrl: null,
        mode: prev.logo.mode === 'image' ? 'none' : prev.logo.mode,
      },
    }));
  }, [commit]);

  const resetAppearance = useCallback(
    (onThemeSync?: (theme: CourtTheme) => void) => {
      commit(() => ({
        ...DEFAULT_COURT_APPEARANCE,
        colors: { ...DEFAULT_COURT_APPEARANCE.colors },
        logo: { ...DEFAULT_COURT_APPEARANCE.logo },
      }));
      onThemeSync?.('whiteboard');
      showToast?.('Court appearance reset');
    },
    [commit, showToast]
  );

  const hydrateAppearance = useCallback((next: CourtAppearance) => {
    setAppearance(next);
    saveCourtAppearance(next);
  }, []);

  return useMemo(
    () => ({
      appearance,
      applyPreset,
      updateColor,
      updateLogo,
      uploadLogoImage,
      clearLogoImage,
      resetAppearance,
      hydrateAppearance,
    }),
    [
      appearance,
      applyPreset,
      updateColor,
      updateLogo,
      uploadLogoImage,
      clearLogoImage,
      resetAppearance,
      hydrateAppearance,
    ]
  );
}
