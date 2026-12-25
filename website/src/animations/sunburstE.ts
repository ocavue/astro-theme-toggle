import type { TransitionAnimation } from 'transition-theme-toggle'

import { animateSunburst, clamp, getRays, SECTOR } from './sunburst-frames.ts'

const POP_ANGLE = 5
const POP_END = 0.2
const HOLD_END = 0.45

function easeOutBack(progress: number): number {
  const overshoot = 1.70158
  return (
    1 + (overshoot + 1) * (progress - 1) ** 3 + overshoot * (progress - 1) ** 2
  )
}

// Variant E: thin rays pop in, hold, then close fast.
export const sunburstE: TransitionAnimation = (options) => {
  return animateSunburst(options, 900, (progress, context) => {
    const pop = easeOutBack(clamp(progress / POP_END))
    const close = clamp((progress - HOLD_END) / (1 - HOLD_END)) ** 3
    const angle = POP_ANGLE * pop + (SECTOR - POP_ANGLE) * close
    return { maskImage: getRays(context, angle, 0) }
  })
}
