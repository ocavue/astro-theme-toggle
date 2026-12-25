import { animateReveal } from '../animations/reveal.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export default async function split(
  { update, clientX: x }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const right = window.innerWidth - x

  animateReveal(
    {
      clipPath: [`inset(0 ${right}px 0 ${x}px)`, 'inset(0 0 0 0)'],
    },
    config?.duration ?? 400,
    config?.easing ?? 'ease-in-out',
    config?.reverse ?? false,
  )
}
