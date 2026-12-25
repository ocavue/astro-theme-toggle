import type { AnimationDefinition } from 'transition-theme-toggle'

import { glitch } from './glitch.ts'
import { shigureUi } from './shigure-ui.ts'

export const customAnimations: Partial<Record<string, AnimationDefinition>> = {
  glitch,
  'shigure-ui': shigureUi,
}
