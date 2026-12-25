import { createRevealSpec } from '../../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../../animations/spec.ts'
import type { RevealAnimationOptions } from '../../animations/types.ts'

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
