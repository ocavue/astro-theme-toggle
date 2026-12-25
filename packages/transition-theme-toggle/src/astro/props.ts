import type { HTMLAttributes } from 'astro/types'

import type { AnimationName } from '../animations/registry.ts'

export type ToggleProps = HTMLAttributes<'div'> & {
  /**
   * The name of a built-in animation.
   *
   * @default "ripple"
   */
  animation?: AnimationName
}

export type ThemeScriptProps = Pick<HTMLAttributes<'script'>, 'nonce'>
