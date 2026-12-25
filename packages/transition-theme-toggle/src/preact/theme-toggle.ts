import { h, type JSX } from 'preact'
import { useEffect } from 'preact/hooks'

import {
  getAnimationName,
  preloadAnimation,
  type AnimationInput,
} from '../animations/registry.ts'
import { handleToggleClick } from '../toggle.ts'

type ButtonProps = JSX.IntrinsicElements['button']

export interface ThemeToggleProps extends ButtonProps {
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
export function ThemeToggle({
  animation,
  onClick,
  ...props
}: ThemeToggleProps): JSX.Element {
  const animationName = getAnimationName(animation)

  useEffect(() => {
    if (animationName) {
      preloadAnimation(animationName)
    }
  }, [animationName])

  const handleClick: ButtonProps['onClick'] = (event) => {
    onClick?.(event)
    if (!event.defaultPrevented) {
      handleToggleClick(event, animation)
    }
  }

  return h('button', { type: 'button', ...props, onClick: handleClick })
}
