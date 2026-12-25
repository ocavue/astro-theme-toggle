import {
  getAnimationName,
  preloadAnimation,
  type AnimationInput,
} from '../animations/registry.ts'
import { themeScript } from '../inline-script.gen.ts'

export { themeIconAttributes, themeIconHtml } from '../icon.ts'
export type {
  ThemeIconProps,
  ThemeScriptProps,
  ThemeToggleProps,
} from './props.ts'

/**
 * @internal
 */
export function preloadToggleAnimation(animation?: AnimationInput): void {
  const animationName = getAnimationName(animation)
  if (animationName) {
    preloadAnimation(animationName)
  }
}

function escapeAttribute(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
}

/**
 * @internal
 */
export function getThemeScriptHtml(nonce?: string | null): string {
  const attributes = nonce ? ` nonce="${escapeAttribute(nonce)}"` : ''
  return `<script${attributes}>${themeScript}</script>`
}
