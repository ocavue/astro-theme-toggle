import { applyAnimationSpec } from '../animations/apply.ts'
import { createSvgMask, getMaskKeyframe } from '../animations/mask.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const maskImage = /* @__PURE__ */ createSvgMask(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -3 100 100"><path d="M50 90C20 65 0 45 0 27C0 10 12 0 27 0C38 0 46 6 50 15C54 6 62 0 73 0C88 0 100 10 100 27C100 45 80 65 50 90Z"/></svg>',
)

const INNER_RATIO = 0.6

export function getSpec(
  { width, height, x, y }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const maxSize = Math.ceil((2 * reach) / INNER_RATIO)

  return createRevealSpec(
    [
      getMaskKeyframe(maskImage, x, y, 0),
      getMaskKeyframe(maskImage, x, y, maxSize),
    ],
    config?.duration ?? 600,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}

export default async function heart(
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
