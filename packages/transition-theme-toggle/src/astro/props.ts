import type { HTMLAttributes } from 'astro/types'

import type { AnimationName } from '../animations/registry.ts'

export type ThemeToggleProps = HTMLAttributes<'button'> & {
  /**
   * The name of a built-in animation.
   *
   * @default "ripple"
   */
  animation?: AnimationName
}

export type ThemeIconProps = HTMLAttributes<'svg'>

export type ThemeScriptProps = Pick<HTMLAttributes<'script'>, 'nonce'>
