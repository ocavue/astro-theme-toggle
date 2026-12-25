import { createRevealSpec } from '../../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../../animations/spec.ts'
import type { RevealAnimationOptions } from '../../animations/types.ts'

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
