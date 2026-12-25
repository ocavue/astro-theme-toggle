import type { AnimationDefinition } from '../animations/spec.ts'
import type { SparkleAnimationOptions } from '../animations/types.ts'
import { getSpec } from '../internal/specs/sparkle.ts'

const animation: AnimationDefinition<SparkleAnimationOptions> = {
  createSpec: getSpec,
}

export default animation
