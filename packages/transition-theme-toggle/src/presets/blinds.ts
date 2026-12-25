import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const COUNT = 8

function getStripes(open: number): string {
  const points = Array.from({ length: COUNT }, (_, i) => {
    const top = (i / COUNT) * 100
    const bottom = ((i + open) / COUNT) * 100
    return `0% ${top}%, 100% ${top}%, 100% ${bottom}%, 0% ${bottom}%`
  })
  return `polygon(${points.join(', ')})`
}

export async function blinds({
  update,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  document.documentElement.animate(
    {
      clipPath: [getStripes(0), getStripes(1)],
    },
    {
      duration: 600,
      easing: 'ease-in-out',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
