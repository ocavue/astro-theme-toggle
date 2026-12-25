import type { AnimationGeometry, AnimationSpec } from 'transition-theme-toggle'
import { getSpec as blur } from 'transition-theme-toggle/presets/blur'
import { getSpec as circle } from 'transition-theme-toggle/presets/circle'
import { getSpec as clock } from 'transition-theme-toggle/presets/clock'
import { getSpec as diagonal } from 'transition-theme-toggle/presets/diagonal'
import { getSpec as diamond } from 'transition-theme-toggle/presets/diamond'
import { getSpec as fade } from 'transition-theme-toggle/presets/fade'
import { getSpec as heart } from 'transition-theme-toggle/presets/heart'
import { getSpec as hexagon } from 'transition-theme-toggle/presets/hexagon'
import { getSpec as mosaic } from 'transition-theme-toggle/presets/mosaic'
import { getSpec as none } from 'transition-theme-toggle/presets/none'
import { getSpec as ripple } from 'transition-theme-toggle/presets/ripple'
import { getSpec as scanline } from 'transition-theme-toggle/presets/scanline'
import { getSpec as sparkle } from 'transition-theme-toggle/presets/sparkle'
import { getSpec as split } from 'transition-theme-toggle/presets/split'
import { getSpec as square } from 'transition-theme-toggle/presets/square'
import { getSpec as sweep } from 'transition-theme-toggle/presets/sweep'
import { getSpec as wipe } from 'transition-theme-toggle/presets/wipe'
import { getSpec as zoom } from 'transition-theme-toggle/presets/zoom'

import { getSpec as glitch } from './glitch.ts'
import { getSpec as shigureUi } from './shigure-ui.ts'

type SpecFactory = (geometry: AnimationGeometry) => AnimationSpec

const specs: Record<string, SpecFactory> = {
  ripple,
  circle,
  mosaic,
  sweep,
  wipe,
  diagonal,
  blur: () => blur(),
  zoom: () => zoom(),
  fade: () => fade(),
  diamond,
  hexagon,
  square,
  split,
  scanline,
  sparkle,
  heart,
  clock,
  none: () => none(),
  glitch,
  'shigure-ui': shigureUi,
}

export function getPreviewSpec(
  name: string,
  geometry: AnimationGeometry,
): AnimationSpec {
  return specs[name]?.(geometry) ?? {}
}
