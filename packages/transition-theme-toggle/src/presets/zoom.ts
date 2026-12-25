import type {
  AnimationTimingOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'
import { applyAnimationSpec } from '../internal/apply.ts'
import { getSpec } from '../internal/specs/zoom.ts'

export default async function zoom(
  { update }: TransitionAnimationOptions,
  config?: AnimationTimingOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(getSpec(config))
}
