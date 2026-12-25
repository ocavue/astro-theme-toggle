import type { AnimationName } from 'transition-theme-toggle'

import { GITHUB_URL } from '../site.ts'

export interface AnimationInfo {
  name: string
  preset?: AnimationName
  temporary?: boolean
}

export const DEFAULT_ANIMATION = 'ripple'

const PRESET_NAMES: AnimationName[] = [
  'ripple',
  'circle',
  'diamond',
  'hexagon',
  'square',
  'sparkle',
  'heart',
  'iris',
  'clock',
  'sunburst',
  'diagonal',
  'wipe',
  'sweep',
  'split',
  'scanline',
  'blinds',
  'mosaic',
  'blur',
  'zoom',
  'fade',
  'none',
]

const CUSTOM_NAMES = ['glitch']

// TODO: Temporary. Keep one sunburst variant and remove the others.
const TEMPORARY_NAMES = [
  'sunburstA',
  'sunburstB',
  'sunburstC',
  'sunburstD',
  'sunburstE',
  'sunburstF',
]

export const CUSTOM_ANIMATIONS: AnimationInfo[] = [
  ...CUSTOM_NAMES.map((name) => ({ name })),
  ...TEMPORARY_NAMES.map((name) => ({ name, temporary: true })),
]

export const ANIMATIONS: AnimationInfo[] = [
  ...PRESET_NAMES.map((name) => ({ name, preset: name })),
  ...CUSTOM_ANIMATIONS,
]

export function getSourceUrl(animation: AnimationInfo): string {
  return `${GITHUB_URL}/blob/master/website/src/animations/${animation.name}.ts`
}
