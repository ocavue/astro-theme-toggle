const STORAGE_KEY = 'theme-toggle'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const CHANGE_EVENT = 'transition-theme-toggle:change'

const LIGHT = 'light'
const DARK = 'dark'
const SYSTEM = 'system'

/**
 * The theme that the user prefers: "light", "dark", or "system".
 */
export type Theme = 'light' | 'dark' | 'system'

/**
 * The theme that the page shows: "light" or "dark".
 */
export type DisplayTheme = 'light' | 'dark'

const isBrowser = typeof window !== 'undefined'

/**
 * @internal
 */
export function getSystemTheme(): DisplayTheme {
  return window.matchMedia(DARK_QUERY).matches ? DARK : LIGHT
}

/**
 * Returns the theme that the user prefers. Returns "system" on the server.
 */
export function getTheme(): Theme {
  if (!isBrowser) return SYSTEM
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === LIGHT || stored === DARK ? stored : SYSTEM
}

/**
 * Returns the theme that the page shows. Returns "light" on the server.
 */
export function getDisplayTheme(): DisplayTheme {
  if (!isBrowser) return LIGHT
  const theme = getTheme()
  return theme === SYSTEM ? getSystemTheme() : theme
}

/**
 * Writes the display theme to the `<html>` element: the `dark` class, the
 * `data-theme` attribute, and the `color-scheme` style.
 */
export function applyTheme(): void {
  if (!isBrowser) return
  const root = document.documentElement
  const displayTheme = getDisplayTheme()
  root.classList.toggle(DARK, displayTheme === DARK)
  root.dataset.theme = displayTheme
  root.style.colorScheme = displayTheme
}

/**
 * Calls the callback when the system theme changes, or when another tab
 * changes the stored theme.
 *
 * @internal
 */
export function watchTheme(callback: () => void, signal?: AbortSignal): void {
  window.matchMedia(DARK_QUERY).addEventListener('change', callback, { signal })
  window.addEventListener(
    'storage',
    (event) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        callback()
      }
    },
    { signal },
  )
}

function notify(): void {
  document.dispatchEvent(new Event(CHANGE_EVENT))
}

/**
 * Calls the callback when the theme or the display theme changes. Returns a
 * function that removes the subscription.
 */
export function subscribeThemeChange(callback: () => void): () => void {
  if (!isBrowser) return () => {}
  const controller = new AbortController()
  const { signal } = controller
  document.addEventListener(CHANGE_EVENT, callback, { signal })
  watchTheme(() => {
    applyTheme()
    callback()
  }, signal)
  return () => {
    controller.abort()
  }
}

/**
 * Saves the theme that the user prefers and applies it to the page.
 */
export function setTheme(theme: Theme): void {
  if (!isBrowser) return
  if (theme === LIGHT || theme === DARK) {
    localStorage.setItem(STORAGE_KEY, theme)
  } else {
    localStorage.removeItem(STORAGE_KEY)
  }
  applyTheme()
  notify()
}

/**
 * Switches the display theme between "light" and "dark". The preference goes
 * back to "system" when the new display theme equals the system theme.
 */
export function toggleTheme(): void {
  if (!isBrowser) return
  const next = getDisplayTheme() === LIGHT ? DARK : LIGHT
  setTheme(next === getSystemTheme() ? SYSTEM : next)
}
