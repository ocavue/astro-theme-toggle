import { createRevealSpec } from '../../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../../animations/spec.ts'
import type { RevealAnimationOptions } from '../../animations/types.ts'

export function getSpec(
  { width, height, x, y }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const reach = Math.max(x, width - x, y, height - y)
  const center = `${x}px ${y}px`

  return createRevealSpec(
    {
      clipPath: [
        `polygon(${center}, ${center}, ${center}, ${center})`,
        `polygon(${x - reach}px ${y - reach}px, ${x + reach}px ${y - reach}px, ${x + reach}px ${y + reach}px, ${x - reach}px ${y + reach}px)`,
      ],
    },
    config?.duration ?? 500,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}
