import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export async function square({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const reach = Math.max(x, window.innerWidth - x, y, window.innerHeight - y)
  const center = `${x}px ${y}px`

  document.documentElement.animate(
    {
      clipPath: [
        `polygon(${center}, ${center}, ${center}, ${center})`,
        `polygon(${x - reach}px ${y - reach}px, ${x + reach}px ${y - reach}px, ${x + reach}px ${y + reach}px, ${x - reach}px ${y + reach}px)`,
      ],
    },
    {
      duration: 500,
      easing: 'ease-in',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
