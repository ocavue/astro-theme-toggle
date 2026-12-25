import type { TransitionAnimation } from 'transition-theme-toggle'

import {
  animateSunburst,
  clamp,
  getDisc,
  getRays,
  SECTOR,
} from './sunburst-frames.ts'

const THIN_ANGLE = 4

// Variant B: thin rays shoot out from the click point, then widen.
export const sunburstB: TransitionAnimation = (options) => {
  return animateSunburst(options, 800, (progress, context) => {
    const shoot = 1 - (1 - clamp(progress / 0.45)) ** 3
    const widen = clamp((progress - 0.3) / 0.7) ** 2
    const angle = THIN_ANGLE + (SECTOR - THIN_ANGLE) * widen
    return {
      maskImage: `${getRays(context, angle, 0)}, ${getDisc(context, context.reach * shoot)}`,
      maskComposite: 'intersect',
    }
  })
}
