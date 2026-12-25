import { applyAnimationSpec } from '../animations/apply.ts'
import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export function getSpec(_geometry?: AnimationGeometry): AnimationSpec {
  return {
    old: {
      keyframes: { opacity: [1, 0] },
      duration: 250,
      easing: 'ease',
    },
    new: {
      keyframes: { opacity: [0, 1] },
      duration: 250,
      easing: 'ease',
    },
  }
}

export default async function fade({
  update,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(getSpec())
}
