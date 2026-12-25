import { animateReveal } from '../animations/reveal.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export default async function square(
  { update, clientX: x, clientY: y }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const reach = Math.max(x, window.innerWidth - x, y, window.innerHeight - y)
  const center = `${x}px ${y}px`

  animateReveal(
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
