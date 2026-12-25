import type { AnimationSpec } from '../internal/spec.ts'

/**
 * Creates the spec that reveals the new theme with a shape. In reverse, the
 * shape closes over the old theme.
 *
 * @internal
 */
export function createRevealSpec(
  keyframes: Keyframe[] | PropertyIndexedKeyframes,
  duration: number,
  easing: string,
  reverse: boolean,
): AnimationSpec {
  if (!reverse) {
    return {
      new: { keyframes, duration, easing },
    }
  }

  const raised = Array.isArray(keyframes)
    ? keyframes.map((keyframe) => ({ ...keyframe, zIndex: 1 }))
    : { ...keyframes, zIndex: [1, 1] }

  return {
    old: { keyframes: raised, duration, easing, direction: 'reverse' },
  }
}
