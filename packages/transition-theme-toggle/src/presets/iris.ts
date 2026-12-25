import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export async function iris({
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
      zIndex: [1, 1],
      clipPath: [
        `circle(${maxRadius}px at ${x}px ${y}px)`,
        `circle(0px at ${x}px ${y}px)`,
      ],
    },
    {
      duration: 500,
      easing: 'ease-out',
      pseudoElement: '::view-transition-old(root)',
    },
  )
}
