import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export async function circle({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const maxRadius = Math.ceil(
    Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    ),
  )

  document.documentElement.animate(
    {
      clipPath: [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${maxRadius}px at ${x}px ${y}px)`,
      ],
    },
    {
      duration: 500,
      easing: 'ease-in',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
