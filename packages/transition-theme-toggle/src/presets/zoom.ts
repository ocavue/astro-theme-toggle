import { applyAnimationSpec } from '../animations/apply.ts'
import type { AnimationSpec } from '../animations/spec.ts'
import type {
  AnimationTimingOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export function getSpec(config?: AnimationTimingOptions): AnimationSpec {
  const duration = config?.duration ?? 400
  const easing = config?.easing ?? 'ease-in-out'

  return {
    old: {
      keyframes: { transform: ['scale(1)', 'scale(1.08)'] },
      duration,
      easing,
    },
    new: {
      keyframes: {
        opacity: [0, 1],
        transform: ['scale(0.92)', 'scale(1)'],
      },
      duration,
      easing,
    },
  }
}

export default async function zoom(
  { update }: TransitionAnimationOptions,
  config?: AnimationTimingOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(getSpec(config))
}
