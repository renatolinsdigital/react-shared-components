import { createContext, useContext } from 'react';

/** The theme's two colour modes. The name follows the `data-theme` attribute that picks one. */
export type Theme = 'dark' | 'light';

export const ThemeContext = createContext<Theme>('dark');

export function useDemoTheme(): Theme {
  return useContext(ThemeContext);
}

/** Where the page remembers the visitor's choice. index.html reads the same key before the first
 * paint, so a light-mode visitor never sees a dark flash. */
export const THEME_STORAGE_KEY = 'rsc-demo-theme';

/** The mode index.html put on <html>: the stored choice, or else the system preference. */
export function readInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private windows and blocked storage: the choice lasts for this visit only
  }
}

/**
 * The accent per mode, as `r,g,b`, for the canvas effects, which cannot read CSS custom
 * properties. Keep in step with `accent` in `$palettes` (src/styles/_theme.scss).
 */
export const ACCENT_RGB: Record<Theme, string> = {
  dark: '200,255,0',
  light: '82,115,0',
};
