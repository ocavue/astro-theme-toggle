import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export async function wipe({
  update,
  clientX: x,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const fromLeft = x < window.innerWidth / 2

  document.documentElement.animate(
    {
      clipPath: [
        fromLeft ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
        'inset(0 0 0 0)',
      ],
    },
    {
      duration: 400,
      easing: 'ease-in-out',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
