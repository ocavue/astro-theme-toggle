import type { AnimationDefinition } from '../animations/spec.ts'
import { getSpec } from '../internal/specs/none.ts'

const animation: AnimationDefinition = {
  createSpec: getSpec,
}

export default animation
