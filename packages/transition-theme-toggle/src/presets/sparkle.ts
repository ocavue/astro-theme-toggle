import { createSvgMask, getMaskKeyframe } from '../animations/mask.ts'
import { animateReveal } from '../animations/reveal.ts'
import type {
  SparkleAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const maskImage = /* @__PURE__ */ createSvgMask(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 0Q50 50 100 50Q50 50 50 100Q50 50 0 50Q50 50 50 0Z"/></svg>',
)

// The radius of the largest circle inside the star, relative to its half size.
const INNER_RATIO = 0.35

export default async function sparkle(
  { update, clientX, clientY }: TransitionAnimationOptions,
  config?: SparkleAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const w = window.innerWidth
  const h = window.innerHeight
  const centered = (config?.origin ?? 'center') === 'center'
  const x = centered ? w / 2 : clientX
  const y = centered ? h / 2 : clientY
  const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y))
  const small = Math.max(w, h) / 4
  const full = (2 * reach) / INNER_RATIO

  const frame = (size: number, offset: number, easing: string): Keyframe => ({
    ...getMaskKeyframe(maskImage, x, y, size),
    offset,
    easing,
  })

  animateReveal(
    [
      frame(0, 0, 'cubic-bezier(0.34, 1.56, 0.64, 1)'),
      frame(small, 0.3, 'linear'),
      frame(small, 0.5, 'cubic-bezier(0.7, 0, 0.84, 0)'),
      frame(full, 1, 'linear'),
    ],
    config?.duration ?? 1100,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
