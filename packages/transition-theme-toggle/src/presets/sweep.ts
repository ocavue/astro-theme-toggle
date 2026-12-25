import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationDefinition,
  AnimationGeometry,
  AnimationSpec,
} from '../animations/spec.ts'
import type { RevealAnimationOptions } from '../animations/types.ts'

function createSpec(
  { width, x }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const fromLeft = x < width / 2
  const feather = width / 3
  const travel = width + 2 * feather
  const maskImage = `linear-gradient(to ${fromLeft ? 'right' : 'left'}, #000 ${width + feather}px, #0000 ${travel}px)`
  const hidden = fromLeft ? -travel : 0
  const shown = fromLeft ? 0 : -travel

  return createRevealSpec(
    {
      maskImage: [maskImage, maskImage],
      maskRepeat: ['no-repeat', 'no-repeat'],
      maskSize: [`${width + travel}px 100%`, `${width + travel}px 100%`],
      maskPosition: [`${hidden}px 0`, `${shown}px 0`],
    },
    config?.duration ?? 600,
    config?.easing ?? 'ease-in-out',
    config?.reverse ?? false,
  )
}

const animation: AnimationDefinition<RevealAnimationOptions> = { createSpec }

export default animation
