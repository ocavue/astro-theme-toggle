import type { AnimationDefinition } from '../animations/spec.ts'
import type { RevealAnimationOptions } from '../animations/types.ts'
import { getSpec } from '../internal/specs/diamond.ts'

const animation: AnimationDefinition<RevealAnimationOptions> = {
  createSpec: getSpec,
}

export default animation
