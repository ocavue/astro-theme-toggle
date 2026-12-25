import { applyAnimationSpec } from '../animations/apply.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const STEPS = 60

export function getSpec(
  { x, y }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const frames = Array.from({ length: STEPS + 1 }, (_, i) => ({
    maskImage: `conic-gradient(at ${x}px ${y}px, #000 ${(i / STEPS) * 360}deg, #0000 0)`,
  }))

  return createRevealSpec(
    frames,
    config?.duration ?? 600,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}

export default async function clock(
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
