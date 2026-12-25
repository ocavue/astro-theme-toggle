import { useSyncExternalStore } from 'react'

import {
  getDisplayTheme,
  getTheme,
  subscribeThemeChange,
  type DisplayTheme,
  type Theme,
} from '../theme.ts'

function getServerTheme(): Theme {
  return 'system'
}

function getServerDisplayTheme(): DisplayTheme {
  return 'light'
}

/**
 * Returns the theme that the user prefers. Returns "system" on the server and
 * during hydration.
 */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribeThemeChange, getTheme, getServerTheme)
}

/**
 * Returns the theme that the page shows. Returns "light" on the server and
 * during hydration.
 */
export function useDisplayTheme(): DisplayTheme {
  return useSyncExternalStore(
    subscribeThemeChange,
    getDisplayTheme,
    getServerDisplayTheme,
  )
}
