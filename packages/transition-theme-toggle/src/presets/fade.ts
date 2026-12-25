import type { AnimationDefinition, AnimationSpec } from '../animations/spec.ts'

function createSpec(): AnimationSpec {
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

const animation: AnimationDefinition = { createSpec }

export default animation
