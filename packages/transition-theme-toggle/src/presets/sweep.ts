import { applyAnimationSpec } from '../animations/apply.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export function getSpec(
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

export default async function sweep(
  { update, clientX: x }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(
    getSpec(
      { width: window.innerWidth, height: window.innerHeight, x, y: 0 },
      config,
    ),
  )
}
