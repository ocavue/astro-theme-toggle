import { useEffect, useState } from 'preact/hooks'

import {
  getDisplayTheme,
  getTheme,
  subscribeThemeChange,
  type DisplayTheme,
  type Theme,
} from '../theme.ts'

function useThemeStore<T extends string>(getValue: () => T, serverValue: T): T {
  const [value, setValue] = useState(serverValue)

  useEffect(() => {
    const update = () => setValue(getValue())
    update()
    return subscribeThemeChange(update)
  }, [getValue])

  return value
}

/**
 * Returns the theme that the user prefers. Returns "system" on the server and
 * until the component mounts.
 */
export function useTheme(): Theme {
  return useThemeStore(getTheme, 'system')
}

/**
 * Returns the theme that the page shows. Returns "light" on the server and
 * until the component mounts.
 */
export function useDisplayTheme(): DisplayTheme {
  return useThemeStore(getDisplayTheme, 'light')
}
