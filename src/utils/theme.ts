export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'nasir-portfolio-theme';

/**
 * Resolves the initial theme from explicit persisted preference first,
 * falling back to system color-scheme preference.
 */
export function resolveInitialTheme(
  storedValue: string | null | undefined,
  prefersDark: boolean,
): ThemeMode {
  if (storedValue === 'dark' || storedValue === 'light') {
    return storedValue;
  }
  return prefersDark ? 'dark' : 'light';
}

/**
 * Returns the toggled theme mode.
 */
export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

/**
 * Applies the selected theme to the root HTML element for Tailwind's
 * `@custom-variant dark` and CSS variable selectors.
 */
export function applyThemeToRoot(rootElement: HTMLElement, theme: ThemeMode): void {
  if (theme === 'dark') {
    rootElement.classList.add('dark');
  } else {
    rootElement.classList.remove('dark');
  }
  rootElement.dataset.theme = theme;
}
