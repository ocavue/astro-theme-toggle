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

const animation: AnimationDefinition<RevealAnimationOptions> = { createSpec }

export default animation
