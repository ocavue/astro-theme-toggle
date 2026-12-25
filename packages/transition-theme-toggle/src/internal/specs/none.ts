import type { AnimationGeometry, AnimationSpec } from '../../animations/spec.ts'

export function getSpec(_geometry: AnimationGeometry): AnimationSpec {
  return { instant: true }
}
