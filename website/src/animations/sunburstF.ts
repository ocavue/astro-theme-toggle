import type { TransitionAnimation } from 'transition-theme-toggle'

import { animateSunburst, getDisc, getRays, SECTOR } from './sunburst-frames.ts'

// Variant F: a disc grows at the click point while the rays widen.
export const sunburstF: TransitionAnimation = (options) => {
  return animateSunburst(options, 700, (progress, context) => {
    const rays = getRays(context, SECTOR * progress ** 2, 0)
    const disc = getDisc(context, context.reach * progress ** 2.5)
    return { maskImage: `${rays}, ${disc}` }
  })
}
