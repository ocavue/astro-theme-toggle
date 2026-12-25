import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'
import { applyAnimationSpec } from '../internal/apply.ts'
import { getSpec } from '../internal/specs/split.ts'

export default async function split(
  { update, clientX: x }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(
    getSpec(
      { width: window.innerWidth, height: window.innerHeight, x, y: 0 },
      config,
    ),
  )
}
