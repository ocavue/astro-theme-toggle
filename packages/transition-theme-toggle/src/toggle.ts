import {
  DEFAULT_ANIMATION,
  loadAnimation,
  type AnimationInput,
} from './animations/registry.ts'
import type { TransitionAnimation } from './animations/types.ts'
import { toggleTheme } from './theme.ts'

/**
 * Toggles the theme with an animation that starts at the given point. The
 * animation is a built-in name or your own function. A built-in animation
 * loads on demand.
 */
export async function toggleThemeAt(
  clientX: number,
  clientY: number,
  animation?: AnimationInput | null,
): Promise<void> {
  let updated = false
  const update = () => {
    if (updated) return
    updated = true
    toggleTheme()
  }

  let run: TransitionAnimation
  if (typeof animation === 'function') {
    run = animation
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
