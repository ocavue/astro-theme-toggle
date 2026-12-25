import { applyAnimationSpec } from '../animations/apply.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export function getSpec(
  { width, x }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const fromLeft = x < width / 2

  return createRevealSpec(
    {
      clipPath: [
        fromLeft ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
        'inset(0 0 0 0)',
      ],
    },
    config?.duration ?? 400,
    config?.easing ?? 'ease-in-out',
    config?.reverse ?? false,
  )
}

export default async function wipe(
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
