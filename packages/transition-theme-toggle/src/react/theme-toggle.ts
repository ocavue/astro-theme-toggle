import {
  createElement,
  forwardRef,
  useEffect,
  type ComponentPropsWithoutRef,
  type ForwardRefExoticComponent,
  type MouseEvent,
  type RefAttributes,
} from 'react'

import {
  getAnimationName,
  preloadAnimation,
  type AnimationInput,
} from '../animations/registry.ts'
import { handleToggleClick } from '../toggle.ts'

export interface ThemeToggleProps extends ComponentPropsWithoutRef<'button'> {
  /**
   * The name of a built-in animation, a built-in animation with its options,
   * or your own animation function.
   *
   * @default "ripple"
   */
  animation?: AnimationInput
}

/**
 * Renders a `<button>` element that toggles the theme on click.
 */
export const ThemeToggle: ForwardRefExoticComponent<
  ThemeToggleProps & RefAttributes<HTMLButtonElement>
> = /* @__PURE__ */ forwardRef(function ThemeToggle(
  { animation, onClick, ...props },
  ref,
) {
  const animationName = getAnimationName(animation)

  useEffect(() => {
    if (animationName) {
      preloadAnimation(animationName)
    }
  }, [animationName])

  return createElement('button', {
    type: 'button',
    ...props,
    ref,
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (!event.defaultPrevented) {
        handleToggleClick(event, animation)
      }
    },
  })
})
