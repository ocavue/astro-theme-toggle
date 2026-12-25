import type { AnimationName } from 'transition-theme-toggle'

export interface AnimationInfo {
  name: string
  preset?: AnimationName
  key: string
  property: string
  duration: string
}

export const PRESET_ANIMATIONS: AnimationInfo[] = [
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

export const CUSTOM_ANIMATION: AnimationInfo = {
  name: 'scanline',
  key: '5',
  property: 'clip-path',
  duration: '700ms',
}
