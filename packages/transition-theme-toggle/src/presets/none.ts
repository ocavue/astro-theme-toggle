import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type { TransitionAnimationOptions } from '../animations/types.ts'

export function getSpec(_geometry?: AnimationGeometry): AnimationSpec {
  return {}
}

export default function none({ update }: TransitionAnimationOptions): void {
  update()
}
