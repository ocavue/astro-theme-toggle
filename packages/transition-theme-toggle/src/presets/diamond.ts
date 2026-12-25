import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export async function diamond({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const reach =
    Math.max(x, window.innerWidth - x) + Math.max(y, window.innerHeight - y)
  const center = `${x}px ${y}px`

  document.documentElement.animate(
    {
      clipPath: [
        `polygon(${center}, ${center}, ${center}, ${center})`,
        `polygon(${x}px ${y - reach}px, ${x + reach}px ${y}px, ${x}px ${y + reach}px, ${x - reach}px ${y}px)`,
      ],
    },
    {
      duration: 500,
      easing: 'ease-in',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
