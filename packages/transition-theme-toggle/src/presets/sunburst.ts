import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const RAYS = 12
const STEPS = 30

export async function sunburst({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const sector = 360 / RAYS
  const frames = Array.from({ length: STEPS + 1 }, (_, i) => {
    const angle = (i / STEPS) * sector
    return {
      maskImage: `repeating-conic-gradient(from ${-angle / 2}deg at ${x}px ${y}px, #000 0 ${angle}deg, #0000 0 ${sector}deg)`,
    }
  })

  document.documentElement.animate(frames, {
    duration: 600,
    easing: 'ease-in',
    pseudoElement: '::view-transition-new(root)',
  })
}
