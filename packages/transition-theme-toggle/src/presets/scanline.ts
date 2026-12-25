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

const animation: AnimationDefinition<RevealAnimationOptions> = { createSpec }

export default animation
