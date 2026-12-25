import type {
  SparkleAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'
import { applyAnimationSpec } from '../internal/apply.ts'
import { getSpec } from '../internal/specs/sparkle.ts'

export default async function sparkle(
  { update, clientX, clientY }: TransitionAnimationOptions,
  config?: SparkleAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(
    getSpec(
      {
        width: window.innerWidth,
        height: window.innerHeight,
        x: clientX,
        y: clientY,
      },
      config,
    ),
  )
}
