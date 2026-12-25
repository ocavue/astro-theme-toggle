import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export async function scanline({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const right = window.innerWidth - x
  const bottom = window.innerHeight - y

  document.documentElement.animate(
    {
      clipPath: [
        `inset(${y}px ${right}px ${bottom}px ${x}px)`,
        `inset(${y - 1}px 0 ${bottom - 1}px 0)`,
        'inset(0)',
      ],
      easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
    },
    {
      duration: 700,
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
