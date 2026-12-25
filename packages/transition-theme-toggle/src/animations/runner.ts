import { applyAnimationSpec } from '../internal/apply.ts'

import type {
  AnimationDefinition,
  AnimationGeometry,
  AnimationSpec,
} from './spec.ts'
import type {
  TransitionAnimation,
  TransitionAnimationOptions,
} from './types.ts'
import { startPlainViewTransition } from './view-transition.ts'

function getGeometry(options: TransitionAnimationOptions): AnimationGeometry {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    x: options.clientX,
    y: options.clientY,
  }
}

export async function runAnimationDefinition<Options>(
  definition: AnimationDefinition<Options>,
  options: TransitionAnimationOptions,
  config?: Options,
): Promise<void> {
  const spec: AnimationSpec = definition.createSpec(
    getGeometry(options),
    config,
  )
  if (spec.instant) {
    options.update()
    return
  }

  if (!(await startPlainViewTransition(options.update))) return

  applyAnimationSpec(spec)
}

export function createTransitionAnimation<Options>(
  definition: AnimationDefinition<Options>,
  config?: Options,
): TransitionAnimation {
  return (options) => runAnimationDefinition(definition, options, config)
}
