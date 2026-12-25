import type { AnimationGeometry, AnimationSpec } from '../../animations/spec.ts'

export function getSpec(_geometry: AnimationGeometry): AnimationSpec {
  return {
    old: {
      keyframes: { opacity: [1, 0] },
      duration: 250,
      easing: 'ease',
    },
    new: {
      keyframes: { opacity: [0, 1] },
      duration: 250,
      easing: 'ease',
    },
  }
}
