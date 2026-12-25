import type { TransitionAnimation } from 'transition-theme-toggle'

import { blinds } from './blinds.ts'
import { clock } from './clock.ts'
import { glitch } from './glitch.ts'
import { scanline } from './scanline.ts'
import { sparkle } from './sparkle.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  scanline,
  sparkle,
  clock,
  blinds,
  glitch,
}
