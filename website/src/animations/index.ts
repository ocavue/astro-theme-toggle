import type { AnimationInput } from 'transition-theme-toggle'

import { glitch } from './glitch.ts'
import { shigureUi } from './shigure-ui.ts'

export const customAnimations: Partial<Record<string, AnimationInput>> = {
  glitch,
  'shigure-ui': shigureUi,
}
