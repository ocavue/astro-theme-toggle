import type { TransitionAnimation } from 'transition-theme-toggle'

import { glitch } from './glitch.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  glitch,
}
