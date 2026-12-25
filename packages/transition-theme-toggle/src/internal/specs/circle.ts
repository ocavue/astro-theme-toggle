import { createRevealSpec } from '../../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../../animations/spec.ts'
import type { RevealAnimationOptions } from '../../animations/types.ts'

export function getSpec(
  { width, height, x, y }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const maxRadius = Math.ceil(
    Math.hypot(Math.max(x, width - x), Math.max(y, height - y)),
  )

  return createRevealSpec(
    {
      clipPath: [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${maxRadius}px at ${x}px ${y}px)`,
      ],
    },
    config?.duration ?? 500,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}
