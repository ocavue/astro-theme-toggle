import type { TransitionAnimation } from 'transition-theme-toggle'

import { animateSunburst, getRays, SECTOR } from './sunburst-frames.ts'

// Variant A: the rays turn while they widen.
export const sunburstA: TransitionAnimation = (options) => {
  return animateSunburst(options, 700, (progress, context) => ({
    maskImage: getRays(context, SECTOR * progress ** 2, 60 * progress),
  }))
}
