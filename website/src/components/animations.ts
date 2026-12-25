import type { AnimationName } from 'transition-theme-toggle'

import { GITHUB_URL } from '../site.ts'

export interface AnimationInfo {
  name: string
  preset?: AnimationName
  key: string
}

export const DEFAULT_ANIMATION = 'ripple'

const PRESET_ANIMATIONS: AnimationInfo[] = [
  {
    name: 'ripple',
    preset: 'ripple',
    key: '1',
  },
  {
    name: 'circle',
    preset: 'circle',
    key: '2',
  },
  {
    name: 'fade',
    preset: 'fade',
    key: '3',
  },
  { name: 'none', preset: 'none', key: '4' },
]

export const CUSTOM_ANIMATIONS: AnimationInfo[] = [
  { name: 'scanline', key: '5' },
]

export const ANIMATIONS: AnimationInfo[] = [
  ...PRESET_ANIMATIONS,
  ...CUSTOM_ANIMATIONS,
]

export function getSourceUrl(animation: AnimationInfo): string {
  return `${GITHUB_URL}/blob/master/website/src/animations/${animation.name}.ts`
}
