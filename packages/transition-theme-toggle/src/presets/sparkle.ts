import { createSvgMask, getMaskKeyframe } from '../animations/mask.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationDefinition,
  AnimationGeometry,
  AnimationSpec,
} from '../animations/spec.ts'
import type { SparkleAnimationOptions } from '../animations/types.ts'

const maskImage = /* @__PURE__ */ createSvgMask(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 0Q50 50 100 50Q50 50 50 100Q50 50 0 50Q50 50 50 0Z"/></svg>',
)

const INNER_RATIO = 0.35

function createSpec(
  { width, height, x: clientX, y: clientY }: AnimationGeometry,
  config?: SparkleAnimationOptions,
): AnimationSpec {
  const centered = (config?.origin ?? 'center') === 'center'
  const x = centered ? width / 2 : clientX
  const y = centered ? height / 2 : clientY
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const small = Math.max(width, height) / 4
  const full = (2 * reach) / INNER_RATIO

  const frame = (size: number, offset: number, easing: string): Keyframe => ({
    ...getMaskKeyframe(maskImage, x, y, size),
    offset,
    easing,
  })

  return createRevealSpec(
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

const animation: AnimationDefinition<SparkleAnimationOptions> = { createSpec }

export default animation
