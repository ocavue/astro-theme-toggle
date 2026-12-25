import {
  onMounted,
  onUnmounted,
  readonly,
  shallowRef,
  type DeepReadonly,
  type Ref,
} from 'vue'

import {
  getDisplayTheme,
  getTheme,
  subscribeThemeChange,
  type DisplayTheme,
  type Theme,
} from '../theme.ts'

function useThemeStore<T extends string>(
  getValue: () => T,
  serverValue: T,
): DeepReadonly<Ref<T>> {
  const value = shallowRef(serverValue) as Ref<T>
  let unsubscribe: VoidFunction | undefined

  onMounted(() => {
    const update = () => {
      value.value = getValue()
    }
    update()
    unsubscribe = subscribeThemeChange(update)
  })
  onUnmounted(() => unsubscribe?.())

  return readonly(value)
}

/**
 * Returns the theme that the user prefers. The value is "system" on the server
 * and until the component mounts.
 */
export function useTheme(): DeepReadonly<Ref<Theme>> {
  return useThemeStore(getTheme, 'system')
}

/**
 * Returns the theme that the page shows. The value is "light" on the server
 * and until the component mounts.
 */
export function useDisplayTheme(): DeepReadonly<Ref<DisplayTheme>> {
  return useThemeStore(getDisplayTheme, 'light')
}
