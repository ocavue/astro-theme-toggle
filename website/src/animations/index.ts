import type { TransitionAnimation } from 'transition-theme-toggle'

import { glitch } from './glitch.ts'
import { sunburstA } from './sunburstA.ts'
import { sunburstB } from './sunburstB.ts'
import { sunburstC } from './sunburstC.ts'
import { sunburstD } from './sunburstD.ts'
import { sunburstE } from './sunburstE.ts'
import { sunburstF } from './sunburstF.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  glitch,
  // TODO: Temporary. Keep one sunburst variant and remove the others.
  sunburstA,
  sunburstB,
  sunburstC,
  sunburstD,
  sunburstE,
  sunburstF,
}
