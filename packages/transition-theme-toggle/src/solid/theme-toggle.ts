import { dynamic, type JSX } from '@solidjs/web'
import { createComponent, merge, omit, onSettled } from 'solid-js'

import {
  getAnimationName,
  preloadAnimation,
  type AnimationInput,
} from '../animations/registry.ts'
import { handleToggleClick } from '../toggle.ts'

const Button = /* @__PURE__ */ dynamic(() => 'button' as const, {
  static: true,
})

export interface ThemeToggleProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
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
export function ThemeToggle(props: ThemeToggleProps): JSX.Element {
  const rest = omit(props, 'animation', 'onClick')

  onSettled(() => {
    const animationName = getAnimationName(props.animation)
    if (animationName) {
      preloadAnimation(animationName)
    }
  })

  const onClick: JSX.EventHandler<HTMLButtonElement, MouseEvent> = (event) => {
    const { onClick } = props
    if (typeof onClick === 'function') {
      onClick(event)
    }
    if (!event.defaultPrevented) {
      handleToggleClick(event, props.animation)
    }
  }

  return createComponent(
    Button,
    merge({ type: 'button' as const }, rest, { onClick }),
  )
}
