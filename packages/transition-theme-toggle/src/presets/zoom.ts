import type {
  AnimationDefinition,
  AnimationGeometry,
  AnimationSpec,
} from '../animations/spec.ts'
import type { AnimationTimingOptions } from '../animations/types.ts'

function createSpec(
  _geometry: AnimationGeometry,
  config?: AnimationTimingOptions,
): AnimationSpec {
  const duration = config?.duration ?? 400
  const easing = config?.easing ?? 'ease-in-out'

  return {
    old: {
      keyframes: { transform: ['scale(1)', 'scale(1.08)'] },
      duration,
      easing,
    },
    new: {
      keyframes: {
        opacity: [0, 1],
        transform: ['scale(0.92)', 'scale(1)'],
      },
      duration,
      easing,
    },
  }
}

const animation: AnimationDefinition<AnimationTimingOptions> = { createSpec }

export default animation
