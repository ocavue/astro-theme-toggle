import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const SIDES = 6

function getHexagon(x: number, y: number, radius: number): string {
  const points = Array.from({ length: SIDES }, (_, i) => {
    const angle = (i / SIDES) * 2 * Math.PI
    const px = x + radius * Math.cos(angle)
    const py = y + radius * Math.sin(angle)
    return `${px}px ${py}px`
  })
  return `polygon(${points.join(', ')})`
}

export async function hexagon({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const reach = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )
  const maxRadius = Math.ceil(reach / Math.cos(Math.PI / SIDES))

  document.documentElement.animate(
    {
      clipPath: [getHexagon(x, y, 0), getHexagon(x, y, maxRadius)],
    },
    {
      duration: 500,
      easing: 'ease-in',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
