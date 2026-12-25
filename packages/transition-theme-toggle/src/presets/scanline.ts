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
  const right = width - x
  const bottom = height - y

  return createRevealSpec(
    {
      clipPath: [
        `inset(${y}px ${right}px ${bottom}px ${x}px)`,
        `inset(${y - 1}px 0 ${bottom - 1}px 0)`,
        'inset(0)',
      ],
      easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
    },
    config?.duration ?? 700,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}

export default async function scanline(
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
