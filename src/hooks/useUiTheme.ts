import { useCallback, useEffect, useState } from 'react';

export type UiTheme = 'light' | 'dark';
export type UiThemePreference = 'system' | UiTheme;
export type UiAccent = 'orange' | 'navy' | 'emerald' | 'crimson' | 'gold';

function getSystemTheme(): UiTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useUiTheme() {
  const [themePreference, setThemePreference] = useState<UiThemePreference>('light');
  const [systemTheme, setSystemTheme] = useState<UiTheme>(getSystemTheme);
  const [uiAccent, setUiAccent] = useState<UiAccent>('orange');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const uiTheme: UiTheme = themePreference === 'system' ? systemTheme : themePreference;

  const toggleUiTheme = useCallback(() => {
    setThemePreference((prev) => {
      const current = prev === 'system' ? getSystemTheme() : prev;
      return current === 'light' ? 'dark' : 'light';
    });
  }, []);

  return {
    uiTheme,
    themePreference,
    setThemePreference,
    uiAccent,
    setUiAccent,
    toggleUiTheme,
  };
}

/**
 * Applies the active user's theme & accent to `:root` only while authenticated.
 * Unauthenticated views (loading gate & LoginScreen) always stay on the constant
 * Sideline Atelier brand palette (Warm Daylight + Court Orange).
 */
export function useDocumentThemeSync(
  isAuthenticated: boolean,
  uiTheme: UiTheme,
  uiAccent: UiAccent
): void {
  useEffect(() => {
    const root = document.documentElement;
    if (!isAuthenticated) {
      root.removeAttribute('data-theme');
      root.removeAttribute('data-accent');
      return;
    }

    if (uiTheme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (uiAccent === 'orange') {
      root.removeAttribute('data-accent');
    } else {
      root.setAttribute('data-accent', uiAccent);
    }
  }, [isAuthenticated, uiTheme, uiAccent]);
}
