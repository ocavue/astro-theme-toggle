import type { AnimationSpec } from '../animations/types.ts'

export default function fade(): AnimationSpec {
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
