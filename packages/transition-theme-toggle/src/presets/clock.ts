import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const STEPS = 60

export async function clock({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const frames = Array.from({ length: STEPS + 1 }, (_, i) => ({
    maskImage: `conic-gradient(at ${x}px ${y}px, #000 ${(i / STEPS) * 360}deg, #0000 0)`,
  }))

  document.documentElement.animate(frames, {
    duration: 600,
    pseudoElement: '::view-transition-new(root)',
  })
}
