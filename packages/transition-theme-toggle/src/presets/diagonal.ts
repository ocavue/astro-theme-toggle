import { applyAnimationSpec } from '../animations/apply.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export function getSpec(
  { width, height, x, y }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const left = x < width / 2
  const top = y < height / 2
  const corner = `${left ? 0 : width}px ${top ? 0 : height}px`
  const reach = width + height
  const farX = left ? reach : width - reach
  const farY = top ? reach : height - reach

  return createRevealSpec(
    {
      clipPath: [
        `polygon(${corner}, ${corner}, ${corner})`,
        `polygon(${corner}, ${farX}px ${top ? 0 : height}px, ${left ? 0 : width}px ${farY}px)`,
      ],
    },
    config?.duration ?? 500,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}

export default async function diagonal(
  { update, clientX: x, clientY: y }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(
    getSpec(
      { width: window.innerWidth, height: window.innerHeight, x, y },
      config,
    ),
  )
}
