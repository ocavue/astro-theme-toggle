import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationDefinition,
  AnimationGeometry,
  AnimationSpec,
} from '../animations/spec.ts'
import type { RevealAnimationOptions } from '../animations/types.ts'

function createSpec(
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

const animation: AnimationDefinition<RevealAnimationOptions> = { createSpec }

export default animation
