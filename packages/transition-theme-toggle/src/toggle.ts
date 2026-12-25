import {
  DEFAULT_ANIMATION,
  loadAnimation,
  type AnimationInput,
} from './animations/registry.ts'
import { runAnimationDefinition } from './animations/runner.ts'
import { isAnimationDefinition } from './animations/spec.ts'
import type { TransitionAnimation } from './animations/types.ts'
import {
  getDisplayTheme,
  getSystemTheme,
  setTheme,
  toggleTheme,
  type Theme,
} from './theme.ts'

async function changeThemeAt(
  change: () => void,
  clientX: number,
  clientY: number,
  animation: AnimationInput | null | undefined,
): Promise<void> {
  let updated = false
  const update = () => {
    if (updated) return
    updated = true
    change()
  }

  let run: TransitionAnimation
  if (typeof animation === 'function') {
    run = animation
  } else if (isAnimationDefinition(animation)) {
    run = (options) => runAnimationDefinition(animation, options)
  } else {
    try {
      run = await loadAnimation(animation ?? DEFAULT_ANIMATION)
    } catch {
      update()
      return
    }
  }
  try {
    await run({ update, clientX, clientY })
  } finally {
    update()
  }
}

/**
 * Toggles the theme with an animation that starts at the given point. The
 * animation is a built-in name, a built-in animation with its options, or
 * your own function. A built-in animation loads on demand.
 */
export function toggleThemeAt(
  clientX: number,
  clientY: number,
  animation?: AnimationInput | null,
): Promise<void> {
  return changeThemeAt(toggleTheme, clientX, clientY, animation)
}

/**
 * Sets the theme with an animation that starts at the given point. The
 * animation plays when the page changes between light and dark.
 */
export async function setThemeAt(
  theme: Theme,
  clientX: number,
  clientY: number,
  animation?: AnimationInput | null,
): Promise<void> {
  const displayTheme = theme === 'system' ? getSystemTheme() : theme
  if (displayTheme === getDisplayTheme()) {
    setTheme(theme)
    return
  }
  await changeThemeAt(() => setTheme(theme), clientX, clientY, animation)
}

/**
 * Toggles the theme with an animation that starts at the pointer. When the
 * keyboard triggers the click, the animation starts at the center of the
 * element. Use it as a `click` listener.
 */
export function handleToggleClick(
  event: {
    clientX: number
    clientY: number
    detail?: number
    currentTarget?: EventTarget | null
  },
  animation?: AnimationInput | null,
): void {
  let { clientX, clientY } = event
  const target = event.currentTarget
  if (event.detail === 0 && target instanceof Element) {
    const rect = target.getBoundingClientRect()
    clientX = rect.left + rect.width / 2
    clientY = rect.top + rect.height / 2
  }
  void toggleThemeAt(clientX, clientY, animation)
}
