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
      keyframes: { filter: ['blur(0)', 'blur(12px)'] },
      duration,
      easing,
    },
    new: {
      keyframes: { opacity: [0, 1], filter: ['blur(12px)', 'blur(0)'] },
      duration,
      easing,
    },
  }
}

export default async function blur(
  { update }: TransitionAnimationOptions,
  config?: AnimationTimingOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(getSpec(config))
}
