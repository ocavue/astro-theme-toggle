import type { AnimationName } from 'transition-theme-toggle'

import { GITHUB_URL } from '../site.ts'

export interface AnimationInfo {
  name: string
  preset?: AnimationName
  key: string
  property: string
  duration: string
}

export const DEFAULT_ANIMATION = 'ripple'

const PRESET_ANIMATIONS: AnimationInfo[] = [
  {
    name: 'ripple',
    preset: 'ripple',
    key: '1',
    property: 'mask-size',
    duration: '500ms',
  },
  {
    name: 'circle',
    preset: 'circle',
    key: '2',
    property: 'clip-path',
    duration: '500ms',
  },
  {
    name: 'fade',
    preset: 'fade',
    key: '3',
    property: 'opacity',
    duration: '250ms',
  },
  { name: 'none', preset: 'none', key: '4', property: 'none', duration: '0ms' },
]

export const CUSTOM_ANIMATIONS: AnimationInfo[] = [
  { name: 'scanline', key: '5', property: 'clip-path', duration: '700ms' },
]

export const ANIMATIONS: AnimationInfo[] = [
  ...PRESET_ANIMATIONS,
  ...CUSTOM_ANIMATIONS,
]

export function getSourceUrl(animation: AnimationInfo): string {
  return `${GITHUB_URL}/blob/master/website/src/animations/${animation.name}.ts`
}
