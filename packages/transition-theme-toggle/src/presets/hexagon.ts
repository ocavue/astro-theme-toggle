import { applyAnimationSpec } from '../animations/apply.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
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

export function getSpec(
  { width, height, x, y }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const maxRadius = Math.ceil(reach / Math.cos(Math.PI / SIDES))

  return createRevealSpec(
    {
      clipPath: [getHexagon(x, y, 0), getHexagon(x, y, maxRadius)],
    },
    config?.duration ?? 500,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}

export default async function hexagon(
  { update, clientX: x, clientY: y }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(
    getSpec(
      { width: window.innerWidth, height: window.innerHeight, x, y },
      config,
    ),
  )
}
