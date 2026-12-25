import type { TransitionAnimation } from 'transition-theme-toggle'

import { glitch } from './glitch.ts'
import { shigureUi } from './shigure-ui.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  glitch,
  'shigure-ui': shigureUi,
}
