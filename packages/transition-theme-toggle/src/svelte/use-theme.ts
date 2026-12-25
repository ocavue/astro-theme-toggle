import { createSubscriber } from 'svelte/reactivity'

import {
  getDisplayTheme,
  getTheme,
  subscribeThemeChange,
  type DisplayTheme,
  type Theme,
} from '../theme.ts'

export interface ThemeState<T> {
  readonly current: T
}

function createThemeState<T>(getValue: () => T, serverValue: T): ThemeState<T> {
  let mounted = false

  const subscribe = createSubscriber((update) => {
    queueMicrotask(update)
    return subscribeThemeChange(update)
  })

  if (typeof window !== 'undefined') {
    queueMicrotask(() => {
      mounted = true
    })
  }

  return {
    get current() {
      subscribe()
      return mounted ? getValue() : serverValue
    },
  }
}

/**
 * Returns the theme that the user prefers as a reactive `current` property.
 * The value is "system" on the server and until the component mounts.
 */
export function useTheme(): ThemeState<Theme> {
  return createThemeState(getTheme, 'system')
}

/**
 * Returns the theme that the page shows as a reactive `current` property. The
 * value is "light" on the server and until the component mounts.
 */
export function useDisplayTheme(): ThemeState<DisplayTheme> {
  return createThemeState(getDisplayTheme, 'light')
}
