import type { TransitionAnimation } from 'transition-theme-toggle'
import blur from 'transition-theme-toggle/presets/blur'
import circle from 'transition-theme-toggle/presets/circle'
import clock from 'transition-theme-toggle/presets/clock'
import diagonal from 'transition-theme-toggle/presets/diagonal'
import diamond from 'transition-theme-toggle/presets/diamond'
import fade from 'transition-theme-toggle/presets/fade'
import heart from 'transition-theme-toggle/presets/heart'
import hexagon from 'transition-theme-toggle/presets/hexagon'
import mosaic from 'transition-theme-toggle/presets/mosaic'
import none from 'transition-theme-toggle/presets/none'
import ripple from 'transition-theme-toggle/presets/ripple'
import scanline from 'transition-theme-toggle/presets/scanline'
import sparkle from 'transition-theme-toggle/presets/sparkle'
import split from 'transition-theme-toggle/presets/split'
import square from 'transition-theme-toggle/presets/square'
import sweep from 'transition-theme-toggle/presets/sweep'
import wipe from 'transition-theme-toggle/presets/wipe'
import zoom from 'transition-theme-toggle/presets/zoom'

import { glitch } from './glitch.ts'
import { shigureUiPreview } from './shigure-ui.ts'

export const previewAnimations: Partial<Record<string, TransitionAnimation>> = {
  ripple,
  circle,
  mosaic,
  sweep,
  wipe,
  diagonal,
  blur,
  zoom,
  fade,
  diamond,
  hexagon,
  square,
  split,
  scanline,
  sparkle,
  heart,
  clock,
  none,
  glitch,
  'shigure-ui': shigureUiPreview,
}
