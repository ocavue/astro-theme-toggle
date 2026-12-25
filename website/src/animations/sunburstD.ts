import type { TransitionAnimation } from 'transition-theme-toggle'

import { animateSunburst, clamp, RAYS, SECTOR } from './sunburst-frames.ts'

const THICK_SECTOR = SECTOR * 1.4
const THIN_SECTOR = SECTOR * 0.6
const THIN_DELAY = 0.3

// Variant D: thick and thin rays alternate, and the thin rays start later.
export const sunburstD: TransitionAnimation = (options) => {
  return animateSunburst(options, 700, (progress, { x, y }) => {
    let start = 0
    const stops = Array.from({ length: RAYS }, (_, i) => {
      const thick = i % 2 === 0
      const sector = thick ? THICK_SECTOR : THIN_SECTOR
      const grown = thick
        ? progress ** 2
        : clamp((progress - THIN_DELAY) / (1 - THIN_DELAY)) ** 2
      const from = start + (sector * (1 - grown)) / 2
      const to = start + (sector * (1 + grown)) / 2
      const end = start + sector
      const stop = `#0000 ${start}deg ${from}deg, #000 ${from}deg ${to}deg, #0000 ${to}deg ${end}deg`
      start = end
      return stop
    })
    return {
      maskImage: `conic-gradient(from ${-THICK_SECTOR / 2}deg at ${x}px ${y}px, ${stops.join(', ')})`,
    }
  })
}
