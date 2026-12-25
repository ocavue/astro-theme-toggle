import { animateReveal } from '../animations/reveal.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export default async function sweep(
  { update, clientX: x }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const w = window.innerWidth
  const fromLeft = x < w / 2
  const feather = w / 3
  const travel = w + 2 * feather
  const maskImage = `linear-gradient(to ${fromLeft ? 'right' : 'left'}, #000 ${w + feather}px, #0000 ${travel}px)`
  const hidden = fromLeft ? -travel : 0
  const shown = fromLeft ? 0 : -travel

  animateReveal(
    {
      maskImage: [maskImage, maskImage],
      maskRepeat: ['no-repeat', 'no-repeat'],
      maskSize: [`${w + travel}px 100%`, `${w + travel}px 100%`],
      maskPosition: [`${hidden}px 0`, `${shown}px 0`],
    },
    config?.duration ?? 600,
    config?.easing ?? 'ease-in-out',
    config?.reverse ?? false,
  )
}
