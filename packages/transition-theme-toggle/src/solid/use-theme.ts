import { createSignal, onSettled, type Accessor } from 'solid-js'

import {
  getDisplayTheme,
  getTheme,
  subscribeThemeChange,
  type DisplayTheme,
  type Theme,
} from '../theme.ts'

function onThemeChange(update: () => void): void {
  onSettled(() => {
    update()
    return subscribeThemeChange(update)
  })
}

/**
 * Returns the theme that the user prefers. The value is "system" on the server
 * and until the component mounts.
 */
export function useTheme(): Accessor<Theme> {
  const [theme, setTheme] = createSignal<Theme>('system')
  onThemeChange(() => setTheme(() => getTheme()))
  return theme
}

/**
 * Returns the theme that the page shows. The value is "light" on the server
 * and until the component mounts.
 */
export function useDisplayTheme(): Accessor<DisplayTheme> {
  const [displayTheme, setDisplayTheme] = createSignal<DisplayTheme>('light')
  onThemeChange(() => setDisplayTheme(() => getDisplayTheme()))
  return displayTheme
}
