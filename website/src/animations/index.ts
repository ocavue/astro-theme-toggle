import type { TransitionAnimation } from 'transition-theme-toggle'

import { scanline } from './scanline.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  scanline,
}
