import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const RAYS = 12
const STEPS = 40
const THIN_ANGLE = 4

// The part of the duration when the rays reach the edge of the page.
const SHOOT_END = 0.45

// The part of the duration when the rays start to widen.
const WIDEN_START = 0.3

export async function sunburst({
  update,
  clientX: x,
  clientY: y,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const sector = 360 / RAYS
  const reach = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  const frames = Array.from({ length: STEPS + 1 }, (_, i) => {
    const progress = i / STEPS
    const shoot = 1 - (1 - Math.min(progress / SHOOT_END, 1)) ** 3
    const widen = Math.max((progress - WIDEN_START) / (1 - WIDEN_START), 0) ** 2
    const angle = THIN_ANGLE + (sector - THIN_ANGLE) * widen
    const radius = reach * shoot
    const rays = `repeating-conic-gradient(from ${-angle / 2}deg at ${x}px ${y}px, #000 0 ${angle}deg, #0000 0 ${sector}deg)`
    const disc = `radial-gradient(circle at ${x}px ${y}px, #000 ${radius}px, #0000 ${radius}px)`
    return { maskImage: `${rays}, ${disc}`, maskComposite: 'intersect' }
  })

  document.documentElement.animate(frames, {
    duration: 800,
    pseudoElement: '::view-transition-new(root)',
  })
}
