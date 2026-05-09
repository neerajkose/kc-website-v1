export const THEME_STORAGE_KEY = 'kc_theme'

export function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) || 'light'
  } catch (e) {
    return 'light'
  }
}

export function setTheme(theme) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme)
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch (e) {
    // ignore
  }
}

