import type {
  HTMLButtonAttributes,
  HTMLScriptAttributes,
  SVGAttributes,
} from 'svelte/elements'

import type { AnimationInput } from '../animations/registry.ts'

export interface ThemeToggleProps extends HTMLButtonAttributes {
  /**
   * The name of a built-in animation, a built-in animation with its options,
   * or your own animation function.
   *
   * @default "ripple"
   */
  animation?: AnimationInput
}

export type ThemeIconProps = Omit<SVGAttributes<SVGSVGElement>, 'children'>

export type ThemeScriptProps = Pick<HTMLScriptAttributes, 'nonce'>
