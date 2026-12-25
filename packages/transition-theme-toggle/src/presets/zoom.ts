import type { AnimationDefinition } from '../animations/spec.ts'
import type { AnimationTimingOptions } from '../animations/types.ts'
import { getSpec } from '../internal/specs/zoom.ts'

const animation: AnimationDefinition<AnimationTimingOptions> = {
  createSpec: getSpec,
}

export default animation
