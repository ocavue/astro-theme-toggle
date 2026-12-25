import type { AnimationName } from 'transition-theme-toggle'

import { GITHUB_URL } from '../site.ts'

export interface AnimationInfo {
  name: string
  preset?: AnimationName
}

export const DEFAULT_ANIMATION = 'ripple'

const PRESET_NAMES: AnimationName[] = [
  'ripple',
  'circle',
  'mosaic',
  'sweep',
  'wipe',
  'diagonal',
  'blur',
  'zoom',
  'fade',
  'diamond',
  'hexagon',
  'square',
  'split',
  'scanline',
  'sparkle',
  'heart',
  'clock',
  'none',
]

const CUSTOM_NAMES = ['glitch', 'shigure-ui']

export const CUSTOM_ANIMATIONS: AnimationInfo[] = CUSTOM_NAMES.map((name) => ({
  name,
}))

export const ANIMATIONS: AnimationInfo[] = [
  ...PRESET_NAMES.map((name) => ({ name, preset: name })),
  ...CUSTOM_ANIMATIONS,
]

export function getSourceUrl(animation: AnimationInfo): string {
  return `${GITHUB_URL}/blob/master/website/src/animations/${animation.name}.ts`
}
