import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export async function diagonal({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const w = window.innerWidth
  const h = window.innerHeight
  const left = x < w / 2
  const top = y < h / 2
  const corner = `${left ? 0 : w}px ${top ? 0 : h}px`
  const reach = w + h
  const farX = left ? reach : w - reach
  const farY = top ? reach : h - reach

  document.documentElement.animate(
    {
      clipPath: [
        `polygon(${corner}, ${corner}, ${corner})`,
        `polygon(${corner}, ${farX}px ${top ? 0 : h}px, ${left ? 0 : w}px ${farY}px)`,
      ],
    },
    {
      duration: 500,
      easing: 'ease-in',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
