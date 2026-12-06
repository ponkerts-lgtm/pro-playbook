import type { CourtAppearance, CourtLogoShape, CourtTheme } from '../types/playbook';
import {
  COURT_PALETTE_PRESETS,
  DEFAULT_COURT_APPEARANCE,
  type CourtPalettePreset,
} from '../constants/courtAppearance';
import { COURT_THEMES } from '../constants/court';

const MAX_LOGO_UPLOAD_BYTES = 2 * 1024 * 1024;
const MAX_LOGO_RASTER_DIM = 240;

export function getPalettePresetById(id: string): CourtPalettePreset | undefined {
  return COURT_PALETTE_PRESETS.find((preset) => preset.id === id);
}

/**
 * Returns WCAG relative luminance [0..1] for a #RRGGBB hex string.
 */
export function getRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0.9;

  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * Picks light ('hardwood') vs dark ('whiteboard') diagram/token contrast
 * automatically based on the actual court floor luminance.
 */
export function resolveContrastTheme(floorColor: string): CourtTheme {
  return getRelativeLuminance(floorColor) < 0.52 ? COURT_THEMES.HARDWOOD : COURT_THEMES.WHITEBOARD;
}

export function isDefaultCourtAppearance(appearance: CourtAppearance): boolean {
  const def = DEFAULT_COURT_APPEARANCE;
  return (
    appearance.presetId === def.presetId &&
    appearance.colors.floor === def.colors.floor &&
    appearance.colors.paint === def.colors.paint &&
    appearance.colors.line === def.colors.line &&
    appearance.colors.apron === def.colors.apron &&
    appearance.logo.mode === 'none'
  );
}

export interface CenterLogoImageLayout {
  width: number;
  height: number;
  effectiveShape: Exclude<CourtLogoShape, 'auto'>;
}

export function resolveEffectiveLogoShape(
  aspectRatio: number,
  shape: CourtLogoShape
): Exclude<CourtLogoShape, 'auto'> {
  if (shape !== 'auto') return shape;
  if (aspectRatio >= 0.85 && aspectRatio <= 1.18) return 'circle';
  if (aspectRatio >= 0.65 && aspectRatio <= 1.55) return 'rounded';
  return 'free';
}

export function resolveCenterLogoImageLayout(
  baseRadius: number,
  scale: number,
  aspectRatio: number,
  shape: CourtLogoShape
): CenterLogoImageLayout {
  const safeAspect = Math.min(Math.max(aspectRatio || 1, 0.4), 3.2);
  const r = baseRadius * scale;
  const effectiveShape = resolveEffectiveLogoShape(safeAspect, shape);

  if (effectiveShape === 'circle') {
    return { width: r * 2, height: r * 2, effectiveShape };
  }

  if (safeAspect >= 1) {
    const width = Math.min(r * 2 * Math.min(safeAspect, 1.45), r * 2.9);
    const height = width / safeAspect;
    return { width, height, effectiveShape };
  }

  const height = r * 2;
  const width = height * safeAspect;
  return { width, height, effectiveShape };
}

export interface ProcessedLogoImage {
  dataUrl: string;
  aspectRatio: number;
}

export function processLogoImageFile(file: File): Promise<ProcessedLogoImage> {
  if (!file.type.startsWith('image/')) {
    return Promise.reject(new Error('Please select a PNG, JPG, SVG, or WebP image.'));
  }
  if (file.size > MAX_LOGO_UPLOAD_BYTES) {
    return Promise.reject(new Error('Logo file must be under 2 MB.'));
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        reject(new Error('Empty image file.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode image.'));
      img.onload = () => {
        const naturalW = Math.max(1, img.naturalWidth || img.width || 1);
        const naturalH = Math.max(1, img.naturalHeight || img.height || 1);
        const aspectRatio = Number((naturalW / naturalH).toFixed(3));

        if (file.type === 'image/svg+xml' && dataUrl.length < 48000) {
          resolve({ dataUrl, aspectRatio });
          return;
        }

        const maxSide = Math.max(naturalW, naturalH, 1);
        const ratio = Math.min(1, MAX_LOGO_RASTER_DIM / maxSide);
        const w = Math.max(1, Math.round(naturalW * ratio));
        const h = Math.max(1, Math.round(naturalH * ratio));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl, aspectRatio });
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve({ dataUrl: canvas.toDataURL('image/png'), aspectRatio });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
