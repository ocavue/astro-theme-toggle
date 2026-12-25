import type { TransitionAnimation } from 'transition-theme-toggle'

import { animateSunburst, clamp, RAYS, SECTOR } from './sunburst-frames.ts'

// The part of the duration that one ray takes to widen.
const WIDEN_RATIO = 0.4

// Variant C: the rays widen one after another, clockwise.
export const sunburstC: TransitionAnimation = (options) => {
  return animateSunburst(options, 800, (progress, { x, y }) => {
    const stops = Array.from({ length: RAYS }, (_, i) => {
      const delay = (i / RAYS) * (1 - WIDEN_RATIO)
      const angle = SECTOR * clamp((progress - delay) / WIDEN_RATIO) ** 2
      const start = i * SECTOR
      const from = start + (SECTOR - angle) / 2
      const to = start + (SECTOR + angle) / 2
      return `#0000 ${start}deg ${from}deg, #000 ${from}deg ${to}deg, #0000 ${to}deg ${start + SECTOR}deg`
    })
    return {
      maskImage: `conic-gradient(from ${-SECTOR / 2}deg at ${x}px ${y}px, ${stops.join(', ')})`,
    }
  })
}
