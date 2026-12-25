import {
  createElement,
  useEffect,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactElement,
} from 'react'

import {
  getAnimationName,
  preloadAnimation,
  type AnimationInput,
} from '../animations/registry.ts'
import { handleToggleClick } from '../toggle.ts'

export interface ThemeToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The name of a built-in animation, or your own animation function.
   *
   * @default "ripple"
   */
  animation?: AnimationInput
}

/**
 * Renders a `<button>` element that toggles the theme on click.
 */
export function ThemeToggle({
  animation,
  onClick,
  ...props
}: ThemeToggleProps): ReactElement {
  const animationName = getAnimationName(animation)

  useEffect(() => {
    if (animationName) {
      preloadAnimation(animationName)
    }
  }, [animationName])

  return createElement('button', {
    type: 'button',
    ...props,
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (!event.defaultPrevented) {
        handleToggleClick(event, animation)
      }
    },
  })
}
