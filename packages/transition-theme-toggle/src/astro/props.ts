import type { HTMLAttributes } from 'astro/types'

import type { AnimationConfig, AnimationName } from '../animations/registry.ts'

export type ThemeToggleProps = HTMLAttributes<'button'> & {
  /**
   * The name of a built-in animation, or a built-in animation with its
   * options.
   *
   * @default "ripple"
   */
  animation?: AnimationName | AnimationConfig
}

export type ThemeIconProps = HTMLAttributes<'svg'>

export type ThemeScriptProps = Pick<HTMLAttributes<'script'>, 'nonce'>
