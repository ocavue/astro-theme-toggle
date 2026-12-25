import { createRevealSpec } from '../../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../../animations/spec.ts'
import type { RevealAnimationOptions } from '../../animations/types.ts'

export function getSpec(
  { width, x }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const right = width - x

  return createRevealSpec(
    {
      clipPath: [`inset(0 ${right}px 0 ${x}px)`, 'inset(0 0 0 0)'],
    },
    config?.duration ?? 400,
    config?.easing ?? 'ease-in-out',
    config?.reverse ?? false,
  )
}
